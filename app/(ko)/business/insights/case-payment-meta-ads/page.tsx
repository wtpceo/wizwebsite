import type { Metadata } from "next"
import BizArticle, { CheckItem, BizContactNote } from "@/components/business/BizArticle"
import { share } from "@/lib/share-meta"

// 광고주 사례 (작가 원고 2026-10-29). 대표 결정(10/29): 기업명은 빼고 공개, 상세는 문의가 들어오면 공개.
// 주 키워드: 광고 효율 개선
// 연관 검색어(2026-09-19 자동완성 kpi 군집): 마케팅 성과 측정 방법 / 마케팅 성과 측정 지표 /
//   어트리뷰션 데이터 / 데이터 기반 마케팅 사례
// 숫자 출처: 광고주에게 보낸 최종 결과 보고서(2026-09-30, 메타 광고 관리자 + 광고주 어드민 기준).
// 본문에 넣지 않는 것: 기업명·서비스명·브랜드사, 집행 국가, 가맹점 이름, 소재 원본, 다음 집행 세트 구성과 예산 비율.
const TITLE = "광고 효율 개선 사례: 결제 서비스 기업 메타 광고 3주, 고쳐 쓴 보고서"
const DESC =
  "해외 결제 서비스 기업의 메타 광고 3주 기록입니다. 134만 원으로 랜딩 조회 1만 9천 건을 만들었고, 중간에 나빠진 숫자의 원인과 보고서에서 스스로 취소한 숫자까지 적었습니다."
const DATE = "2026-10-31"
const MODIFIED = "2026-12-17" // 12-17 새 글(퍼포먼스 마케팅) KPI 절로 가는 문장 한 개(콘텐츠 리드 A1, Gemini)
const URL = "https://wiztheplanning.com/business/insights/case-payment-meta-ads"

