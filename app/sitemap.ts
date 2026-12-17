import type { MetadataRoute } from "next"
import { GUIDE_ARTICLES } from "@/lib/guide-articles"

const BASE_URL = "https://wiztheplanning.com"

// lastmod는 "실제로 고친 날"이어야 한다. 전부 빌드 시각으로 내보내면
// 검색엔진이 매 배포마다 전 페이지가 바뀐 걸로 읽고, 어느 게 새 글인지 구분하지 못한다.
// (구글은 lastmod가 반복적으로 부정확하면 무시한다고 명시. 빙은 크롤 예산까지 깎인다)
// 가이드 글은 lib/guide-articles.ts의 발행일을, 나머지는 아래 상수를 쓴다.
const SITE_UPDATED = "2026-08-20"

// "2026. 8. 20" → "2026-08-20"
function parseKoDate(d: string): string | null {
  const m = d.match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/)
  if (!m) return null
  return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`
}

const GUIDE_DATES = new Map<string, string>(
  GUIDE_ARTICLES.flatMap((a) => {
    // 제목·본문을 고친 날이 있으면 그날이 lastmod다. 발행일이 아니다.
    const d = parseKoDate(a.updated ?? a.date)
    return d ? ([[a.href, d]] as [string, string][]) : []
  })
)

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; lastmod?: string }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly", lastmod: "2026-11-10" }, // 11-10 제목·설명 변경
    // 2026-11-04 리뉴얼 새 쪽 — 서비스 8 · 업종별 3 · 전문 인력 · 회사소개
    ...["search", "performance", "viral", "influencer", "content", "global", "homepage", "offline"].map((s) => ({ path: `/services/${s}`, priority: 0.9, changeFrequency: "monthly" as const, lastmod: s === "influencer" ? "2026-11-08" : s === "search" || s === "homepage" ? "2026-11-10" : "2026-11-04" })), // search·homepage: 11-10 제목·설명 변경, // influencer: 11-08 칸 구성 전체 개편
    { path: "/team", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly", lastmod: "2026-11-05" },
    { path: "/en", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-14" },
    { path: "/en/korea-market-entry", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-07" },
    { path: "/en/agency-partners", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-12-07" },
    { path: "/en/how-we-measure", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/en/contact", priority: 0.6, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/en/insights", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-12-07" },
    { path: "/en/insights/naver-ads", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-12-07" },
    { path: "/en/insights/naver-reviews", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-12-03" },
    { path: "/en/insights/naver-place", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-12-02" },
    { path: "/en/insights/naver-seo-guide", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-11-25" },
    { path: "/en/insights/korean-influencer-marketing", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-11-25" },
    { path: "/en/insights/korea-press-release-distribution", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-11-25" },
    { path: "/en/insights/marketing-in-korea-2026", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/en/insights/naver-blocks-ai-crawlers", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/en/insights/naver-vs-google-korea", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-12-03" },
    { path: "/en/insights/case-clinic-chatgpt", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/en/insights/case-dental-llms-txt", priority: 0.7, changeFrequency: "monthly", lastmod: "2026-09-15" },
    { path: "/zh", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-14" },
    { path: "/vi", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-14" },
    { path: "/focusmedia", priority: 0.8, changeFrequency: "monthly" },
    { path: "/medical-diagnosis", priority: 0.9, changeFrequency: "monthly" },
    { path: "/diagnosis", priority: 0.9, changeFrequency: "monthly" },
    { path: "/medical-geo-agency", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-10" }, // 11-10 보고 주기 월 1회로
    { path: "/site-check", priority: 0.9, changeFrequency: "monthly" },
    { path: "/how-we-measure", priority: 0.8, changeFrequency: "monthly", lastmod: "2026-09-09" },
    { path: "/business", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/business/insights", priority: 0.8, changeFrequency: "weekly", lastmod: "2026-12-17" },
    { path: "/business/insights/viral-marketing", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/influencer-marketing", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/performance-marketing", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/influencer-seeding", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-25" },
    { path: "/business/insights/seo-consulting", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/shortform-production", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-17" },
    { path: "/business/insights/youtuber-casting", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-11" },
    { path: "/business/insights/imc-marketing", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-19" },
    { path: "/business/insights/enterprise-geo-adoption", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/business/insights/case-payment-meta-ads", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/weekly-report-sample", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/business/insights/marketing-agency-rfp", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/marketing-agency-fee", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/agency-selection-criteria", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-12-17" },
    { path: "/business/insights/inhouse-vs-agency", priority: 0.9, changeFrequency: "monthly", lastmod: "2026-11-04" },
    { path: "/guide", priority: 0.9, changeFrequency: "weekly" },
    { path: "/guide/geo", priority: 1.0, changeFrequency: "weekly" },
    { path: "/guide/geo-optimization-service", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-vs-seo", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/hospital-marketing-cost", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/hospital-website", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/slow-business-checks", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/elevator-tv-ad-cost", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/clinic-opening-marketing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-orthopedic-chatgpt", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/naver-blog-rank-compare", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/what-ai-quotes", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/what-is-llms-txt", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/ai-crawler-names", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-dental-llms-factsheet", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/naver-ai-briefing-vs-web-tab", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-agency-recommendation-check", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-diy-or-agency", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/structured-data-types", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/structured-data-not-working", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-measurement-tools", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/naver-google-share", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/measure-ai-traffic", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/naver-ai-briefing", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-cost", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/geo-marketing-effect", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-clinic-ai-questions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-pension-direct-booking", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-third-party-citation", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/platform-ai-crawler-status", priority: 0.9, changeFrequency: "weekly" },
    { path: "/guide/how-to-choose-geo-agency", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/bing-index-bottleneck", priority: 0.9, changeFrequency: "weekly" },
    { path: "/theater", priority: 0.8, changeFrequency: "weekly" },
    { path: "/theater/ep1-closed-door", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep2-half-open-door", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep3-invisible-wall", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep4-doorless-shop", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep5-unread-invitation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep6-picky-guests", priority: 0.8, changeFrequency: "monthly" },
    { path: "/theater/ep7-toll-gate", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/what-is-geo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/is-geo-abuse", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/case-mobile-carwash", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/case-urology-clinic", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/check-hospital-ai-visibility", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/case-blog-omission", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/naver-blocks-ai-crawlers", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/ranked-but-not-in-chatgpt", priority: 0.9, changeFrequency: "monthly" },
    { path: "/guide/get-cited-by-ai", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/naver-place-checklist", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/medical-geo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/dental-geo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/skincare-geo", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/ai-engines-cite-differently", priority: 0.8, changeFrequency: "monthly" },
    { path: "/guide/why-ads-stop-working", priority: 0.8, changeFrequency: "monthly" },
  ]

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: r.lastmod ?? GUIDE_DATES.get(r.path) ?? SITE_UPDATED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
