// 영문 사이트 공통 정보. 영문 브랜드 표기는 WIZ THE PLANNING, 법인명은 WIZ THE PLANNING Inc. (2026-10-21 대표 결정, 9/15 'WizThePlanning'을 대체)
// 여기 적는 사실은 국문 사이트·공식 정보와 일치해야 한다. 확인되지 않은 수상·파트너·팀 규모는 쓰지 않는다.
export const EN_BASE = "https://wiztheplanning.com"

export const EN_ORG = {
  name: "WIZ THE PLANNING",
  legalName: "WIZ THE PLANNING Inc.",
  nameKo: "주식회사 위즈더플래닝",
  email: "wiz@wiztheplanning.com",
  phoneKorea: "1670-0704",
  city: "Seoul, Republic of Korea",
  bizRegNo: "668-81-00391",
  founded: "2016",
}

// 11-14: 영문 홈이 8대 솔루션 회사 홈이 되어 메뉴 맨 앞에 서비스(홈 구간)를 둔다. 외국인 사장님 랜딩은 /en 으로 영구 이동했다
export const EN_NAV: { label: string; href: string }[] = [
  { label: "Services", href: "/en#services" },
  { label: "Korea Market Entry", href: "/en/korea-market-entry" },
  { label: "Agency Partners", href: "/en/agency-partners" },
  { label: "Measurement", href: "/en/how-we-measure" },
  { label: "Insights", href: "/en/insights" },
  { label: "Contact", href: "/en/contact" },
]

export const EN_ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${EN_BASE}/en#organization`,
  name: EN_ORG.name,
  legalName: "WIZ THE PLANNING Inc.",
  alternateName: ["위즈더플래닝", "WizThePlanning"],
  url: `${EN_BASE}/en`,
  email: EN_ORG.email,
  foundingDate: EN_ORG.founded,
  address: { "@type": "PostalAddress", addressLocality: "Seoul", addressCountry: "KR" },
  areaServed: { "@type": "Country", name: "South Korea" },
  knowsLanguage: ["en", "ko"],
  description:
    "Seoul-based marketing agency since 2016. Naver marketing, AI search optimization (GEO), SEO, paid social and search, and Korean-language content for brands entering Korea.",
}
