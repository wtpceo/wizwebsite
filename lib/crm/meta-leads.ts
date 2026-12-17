// 메타 인스턴트 양식(리드 광고) 리드를 Graph API 에서 읽어 온다. 12-17 대표 「3 만들자」, Vercel Pro 라 웹훅 대신 몇 분마다 가져오기.
// 리드 내용(이름·전화)은 저장함(leads 표)과 알림 메일·문자에만 쓴다. 로그에 남기지 않는다.
//
// 환경 변수 (Vercel, 값은 대표가 직접 넣음)
//   META_LEADS_TOKEN    시스템 사용자 토큰(leads_retrieval, pages_show_list, pages_read_engagement, ads_read)
//   META_PAGE_ID        위즈더플래닝 페이스북 페이지 ID
//   META_GRAPH_VERSION  선택. 기본 v24.0

export type MetaLead = {
  id: string
  created_time: string
  form_id?: string
  form_name?: string
  ad_name?: string
  campaign_name?: string
  platform?: string
  is_organic?: boolean
  fields: { name: string; value: string }[]
}

function conf() {
  const token = process.env.META_LEADS_TOKEN
  const pageId = process.env.META_PAGE_ID?.replace(/\D/g, "")
  if (!token || !pageId) return null
  return { token, pageId, ver: process.env.META_GRAPH_VERSION || "v24.0" }
}

export function metaLeadsConfigured() {
  return conf() !== null
}

async function graph<T>(path: string, params: Record<string, string>): Promise<T> {
  const c = conf()
  if (!c) throw new Error("메타 리드 환경 변수가 없습니다")
  const q = new URLSearchParams(params)
  // 토큰은 주소가 아니라 헤더로 보낸다(로그·오류 메시지에 남지 않게)
  const res = await fetch(`https://graph.facebook.com/${c.ver}/${path}?${q.toString()}`, {
    headers: { Authorization: `Bearer ${c.token}` },
    cache: "no-store",
  })
  if (!res.ok) {
    let msg = `${res.status}`
    try {
      const j = (await res.json()) as { error?: { message?: string; code?: number } }
      if (j.error) msg += ` ${j.error.code ?? ""} ${(j.error.message || "").slice(0, 160)}`
    } catch {}
    throw new Error(`메타 ${msg}`)
  }
  return (await res.json()) as T
}

type Paged<T> = { data: T[]; paging?: { next?: string; cursors?: { after?: string } } }

/** 페이지의 인스턴트 양식 목록(활성만) */
async function listForms(): Promise<{ id: string; name: string }[]> {
  const c = conf()!
  const out: { id: string; name: string }[] = []
  let after: string | undefined
  for (let i = 0; i < 10; i++) {
    const p: Record<string, string> = { fields: "id,name,status", limit: "100" }
    if (after) p.after = after
    const r = await graph<Paged<{ id: string; name: string; status?: string }>>(`${c.pageId}/leadgen_forms`, p)
    for (const f of r.data) if (!f.status || f.status === "ACTIVE") out.push({ id: f.id, name: f.name })
    after = r.paging?.next ? r.paging.cursors?.after : undefined
    if (!after) break
  }
  return out
}

/** sinceSec(유닉스 초) 이후에 들어온 리드. 양식마다 최대 500건까지 */
export async function fetchRecentMetaLeads(sinceSec: number): Promise<MetaLead[]> {
  const forms = await listForms()
  const out: MetaLead[] = []
  const filtering = JSON.stringify([{ field: "time_created", operator: "GREATER_THAN", value: sinceSec }])
  for (const f of forms) {
    let after: string | undefined
    for (let i = 0; i < 5; i++) {
      const p: Record<string, string> = {
        fields: "id,created_time,field_data,ad_name,campaign_name,form_id,platform,is_organic",
        filtering,
        limit: "100",
      }
      if (after) p.after = after
      const r = await graph<
        Paged<{
          id: string
          created_time: string
          field_data?: { name: string; values?: string[] }[]
          ad_name?: string
          campaign_name?: string
          form_id?: string
          platform?: string
          is_organic?: boolean
        }>
      >(`${f.id}/leads`, p)
      for (const l of r.data) {
        out.push({
          id: l.id,
          created_time: l.created_time,
          form_id: l.form_id || f.id,
          form_name: f.name,
          ad_name: l.ad_name,
          campaign_name: l.campaign_name,
          platform: l.platform,
          is_organic: l.is_organic,
          fields: (l.field_data || []).map((d) => ({ name: d.name, value: (d.values || []).join(", ") })),
        })
      }
      after = r.paging?.next ? r.paging.cursors?.after : undefined
      if (!after) break
    }
  }
  return out
}

/** 메타 기본 질문 이름 → 저장함 칸. 나머지(맞춤 질문)는 문의 내용에 '질문: 답'으로 적는다 */
const STD: Record<string, "name" | "phone" | "email" | "company" | "budget"> = {
  full_name: "name",
  first_name: "name",
  last_name: "name",
  phone_number: "phone",
  email: "email",
  work_email: "email",
  company_name: "company",
  budget: "budget",
}

export function mapMetaLead(l: MetaLead) {
  const v: Record<string, string> = {}
  const extra: string[] = []
  for (const f of l.fields) {
    const key = STD[f.name]
    if (key && f.value) v[key] = v[key] ? `${v[key]} ${f.value}` : f.value
    else if (f.value) extra.push(`${f.name.replace(/_/g, " ")}: ${f.value}`)
  }
  const where = [l.form_name && `양식 ${l.form_name}`, l.ad_name && `광고 ${l.ad_name}`].filter(Boolean).join(" · ")
  return {
    name: v.name?.slice(0, 100) || null,
    phone: v.phone?.slice(0, 40) || null,
    email: v.email?.slice(0, 200) || null,
    company: v.company?.slice(0, 200) || null,
    budget: v.budget?.slice(0, 100) || null,
    message: extra.join("\n").slice(0, 4000) || null,
    landing: where.slice(0, 300) || null,
    source: `메타 인스턴트 양식${l.platform ? ` (${l.platform === "ig" ? "인스타그램" : l.platform === "fb" ? "페이스북" : l.platform})` : ""}${l.campaign_name ? ` · ${l.campaign_name}` : ""}`.slice(0, 300),
  }
}
