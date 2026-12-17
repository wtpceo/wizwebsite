import type { Metadata } from "next"
import BizArticle, { CheckItem } from "@/components/business/BizArticle"
import { share } from "@/lib/share-meta"

// 주 키워드: 퍼포먼스 마케팅 (아레프스 한국 월 2,100, 팀장 12/17)
// 연관 검색어(구글 자동완성 2026-12-17): 퍼포먼스 마케팅 뜻 / 퍼포먼스 마케팅이란 / 퍼포먼스 마케팅 KPI /
//   퍼포먼스 마케팅 대행사 / 퍼포먼스 마케팅 대행
// 원고: 27.자사브랜딩/20_글/원고/2026-12-17_퍼포먼스마케팅_칼럼.md (콘텐츠 리드, 문장은 Gemini).
//   12/17 대표 「승인할께」(팀장 세션). title·description·본문·FAQ는 원고 그대로 옮겼다.
// 숫자 출처: 결제 서비스 기업 3주는 /business/insights/case-payment-meta-ads, 펜션 24일과 NCSolutions 49%·11%는 /services/performance
const TITLE = "퍼포먼스 마케팅 뜻부터 실무 KPI·대행사 선정 기준까지"
const DESC =
  "퍼포먼스 마케팅의 정확한 뜻과 브랜드 광고와의 차이, 실무에서 관리하는 주요 KPI(CPC·CPA·ROAS), 매체 자동화 운영 방식, 대행사를 고를 때 마케팅 담당자가 확인해야 할 기준까지 실제 집행 기록과 함께 정리했습니다."
const DATE = "2026-12-17"
const URL = "https://wiztheplanning.com/business/insights/performance-marketing"

