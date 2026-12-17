import { NextResponse } from "next/server"
import { Resend } from "resend"
import { MAIL_FROM, ADMIN_EMAILS } from "@/lib/email"
import { escapeHtml as esc } from "@/lib/spam-guard"
import { crmConfigured, existingMetaLeadIds, saveLead } from "@/lib/crm/leads"
import { adminConfigured } from "@/lib/crm/admin-auth"
import { sendLeadSms, leadSmsText } from "@/lib/crm/lead-sms"
import { fetchRecentMetaLeads, mapMetaLead, metaLeadsConfigured } from "@/lib/crm/meta-leads"

// 저장 form 값: meta_instant_form (측정·광고가 웹 문의와 나눠 본다).
// 메타 인스턴트 양식 리드를 몇 분마다 가져와 홈페이지 문의와 같은 저장함(leads)·알림 메일·문자로 넘긴다.
// 12-17 대표 「3 만들자」, Vercel Pro 라 웹훅 대신 Vercel Cron(vercel.json, 10분마다).
//
// 지키는 것
// - Vercel Cron 만 부를 수 있다: Authorization: Bearer CRON_SECRET. CRON_SECRET 이 없으면 아무것도 하지 않는다.
// - 저장함(CRM 키)이 없으면 아무것도 하지 않는다. 저장 없이 알림만 보내면 다음 실행 때 같은 리드를 또 알리게 된다.
// - 저장에 성공한 리드만 알린다. 실패한 리드는 다음 실행에서 다시 시도된다.
// - 리드 내용은 로그에 남기지 않는다. 로그에는 건수만.

export const dynamic = "force-dynamic"
export const maxDuration = 60

/** 지난 3일 치를 다시 훑는다. 저장된 리드 번호로 거르므로 겹쳐도 한 번만 들어간다 */
const LOOKBACK_SEC = 3 * 24 * 3600

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 })
  }
  if (!metaLeadsConfigured()) return NextResponse.json({ skipped: "메타 리드 환경 변수 없음" })
  if (!crmConfigured()) return NextResponse.json({ skipped: "저장함(CRM) 환경 변수 없음" })

  const isTest = process.env.VERCEL_ENV !== "production"
  let leads
  try {
    leads = await fetchRecentMetaLeads(Math.floor(Date.now() / 1000) - LOOKBACK_SEC)
  } catch (e) {
    console.error("[meta-leads] 가져오기 실패", e instanceof Error ? e.message : e)
    return NextResponse.json({ error: "fetch failed" }, { status: 502 })
  }
  if (leads.length === 0) return NextResponse.json({ fetched: 0, saved: 0 })

  let seen: Set<string>
  try {
    seen = await existingMetaLeadIds(leads.map((l) => l.id))
  } catch (e) {
    console.error("[meta-leads] 저장 여부 확인 실패", e instanceof Error ? e.message : e)
    return NextResponse.json({ error: "crm check failed" }, { status: 502 })
  }

  const fresh = leads.filter((l) => !seen.has(l.id)).sort((a, b) => a.created_time.localeCompare(b.created_time))
  // 양식 질문 키 이름만 남긴다(값은 남기지 않음). 맞춤 질문 키가 질문 문구에서 자동으로 만들어져 미리 알 수 없기 때문(12-17 광고 리드 요청)
  if (fresh.length) {
    const keys = [...new Set(fresh.flatMap((l) => l.fields.map((f) => f.name)))]
    console.log("[meta-leads] field keys", { forms: [...new Set(fresh.map((l) => l.form_name || l.form_id))], keys })
  }
  const apiKey = process.env.RESEND_API_KEY
  const resend = apiKey ? new Resend(apiKey) : null
  const adminReady = adminConfigured()
  let saved = 0

  for (const l of fresh) {
    const m = mapMetaLead(l)
    const ok = await saveLead({
      form: "meta_instant_form",
      name: m.name,
      company: m.company,
      phone: m.phone,
      email: m.email,
      org_type: null,
      budget: m.budget,
      message: m.message,
      landing: m.landing,
      referrer: null,
      attribution: {
        meta_lead_id: l.id,
        meta_form_id: l.form_id || "",
        created_time: l.created_time,
        ...(l.ad_name ? { ad_name: l.ad_name } : {}),
        ...(l.campaign_name ? { campaign_name: l.campaign_name } : {}),
        ...(l.platform ? { platform: l.platform } : {}),
        ...(l.is_organic !== undefined ? { is_organic: String(l.is_organic) } : {}),
      },
      source_text: m.source,
      is_test: isTest,
    })
    if (!ok) continue
    saved++
    if (isTest) continue

    const subject = `[위즈더플래닝][메타 신청서] ${m.name || m.company || "이름 없음"}님의 문의가 접수되었습니다`
    const row = (label: string, value: string) =>
      `<tr><td style="padding:7px 14px 7px 0;color:#6b7280;font-size:13px;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:7px 0;font-size:16px;font-weight:bold;color:#111;">${value}</td></tr>`
    const tel = (m.phone || "").replace(/[^\d+]/g, "")
    const html = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0A1A33;">메타 신청서로 새 문의가 들어왔습니다</h2>
        <table style="border-collapse:collapse;margin:8px 0 16px;">
          ${row("이름", esc(m.name || "미입력"))}
          ${row("연락처", m.phone ? `<a href="tel:${esc(tel)}" style="color:#0055FF;text-decoration:none;">${esc(m.phone)}</a>` : "미입력")}
          ${m.email ? row("이메일", `<a href="mailto:${esc(m.email)}" style="color:#0055FF;text-decoration:none;">${esc(m.email)}</a>`) : ""}
          ${m.company ? row("회사명", esc(m.company)) : ""}
          ${m.budget ? row("예산", esc(m.budget)) : ""}
        </table>
        ${m.message ? `<p style="margin:0 0 6px;"><strong>양식 답변</strong></p><div style="background-color:#f5f5f5;padding:12px;border-radius:4px;white-space:pre-wrap;">${esc(m.message, 4000)}</div>` : ""}
        <div style="margin:20px 0 0;padding:12px;border-left:3px solid #0055FF;background:#f5f8ff;">
          <p style="margin:0 0 6px;font-weight:bold;">유입 경로</p>
          <p style="margin:0;font-size:15px;">${esc(m.source)}</p>
          ${m.landing ? `<p style="margin:6px 0 0;color:#666;font-size:13px;">${esc(m.landing)}</p>` : ""}
          <p style="margin:2px 0 0;color:#666;font-size:13px;">접수 시각(메타): ${esc(l.created_time)}</p>
        </div>
      </div>`
    try {
      if (resend) {
        const r = await resend.emails.send({ from: MAIL_FROM, to: ADMIN_EMAILS, replyTo: m.email || undefined, subject, html })
        if (r.error) throw new Error(r.error.message)
      }
    } catch (e) {
      console.error("[meta-leads] 알림 메일 실패", e instanceof Error ? e.message : e)
    }
    await sendLeadSms(
      leadSmsText({
        company: m.company,
        name: m.name,
        phone: m.phone,
        email: m.email,
        budget: m.budget,
        form: "메타 신청서",
        message: [m.message, m.landing].filter(Boolean).join("\n"),
        adminReady,
      }),
    )
  }

  console.log("[meta-leads]", { fetched: leads.length, fresh: fresh.length, saved })
  return NextResponse.json({ fetched: leads.length, fresh: fresh.length, saved })
}
