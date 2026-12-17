// 기업(B2B) 경로 전용 글 목록. 자영업용 lib/guide-articles.ts 와 분리한다.
// 교차 링크를 걸지 않는 것이 정책이라 목록도 따로 관리한다(CLAUDE.md 기업 경로 정책).
export type BizArticle = {
  href: string
  kicker: string
  title: string
  desc: string
  date: string
  /** 실제로 본문을 고친 날. 사이트맵 lastmod 근거 */
  updated?: string
  cover: string
}

export const BUSINESS_ARTICLES: BizArticle[] = [
  {
    href: "/business/insights/viral-marketing",
    kicker: "검색·평판 인사이트",
    title: "바이럴 마케팅, 기업 실무의 핵심은 브랜드 검색 첫 화면 관리",
    desc: "바이럴 마케팅 뜻 풀이에서 그치지 않고 실무 담당자와 팀이 알아야 할 브랜드 검색 첫 화면 관리 방법을 정리했습니다. 6가지 진행 종류, 4단계 프로세스, 대행사 사례 검증 기준과 법적 준수 선까지 확인해 보세요.",
    date: "2026. 12. 17",
    cover: "/covers/business-viral-marketing.jpg",
  },
  {
    href: "/business/insights/influencer-marketing",
    kicker: "인플루언서 마케팅",
    title: "인플루언서 마케팅 뜻부터 방식, 비용, 진행 순서까지 한눈에 보기",
    desc: "인플루언서 마케팅을 처음 기획하거나 내부 품의를 준비하는 담당자를 위한 전체 지도입니다. 시딩과 유튜브 협업 방식, 채널별 성격, 비용 결정 조건, 대가성 표기와 2차 활용, 7단계 실무 진행 순서를 한 번에 정리했습니다.",
    date: "2026. 12. 17",
    cover: "/covers/business-influencer-marketing.jpg",
  },
  {
    href: "/business/insights/performance-marketing",
    kicker: "기업 마케팅 · 퍼포먼스",
    title: "퍼포먼스 마케팅 뜻부터 실무 KPI·대행사 선정 기준까지",
    desc: "퍼포먼스 마케팅의 정확한 뜻과 브랜드 광고와의 차이, 실무에서 관리하는 주요 KPI(CPC·CPA·ROAS), 매체 자동화 운영 방식, 대행사를 고를 때 마케팅 담당자가 확인해야 할 기준까지 실제 집행 기록과 함께 정리했습니다.",
    date: "2026. 12. 17",
    cover: "/covers/business-performance-marketing.jpg",
  },
  {
    href: "/business/insights/influencer-seeding",
    kicker: "기업 마케팅 · 인플루언서",
    title: "인플루언서 시딩, 대행사·플랫폼 비교 전 회사가 정할 7가지 기준",
    desc: "인플루언서 시딩을 맡기기 전 품의서와 브리프에 담을 항목을 정리했습니다. 무상 발송과 유료 협찬의 차이, 인플루언서 시딩 비용 결정 요인, 대행사·플랫폼 비교 기준과 광고 표시, 2차 활용 계약까지 확인해 보세요.",
    date: "2026. 11. 25",
    cover: "/covers/business-influencer-seeding.jpg",
  },
  {
    href: "/business/insights/seo-consulting",
    kicker: "기업 마케팅 · 검색",
    title: "SEO 컨설팅 맡기면 첫 달에 무엇을 보고 바꾸나: 기업 SEO 실측 사례",
    desc: "SEO 컨설팅 첫 달에는 노출 검색어 대조, 페이지 제목 수정, 내부 중복 점검, 색인 요청부터 합니다. 구글 서치콘솔 실측 사례로 바뀌는 것과 산출물을 확인하세요.",
    date: "2026. 11. 18",
    updated: "2026. 12. 17",
    cover: "/covers/business-seo-consulting.jpg",
  },
  {
    href: "/business/insights/shortform-production",
    kicker: "기업 마케팅 · 콘텐츠",
    title: "숏폼 제작 산출물 목록과 비용 견적서 보는 법",
    desc: "숏폼 제작 하루 촬영으로 받는 세로 편집본, 광고 하이라이트, 채널별 사진과 자막 목록부터 장면 구성안 기획, 견적서 항목 분리, 월간 리포트 확인 기준까지 기업 담당자용 실무 기준을 정리했습니다.",
    date: "2026. 11. 17",
    cover: "/covers/business-shortform-production.jpg",
  },
  {
    href: "/business/insights/youtuber-casting",
    kicker: "기업 마케팅 · 인플루언서",
    title: "유튜버 섭외 비용·단가 산정 기준과 플랫폼·대행사·직접 연락 비교",
    desc: "유튜버 섭외 단가가 정해지는 조건과 플랫폼·에이전시·직접 연락 경로의 차이, 채널 데이터로 후보를 거르는 법과 계약 체크포인트를 마케팅 담당자 시각에서 정리했습니다.",
    date: "2026. 11. 11",
    cover: "/covers/business-youtuber-casting.jpg",
  },
  {
    href: "/business/insights/imc-marketing",
    kicker: "기업 마케팅 · IMC",
    title: "IMC 뜻(통합 마케팅)과 전략 수립 5단계, 기획 예시",
    desc: "IMC(통합 마케팅 커뮤니케이션)의 정확한 뜻과 4A's 정의를 짚어봅니다. 채널별 역할을 나누는 전략 수립 5단계부터 신제품 캠페인 가상 예시, 자주 묻는 질문까지 정리했습니다.",
    date: "2026. 11. 10",
    updated: "2026. 11. 19",
    cover: "/covers/business-imc-marketing.jpg",
  },
  {
    href: "/business/insights/enterprise-geo-adoption",
    kicker: "도입 준비",
    title: "기업 GEO 도입 순서: 법무·홍보 검토부터 보고 체계까지 6단계",
    desc: "기업 GEO 도입은 사이트 수정보다 지금 상태를 재고 담당을 정하는 일이 먼저입니다. 법무·홍보 검토를 어디에 넣을지, 누가 맡을지, 윗선에 무엇을 보고할지 여섯 단계로 정리했습니다.",
    date: "2026. 10. 31",
    cover: "/covers/business-enterprise-geo-adoption.jpg",
  },
  {
    href: "/business/insights/case-payment-meta-ads",
    kicker: "광고주 사례",
    title: "광고 효율 개선 사례: 결제 서비스 기업 메타 광고 3주, 고쳐 쓴 보고서",
    desc: "해외 결제 서비스 기업의 메타 광고 3주 기록입니다. 134만 원으로 랜딩 조회 1만 9천 건을 만들었고, 중간에 나빠진 숫자의 원인과 보고서에서 스스로 취소한 숫자까지 적었습니다.",
    date: "2026. 10. 31",
    updated: "2026. 12. 17",
    cover: "/covers/business-case-payment-meta-ads.jpg",
  },
  {
    href: "/business/insights/weekly-report-sample",
    kicker: "보고 체계",
    title: "마케팅 성과 측정 지표: 계약하면 받는 주간 보고서 6쪽",
    desc: "월 운영 계약을 맺으면 받는 주간 보고서를 저희 회사 것으로 보여 드립니다. 첫 장의 지표 네 개와 엔진별 표, 카테고리 점유율 0%처럼 안 좋은 숫자까지 그대로입니다.",
    date: "2026. 10. 31",
    cover: "/covers/business-weekly-report-sample.jpg",
  },
  {
    href: "/business/insights/inhouse-vs-agency",
    kicker: "조직 구성",
    title: "인하우스 vs 대행사: 마케터 1명 실제 비용과 업무를 나누는 기준",
    desc: "마케터 한 명을 뽑으면 회사가 실제로 내는 돈을 2026년 4대보험 요율로 계산하고, 안에 둘 일과 밖에 맡길 일을 업무별로 나눴습니다. 첫 담당자를 누구로 뽑을지와 대행사를 써도 회사가 쥐고 있어야 할 것까지 정리했습니다.",
    date: "2026. 10. 27",
    cover: "/covers/business-inhouse.jpg",
  },
  {
    href: "/business/insights/marketing-agency-fee",
    kicker: "비용 구조",
    title: "마케팅 대행사 수수료 구조 3가지: 어디서 손해가 나는가",
    desc: "정액·광고비 연동·성과형 셋의 차이와 구조마다 광고주가 손해 보는 지점, 계약서에서 확인할 여섯 가지, 그리고 저희가 받는 방식과 온보딩비를 따로 두는 이유를 공개합니다.",
    date: "2026. 10. 10",
    updated: "2026. 12. 17",
    cover: "/covers/business-fee.jpg",
  },
  {
    href: "/business/insights/agency-selection-criteria",
    kicker: "대행사 선정",
    title: "광고대행사 선정 기준 6가지와 평가표: 계약서에서 확인할 것까지",
    desc: "제안서를 점수로 바꾸는 여섯 축과 배점 예시, 레퍼런스를 재현 가능성으로 확인하는 법, 계약서에서 확인할 여섯 가지, 대행사를 바꿀 때 챙길 것까지 제안을 받는 쪽에서 정리했습니다.",
    date: "2026. 9. 30",
    updated: "2026. 12. 17",
    cover: "/covers/business-agency-selection.jpg",
  },
  {
    href: "/business/insights/marketing-agency-rfp",
    kicker: "대행사 선정",
    title: "마케팅 대행사 RFP에 넣어야 할 12가지: 제안을 받는 쪽에서 본 기준",
    desc: "RFP가 비어 있으면 제안서도 비어서 돌아옵니다. 비교 가능한 제안을 받으려면 과제 정의부터 계정 소유권, 보고 체계, 평가 배점까지 적혀 있어야 합니다. 제안을 받는 대행사 입장에서 무엇이 있으면 정확한 견적이 나오는지 정리했습니다.",
    date: "2026. 9. 20",
    updated: "2026. 12. 17",
    cover: "/covers/business-rfp.jpg",
  },
]

export function relatedBizArticles(href: string, limit = 2) {
  return BUSINESS_ARTICLES.filter((a) => a.href !== href).slice(0, limit)
}