export const metadata: Metadata = share({
  title: { absolute: `${TITLE} | 위즈더플래닝` },
  description: DESC,
  keywords: ["광고 효율 개선", "마케팅 성과 측정 방법", "마케팅 성과 측정 지표", "어트리뷰션 데이터", "데이터 기반 마케팅 사례"],
  alternates: { canonical: "/business/insights/case-payment-meta-ads" },
  openGraph: { images: ["/covers/business-case-payment-meta-ads.jpg"], title: TITLE, description: DESC, url: URL, type: "article" },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: DATE,
  dateModified: MODIFIED,
  inLanguage: "ko",
  author: { "@id": "https://wiztheplanning.com/#organization" },
  publisher: { "@id": "https://wiztheplanning.com/#organization" },
  mainEntityOfPage: URL,
}

const RESULTS: [string, string][] = [
  ["광고비", "1,346,417원 (한도의 99.9%)"],
  ["도달", "398,405명"],
  ["노출", "113만 회"],
  ["링크 클릭", "30,569회"],
  ["랜딩 페이지 조회", "19,484건"],
  ["조회 1건당 비용", "69원"],
  ["문의 버튼 클릭", "75건"],
  ["문의 1건당 비용", "약 1만 8천 원"],
]

const FAQ = [
  {
    q: "광고 효율이 떨어지면 무엇부터 확인하나요?",
    a: "같은 조건으로 비교하고 있는지부터 봅니다. 이 사례에서는 기간 중에 링크와 지면 비중이 같이 바뀌어 있었습니다. 지면별로 나누고 바뀐 지면을 뺀 뒤 앞 구간과 다시 맞춰 보니, 나빠진 줄 알았던 유입 효율이 그대로였습니다.",
  },
  {
    q: "광고 관리자 숫자와 우리 사이트 숫자가 다르면 어느 쪽을 믿나요?",
    a: "먼저 차이가 얼마인지 봅니다. 이 사례의 목록 조회는 7.5% 차이였고, 메타가 늘 조금 적게 세는 범위 안이었습니다. 페이지 안쪽 행동(상세 조회, 문의)은 광고주 어드민 숫자를 기준으로 판단했습니다. 광고 쪽 집계는 분모를 어떻게 잡느냐에 따라 착시가 생겼기 때문입니다.",
  },
  {
    q: "마케팅 성과 측정 지표는 무엇으로 잡아야 하나요?",
    a: "매출까지 바로 잇기 어렵다면 마케팅이 직접 책임질 수 있는 마지막 단계에서 한 건당 비용을 잡는 편이 낫습니다. 이 사례에서는 문의 한 건에 약 1만 8천 원이 그 기준선이 됐습니다. 그다음 단계(실제 상담)는 광고주 쪽 숫자가 있어야 셀 수 있어서 따로 요청했습니다.",
  },
  {
    q: "이 사례의 기업명이나 상세 자료를 볼 수 있나요?",
    a: "기업명은 공개하지 않습니다. 지면별·구간별 숫자와 보고서 구성은 제안 요청을 주시면 회신 메일에서 보여 드립니다.",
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
        href="/business/insights/case-payment-meta-ads"
        kicker="광고주 사례"
        title={TITLE}
        description={DESC}
        date="2026년 10월 31일"
        ctaTitle="이 사례의 상세는 문의를 주시면 보여 드립니다"
        ctaBody="지면별·구간별 숫자와 최종 보고서가 어떤 순서로 짜여 있는지는 제안 요청을 주신 회사에 회신 메일로 보여 드리겠습니다. 기업명은 공개하지 않습니다."
      >
        <p>
          <strong>
            한 결제 서비스 기업의 해외 메타 광고를 3주 동안 맡아 134만 6,417원으로 랜딩 페이지 조회 19,484건,
            문의 버튼 클릭 75건을 만들었습니다. 문의 한 건에 약 1만 8천 원이 들었습니다.
          </strong>{" "}
          이 글에서 보여 드리고 싶은 건 그 숫자보다 그다음입니다. 중간에 숫자가 나빠졌을 때 무엇부터 봤는지,
          그리고 최종 보고서에서 저희가 쓴 숫자 하나를 왜 취소했는지를 적었습니다.
        </p>
        <p>
          아래 숫자는 모두 2026년 9월 30일 광고주에게 보낸 최종 결과 보고서에서 가져왔습니다. 메타 광고 관리자와
          광고주 쪽 관리자 화면(어드민)의 집계를 함께 놓고 쓴 보고서입니다. 기업명과 집행 국가는 밝히지 않습니다.
        </p>

        <h2>과제와 3주 결과</h2>
        <p>
          광고주는 한국에서 쓸 수 있는 결제 서비스를 동남아 한 나라의 사용자에게 알리려는 기업이었습니다. 광고는
          그 서비스로 혜택을 받을 수 있는 한국 가맹점 목록 페이지로 보냈고, 목표는 그 페이지를 실제로 연 사람의
          수(랜딩 페이지 조회)로 잡았습니다. 기간은 2주 파일럿에 무상 연장 1주를 더한 2026년 9월 8일부터
          29일까지입니다.
        </p>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[320px] text-sm">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-4 py-3 font-bold text-gray-900">항목</th>
                <th className="px-4 py-3 font-bold text-gray-900">3주 합계</th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map(([a, b]) => (
                <tr key={a} className="border-t border-slate-100">
                  <td className="px-4 py-2.5 font-semibold text-gray-900">{a}</td>
                  <td className="px-4 py-2.5 text-gray-700">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>광고 효율 개선은 나빠진 원인을 가르는 데서 시작합니다</h2>
        <p>
          연장 1주 차에 숫자가 눈에 띄게 나빠졌습니다. 클릭한 사람이 페이지까지 도착하는 비율은 76%에서 51%로
          떨어졌고, 조회 1건당 비용은 67원에서 75원으로 올랐습니다. 이때 페이지 언어도 같이 바꿨기 때문에 언어
          탓으로 읽기 쉬운 상황이었습니다.
        </p>
        <p>
          지면별로 나눠 보니 원인은 다른 데 있었습니다. 페이스북 밖의 앱과 웹사이트에 붙는 지면(오디언스
          네트워크)이 그 주 예산의 30%를 가져갔는데, 앞선 2주 동안 이 지면의 비중은 1.3%였습니다. 이 지면에서는
          클릭한 사람의 22%만 페이지에 도착했고 조회 1건당 비용은 112원이었습니다.
        </p>
        <p>
          그 지면을 빼고 앞 구간과 같은 조건으로 다시 놓자 조회 1건당 66원, 도착률 76.1%가 나왔습니다. 앞 구간과
          사실상 같은 숫자입니다. 언어를 바꾼 것은 유입을 해치지 않았다는 뜻입니다.
        </p>
        <p>
          비중이 갑자기 바뀐 건 광고 링크를 고치면서 광고가 새로 만들어졌기 때문입니다. 메타는 새 광고를 처음부터
          다시 학습하는데, 그 초반에 예산이 이 지면으로 크게 흘렀습니다. 링크 하나를 고치는 일이 학습을 다시
          시작하게 만든다는 점을 저희가 미리 말씀드리지 못했고, 보고서에도 그렇게 적었습니다.
        </p>

        <h2>마케팅 성과 측정 방법: 저희 숫자와 광고주 숫자를 맞춰 봤습니다</h2>
        <p>
          광고 쪽 집계만 보고 판단하면 페이지 안에서 일어난 일을 잘못 읽을 수 있습니다. 그래서 광고주에게 어드민의
          날짜별 수치를 받아 저희 집계와 나란히 놓았습니다.
        </p>
        <p>
          전체 기간의 목록 페이지 조회는 광고주 어드민이 20,939건, 메타 광고 관리자가 19,484건으로 7.5%
          차이였습니다. 메타는 클릭과 방문을 잇지 못한 경우를 세지 않아 늘 조금 적게 잡힙니다. 두 시스템이 같은
          현상을 보고 있다는 확인이 먼저 있어야 그다음 해석을 믿을 수 있습니다. 같은 기간 이 페이지에 들어온 방문
          21,077건 중 99.3%가 광고로 들어온 방문이었습니다.
        </p>

        <h2>보고서에 쓴 3.42%를 취소했습니다</h2>
        <p>
          저희 픽셀(광고 측정 코드) 기준으로는 연장 구간에 가맹점 상세 페이지를 연 비율이 3.42%로 올라간 것처럼
          보였습니다. 그런데 광고주 어드민으로 다시 세니 같은 구간이 2.11%로 세 구간 중 가장 낮았습니다.
        </p>
        <p>
          차이는 분모에서 났습니다. 저희는 품질이 나빴던 지면의 유입을 빼고 계산했고, 어드민은 그 유입까지 모두
          셌습니다. 그래서 보고서의 결론을 고쳐 썼습니다. 상세 조회율을 끌어올린 건 언어 고정이 아니라 그보다 앞서
          한 전면 번역이었고(2.53%에서 3.0%대), 언어 고정은 그 수준을 지켰을 뿐입니다. 저희에게 유리한 쪽으로
          보이던 숫자였지만 근거가 약해서 취소했습니다.
        </p>

        <h2>문의는 왜 늘지 않았나</h2>
        <p>
          상세 페이지를 본 사람 중 문의 버튼을 누른 비율은 17.3%, 11.5%, 11.9%로 움직였습니다. 떨어진 건 전면 번역
          시점 한 번이었고 연장 구간에서는 더 내려가지 않았습니다. 저희 픽셀로는 계속 내려가는 것처럼 보였는데
          어드민으로 보니 그렇지 않았습니다.
        </p>
        <p>
          저희는 두 가지로 봤습니다. 영어 화면일 때는 영어를 읽는 사람만 상세까지 들어갔지만, 번역 뒤에는 누구나
          가볍게 들어오니 상세 조회가 늘고 문의 비율은 내려갈 수 있습니다. 버튼 문구가 정중한 표현으로 바뀌면서
          무겁게 읽혔을 가능성도 있습니다.
        </p>
        <p>
          페이지에서 막히는 곳도 하나 찾았습니다. 문의 전환율이 가장 높은 가맹점의 문의 버튼이 메일 작성 화면으로
          연결돼 있었습니다. 광고에서 고칠 일이 아니라 페이지에서 고칠 일이라 광고주에게 가장 먼저 고칠 곳으로
          전달했습니다.
        </p>

        <h2>마케팅 성과 측정 지표: 유입 수 대신 문의 한 건의 값</h2>
        <p>
          3주가 끝나고 남은 가장 쓸모 있는 숫자는 문의 한 건에 약 1만 8천 원이라는 기준선입니다. 다음 집행의 목표를
          &ldquo;유입 몇 명&rdquo;이 아니라 &ldquo;문의 한 건에 얼마&rdquo;로 잡으면 잘 되고 있는지를 훨씬 빨리
          판단할 수 있습니다.
        </p>
        <p>
          다만 75건은 문의 버튼을 누른 횟수이고 실제 상담으로 이어진 건수는 아닙니다. 그 숫자는 가맹점 쪽에만 있어서
          광고주에게 요청해 두었습니다. 그 값을 받아야 문의 한 건의 진짜 값을 셀 수 있습니다.
        </p>
        <p>
          문의 한 건의 값(CPA) 같은 지표를 전환율이나 ROAS 등 다른 KPI와 함께 어떻게 읽는지는{" "}
          <a href="/business/insights/performance-marketing#kpi">퍼포먼스 마케팅 실무 KPI 읽는 법</a>에 정리해
          두었습니다.
        </p>

        <BizContactNote>
          이 사례의 지면별·구간별 숫자와 최종 보고서의 구성은 <a href="/contact">기업 제안 요청 양식</a>으로
          문의를 주시면 회신 메일에서 보여 드리겠습니다.
        </BizContactNote>

        <h2>이 기록으로 말할 수 있는 것과 없는 것</h2>
        <ul>
          <CheckItem>한 기업, 한 매체, 3주의 기록입니다. 다른 업종이나 다른 예산에서도 같은 숫자가 나온다고 말하지 않습니다.</CheckItem>
          <CheckItem>랜딩 조회와 문의 버튼 클릭은 메타 광고 관리자와 광고주 어드민 두 곳에서 확인한 숫자입니다. 실제 상담 건수는 아직 받지 못했습니다.</CheckItem>
          <CheckItem>광고 소재, 다음 집행의 세트 구성과 예산 비율은 본문에 적지 않았습니다.</CheckItem>
        </ul>
        <p>
          제안서의 사례를 어떻게 확인하면 되는지는{" "}
          <a href="/business/insights/agency-selection-criteria">광고대행사 선정 기준과 평가표</a>의 레퍼런스 확인
          질문에 정리했습니다. 이 글의 숫자도 그 질문으로 보시면 됩니다. 언제 어떤 방법으로 쟀는지, 시작 시점 숫자가
          있는지, 같은 방법으로 다시 재면 나오는지입니다.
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