export const metadata: Metadata = share({
  title: { absolute: `${TITLE} | 위즈더플래닝` },
  description: DESC,
  keywords: [
    "퍼포먼스 마케팅", "퍼포먼스 마케팅 뜻", "퍼포먼스 마케팅이란",
    "퍼포먼스 마케팅 KPI", "퍼포먼스 마케팅 대행사", "퍼포먼스 마케팅 대행",
  ],
  alternates: { canonical: "/business/insights/performance-marketing" },
  openGraph: { images: ["/covers/business-performance-marketing.jpg"], title: TITLE, description: DESC, url: URL, type: "article" },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: DATE,
  dateModified: DATE,
  inLanguage: "ko",
  image: "https://wiztheplanning.com/covers/business-performance-marketing.jpg",
  author: { "@id": "https://wiztheplanning.com/#organization" },
  publisher: { "@id": "https://wiztheplanning.com/#organization" },
  mainEntityOfPage: URL,
}

/** 실무에서 자주 다루는 KPI. 정의만 적고 기준 숫자는 두지 않는다 */
const KPIS: [string, string, string][] = [
  ["클릭당 비용(CPC)", "광고 클릭 1회를 얻는 데 든 비용", "초기 유입 단가와 소재의 클릭 매력도를 점검할 때"],
  ["전환율", "방문자 중 목표 행동(문의·구매 등)을 마친 비율", "광고 클릭 후 도착한 페이지의 설득력과 편의성을 볼 때"],
  ["전환 1건당 비용(CPA)", "회원가입·문의·구매 등 목표 행동 1건을 만든 비용", "B2B 도입 상담이나 예약처럼 건당 획득 비용 관리가 중요할 때"],
  ["광고비 대비 매출(ROAS)", "지출한 광고비 대비 발생한 매출액의 비율", "자사몰·커머스처럼 결제 금액이 바로 집계되는 캠페인을 평가할 때"],
]

const FAQ = [
  {
    q: "퍼포먼스 마케팅이란 무엇이며 브랜드 광고와 어떻게 다른가요?",
    a: "클릭, 회원가입, 문의, 구매처럼 잴 수 있는 행동을 목표로 광고를 집행하고 그 숫자를 보며 예산과 소재를 계속 고치는 마케팅입니다. 기억과 호감을 높이는 브랜드 인지도 광고와 달리 투입 비용 대비 실제 전환 행동이 몇 건 일어났는지를 재고 개선합니다.",
  },
  {
    q: "우리 팀에 맞는 퍼포먼스 마케팅 KPI는 어떻게 정하나요?",
    a: "회사의 목표가 문의 확보인지 구매인지에 따라 정합니다. 도입 상담이나 견적 문의가 목표인 조직은 전환 1건당 비용(CPA)을 중심으로 보고, 결제가 바로 일어나는 커머스 조직은 광고비 대비 매출(ROAS)과 전환율을 핵심 지표로 관리합니다.",
  },
  {
    q: "퍼포먼스 마케팅 대행을 맡길 때 초기 예산은 어떻게 잡나요?",
    a: "여러 소재를 시험하고 우리 회사의 전환 비용 기준선을 확인할 수 있는 구간으로 설계합니다. 본문의 결제 서비스 기업 사례에서는 3주간 1,346,417원의 광고비로 문의 버튼 클릭 1건당 약 1만 8천 원이라는 기준선을 확인했으며, 가용 예산 구간을 알려 주시면 맞춤 매체와 운영안을 안내해 드립니다.",
  },
  {
    q: "대행 계약이 종료되면 그동안 쌓인 광고 데이터는 어떻게 되나요?",
    a: "처음에 광고 계정을 누구 명의로 열었는지에 따라 달라집니다. 위즈더플래닝은 고객사 명의로 계정을 개설하고 운영 관리자로 등록해 실무를 진행하므로 계약이 끝나도 계정과 데이터는 모두 고객사에 남습니다.",
  },
  {
    q: "퍼포먼스 광고만 먼저 맡기고 나중에 다른 영역으로 넓힐 수 있나요?",
    a: "가능합니다. 퍼포먼스 마케팅만 단독으로 시작해 전환 측정과 효율을 확인한 뒤 인플루언서 섭외나 검색 최적화로 넓히실 수 있으며, 대표전화(1670-0704)나 온라인 문의로 과제를 남겨 주시면 전담 AE가 안내해 드립니다.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <BizArticle
        href="/business/insights/performance-marketing"
        kicker="퍼포먼스"
        title={TITLE}
        description={DESC}
        date="2026년 12월 17일"
        ctaTitle="우리 조직의 현재 과제와 예산 구간에 맞는 운영안이 필요하신가요?"
        ctaBody="해결하려는 마케팅 과제와 가용 예산 구간을 남겨 주시면 전담 AE가 전환 측정 환경부터 검토해 맞춤 제안서를 보내 드립니다. 모든 작업은 비밀유지계약(NDA) 체결 뒤 시작하며, 대표전화(1670-0704)로도 편히 문의하실 수 있습니다."
      >
        <p>
          퍼포먼스 마케팅은 클릭·문의·구매처럼 잴 수 있는 행동을 목표로 광고를 집행하고 숫자를 보며 개선하는
          방식입니다. 이 글에서는 실무 KPI와 운영 매체, 대행에 앞서 확인할 기준까지 짚어 드립니다.
        </p>

        <h2>퍼포먼스 마케팅 뜻과 브랜드 광고와의 차이</h2>
        <p>
          클릭, 회원가입, 상담 문의, 구매처럼 숫자로 잴 수 있는 행동을 목표로 광고를 집행하고, 집계된 데이터를
          보며 예산과 광고 소재를 계속 고치는 활동이 이 마케팅의 핵심입니다. 광고를 노출하는 데 그치지 않고
          매주 확인되는 성과 지표를 근거로 운영 방향을 수정합니다.
        </p>
        <p>
          기업의 마케팅 팀에서 함께 검토하는 브랜드 인지도 광고와는 목적과 재는 숫자가 다릅니다. 브랜드 광고는
          우리 회사와 서비스를 얼마나 많은 잠재 고객이 기억하고 호감을 느끼는지를 살핍니다. 반면 퍼포먼스
          캠페인은 투입한 비용 대비 몇 명이 웹페이지에 들어왔고, 실제 문의나 결제가 몇 건 일어났는지를
          추적합니다. 감이나 추측 대신 수집된 숫자로 어느 채널에 예산을 더 실을지, 효율이 떨어진 이미지와
          문구를 언제 바꿀지 결정합니다.
        </p>

        <h2 id="kpi">실무에서 보는 퍼포먼스 마케팅 KPI</h2>
        <p>
          팀 내부와 대행사가 같은 기준으로 성과를 관리하려면 KPI(목표 달성도를 재는 핵심 성과 지표)부터
          맞추어야 합니다. 실무에서 자주 다루는 주요 지표의 정의와 활용 시점을 정리했습니다.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-4 py-3 font-bold text-gray-900">용어</th>
                <th className="px-4 py-3 font-bold text-gray-900">뜻</th>
                <th className="px-4 py-3 font-bold text-gray-900">언제 보나</th>
              </tr>
            </thead>
            <tbody>
              {KPIS.map(([a, b, c]) => (
                <tr key={a} className="border-t border-slate-100">
                  <td className="px-4 py-2.5 font-semibold text-gray-900">{a}</td>
                  <td className="px-4 py-2.5 text-gray-700">{b}</td>
                  <td className="px-4 py-2.5 text-gray-700">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          어떤 KPI를 볼지는 회사의 목표가 문의냐 구매냐에 따라 정합니다. B2B 도입 상담이나 서비스 견적 문의가
          목표인 조직은 전환 1건당 비용(CPA)을 중심에 두고, 온라인 스토어에서 즉시 결제를 일으켜야 하는 팀은
          광고비 대비 매출(ROAS)과 전환율을 함께 살핍니다.
        </p>

        <h2>운영 매체 선택과 자동화 시대의 핵심 변수</h2>
        <p>
          매체는 많이 열기보다 업종과 고객의 탐색 동선에 맞는 곳만 고르는 편이 예산 낭비를 줄입니다.
          위즈더플래닝은 네이버 검색광고·디스플레이광고(배너 광고), 메타(인스타그램·페이스북), 구글·유튜브,
          카카오 모먼트, 당근을 운영하며 잠재 고객의 동선에 맞춰 매체를 조합합니다. 해결책을 직접 검색하는
          수요가 뚜렷한 업종은 검색광고를 배치하고, 시각적인 발견과 흥미 유발이 필요한 서비스는 메타나 유튜브
          등을 함께 설계합니다.
        </p>
        <p>
          최근 매체 환경에서 담당자가 주목할 흐름은 자동화입니다. 각 매체의 공식 안내에 따르면 메타
          Advantage+(어드밴티지 플러스)와 구글 실적 최대화(Performance Max) 캠페인은 입찰, 예산, 잠재고객을
          시스템이 자동으로 맞춥니다. 수동으로 연령이나 관심사를 잘게 쪼개어 설정하던 방식의 변별력이 줄어든
          것입니다.
        </p>
        <p>
          실제로 NCSolutions의 2023년 &lsquo;Five Keys to Advertising Effectiveness&rsquo; 조사에서는 광고가
          만든 추가 매출의 49%가 소재에서 나왔고, 타겟팅 비중은 11%였습니다. 미국 소비재 광고를 분석한
          조사라는 점을 감안해야 하지만, 매체 자동화가 자리 잡은 지금 실무 현장에서 성과가 갈리는 지점 역시
          타겟 설정보다 시선을 멈추게 하는 소재와 빈틈없는 전환 설계에 있습니다.
        </p>

        <h2>전환 측정부터 시작하는 실무 순서와 실제 기록</h2>
        <p>
          저희가 <a href="/services/performance">퍼포먼스 광고 대행 서비스</a>를 시작할 때 가장 먼저 하는 일은
          광고 집행이 아니라 전환을 정확히 재는 장치를 바로잡는 작업입니다. 웹사이트에 픽셀(방문자 행동을
          기록하는 코드)과 전환 API(서버에서 매체로 전환 데이터를 직접 보내 누락을 줄이는 방식)를 연결하고,
          문의·예약·구매로 나눈 전환 이벤트가 오차 없이 찍히는지 점검합니다.
        </p>
        <p>
          측정 환경이 잡히면 소재를 여러 개 시험해 반응 좋은 소재에 예산을 모으고, 반응이 떨어진 소재는 사내
          촬영팀이 다시 찍어 바꿉니다. 동시에 구글의 웹·앱 분석 도구인 GA4로 어느 유입이 실제 매출로
          이어졌는지 확인합니다.
        </p>

        <h3>문의 기준선을 확보한 사례</h3>
        <p>
          한 결제 서비스 기업(기업명·국가 비공개)과 2026년 9월 8일~29일 3주간 진행한 메타 광고 기록입니다.
          광고비 1,346,417원을 집행해 랜딩 페이지(광고 클릭 후 도착하는 웹페이지) 조회 19,484건(조회 1건당
          69원), 문의 버튼 클릭 75건(문의 1건당 약 1만 8천 원)을 기록했습니다. 단, 75건은 버튼 클릭이며 실제
          상담 건수는 아닙니다.
        </p>
        <p>
          3주 뒤 이 조직에 가장 쓸모 있게 남은 숫자는 &lsquo;문의 한 건에 약 1만 8천 원&rsquo;이라는
          기준선이었습니다. 다른 업종이나 예산에서도 같은 숫자가 나온다고 말할 수는 없지만, 현재 문의 클릭
          하나를 얻는 비용을 확인했기에 다음 예산과 페이지를 고치는 명확한 잣대가 생겼습니다. 상세 과정은{" "}
          <a href="/business/insights/case-payment-meta-ads">결제 서비스 기업 메타 광고 3주 사례</a>에서 보실 수
          있습니다.
        </p>

        <h3>셀 수 없는 숫자를 그대로 밝힌 사례</h3>
        <p>
          측정의 한계를 명확히 기록한 사례도 있습니다. 한 펜션의 메타 릴스 광고를 24일간 운영하며 매체 화면
          기준 광고비 131만 원, 클릭 26,456회, 클릭당 약 50원을 기록했습니다. 그러나 실제 예약 기여는 광고
          데이터로 셀 수 없었고, 보고서에도 셀 수 없었다고 그대로 적었습니다. 성과를 추측으로 부풀리지 않고 셀
          수 없는 숫자는 셀 수 없다고 적는 것이 저희가 지키는 보고 원칙입니다.
        </p>

        <h2 id="agency-criteria">퍼포먼스 마케팅 대행사 선정 시 확인할 기준</h2>
        <p>
          외부 대행사를 검토 중이라면 제안서를 받기 전 아래 기준을 확인해 보시기 바랍니다. 내부 검토용 양식이
          필요한 팀을 위해{" "}
          <a href="/business/insights/agency-selection-criteria">광고대행사 선정 기준과 평가표</a>도 따로
          마련해 두었습니다.
        </p>
        <ul>
          <CheckItem>
            <strong>광고 계정 명의</strong>: 광고 계정을 회사 명의로 여는지 확인해야 합니다. 저희는 고객사
            명의로 열고 저희를 운영 관리자로 등록해, 계약이 끝나도 계정과 데이터가 회사에 남습니다.
          </CheckItem>
          <CheckItem>
            <strong>광고비와 수수료 분리</strong>: 두 항목이 나뉘어 있어야 합니다. 저희는 광고비를 고객사가
            매체에 직접 결제하고 대행 수수료는 따로 정산합니다. 정산 구조는{" "}
            <a href="/business/insights/marketing-agency-fee">마케팅 대행사 수수료 구조</a>에서 자세히
            다루었습니다.
          </CheckItem>
          <CheckItem>
            <strong>매체 화면 기준 보고</strong>: 숫자를 매체 화면 그대로 주는지, 측정하기 어려운 항목을
            어렵다고 밝히는지 살펴야 합니다. 실제 양식은{" "}
            <a href="/business/insights/weekly-report-sample">주간 보고서 샘플</a>에 공개해 두었습니다.
          </CheckItem>
          <CheckItem>
            <strong>전환 측정 사전 점검</strong>: 광고비를 쓰기 전에 픽셀과 전환 이벤트 등 전환 측정 환경부터
            점검하는 팀인지 확인하십시오.
          </CheckItem>
          <CheckItem>
            <strong>소재 제작 주체와 주기</strong>: 소재를 누가 얼마나 자주 만들고 바꾸는지가 성과의 지속성을
            좌우합니다.
          </CheckItem>
          <CheckItem>
            <strong>담당자 유지 여부</strong>: 담당자가 끝까지 같은 사람인지 중요합니다. 저희는 1:1 전담
            AE(캠페인 기획·운영을 총괄하는 광고기획자)가 기획부터 끝까지 맡고, 주간 리포트와 예산·소재
            개선안을 냅니다.
          </CheckItem>
          <CheckItem>
            <strong>계약 전 비밀유지계약(NDA)</strong>: 저희는 모든 작업을 비밀유지계약(NDA, 업무상 알게 된
            기업 정보를 외부에 유출하지 않기로 맺는 계약) 체결 뒤에 시작합니다.
          </CheckItem>
        </ul>
        <p>
          위즈더플래닝은 2016년 설립된 10년 차 에이전시로, 7,000여 곳의 광고주와 협업하며 2016년부터 광고주와의
          소송 0건을 이어 오고 있습니다. 인하우스(사내 직접 운영) 6개 부서가 협업해 데이터 분석부터
          재촬영·소재 교체까지 빠르게 대응합니다. 처음에는 퍼포먼스 마케팅만 단독으로 맡기실 수 있고, 추후
          단계에 맞춰 인플루언서 섭외나 검색 최적화(검색 결과에서 웹페이지가 잘 찾히도록 구조와 콘텐츠를
          다듬는 작업)로 넓히실 수 있습니다.
        </p>

        <h2>자주 묻는 질문</h2>
        <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {FAQ.map((f) => (
            <div key={f.q} className="px-5 py-5">
              <dt className="font-bold text-gray-900">{f.q}</dt>
              <dd className="mt-2 text-gray-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </BizArticle>
    </>
  )
}
