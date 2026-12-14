import type { Metadata } from "next"
import GuideArticle from "@/components/guide/GuideArticle"
import { share } from "@/lib/share-meta"

// 2026-12-14 대표 지시: 네이버 14편(GEO 마케팅, 세팅해 놓으면 좋은 이유 5가지, 224515323370)을 홈페이지 칼럼으로 재구성.
// 중복을 피하려고 축을 '광고와 비교한 GEO 마케팅 효과'로 바꾸고 문장을 새로 썼다(Gemini 작성, 네이버 원문과 12자 연속 겹침 0.6%).
// 주 키워드: GEO 마케팅 효과. 팀장 세션이 사실만 확인했다(보장 표현 1곳 교체).
const TITLE = "검색광고·메타 광고와 나란히 본 GEO 마케팅 효과와 예산 판단 기준"
const DESC =
  "검색광고와 인스타그램·페이스북 광고를 집행 중인 마케터, 병원 원장님, 매장 대표님을 위해 GEO 마케팅 효과를 광고와 비교했습니다. 노출 영역의 차이부터 소재 운영 부담, 고객의 재검색 동선까지 실무 기준으로 확인해 보세요."
const DATE = "2026-12-14"
const URL = "https://wiztheplanning.com/guide/geo-marketing-effect"

export const metadata: Metadata = share({
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/guide/geo-marketing-effect" },
  openGraph: {
    images: ["/covers/geo-marketing-effect.jpg"], title: TITLE, description: DESC, url: URL, type: "article",
  },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: DATE,
  dateModified: DATE,
  inLanguage: "ko",
  image: "https://wiztheplanning.com/covers/geo-marketing-effect.jpg",
  author: { "@id": "https://wiztheplanning.com/#organization" },
  publisher: { "@id": "https://wiztheplanning.com/#organization" },
  mainEntityOfPage: URL,
}

const FAQ = [
  {
    "q": "집행 중인 검색광고나 메타 광고를 끄고 GEO로 전환해야 하나요?",
    "a": "광고를 끄라고 권하지 않습니다. 검색·메타 광고가 당장의 유입과 도달을 만든다면, GEO는 광고비로 살 수 없는 AI 답변 문장과 재검색 시의 정보 신뢰도를 채워 주므로 광고와 함께 운영하는 것이 바람직합니다."
  },
  {
    "q": "GEO 마케팅 효과를 노출 횟수나 매출 같은 숫자로 약속하나요?",
    "a": "효과를 숫자로 미리 약속하지 않습니다. 질문 맥락마다 달라지는 AI 답변 특성상 확정 수치를 미리 정하는 대신, 매주 같은 기준으로 답변 현황을 측정하고 매월 보고하며 흐름을 관리합니다."
  },
  {
    "q": "AI가 영업시간이나 가격을 틀리게 안내하는 문제도 막을 수 있나요?",
    "a": "인터넷에 오래되거나 틀린 영업시간, 전화번호, 위치, 가격 정보가 남아 있으면 AI는 밤이나 주말에도 잘못 안내할 수 있습니다. 웹상의 변경 정보를 최신 상태로 맞추고 주기적으로 점검해 오안내를 줄여 나갑니다."
  },
  {
    "q": "GEO만 따로 진행하면 충분한가요, 기존 검색 관리도 필요한가요?",
    "a": "함께 챙겨야 합니다. AI 답변에서 브랜드를 처음 본 사람은 네이버나 구글에서 이름을 다시 검색해 후기와 평판을 확인하므로, 기본 검색 관리가 뒷받침되어야 실제 방문이나 문의로 자연스럽게 이어집니다."
  }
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

const CTA = {
  title: "우리 브랜드는 지금 AI 답변에 어떻게 나오고 있을까요?",
  body: "광고를 돌리고 있어도 AI 추천 접점이 비어 있거나 오래된 영업시간·가격이 잘못 안내되고 있을 수 있습니다. 현재 ChatGPT·네이버·구글 AI 답변 상태를 먼저 점검해 보세요.",
  href: "/diagnosis",
  label: "무료 진단 신청하기",
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <GuideArticle
        href="/guide/geo-marketing-effect"
        cta={CTA}
        kicker="GEO 기초 · 광고와 비교"
        title={TITLE}
        description={DESC}
        date="2026년 12월 14일"
      >
        <p>
          <strong>{"GEO 마케팅 효과는 광고비로 살 수 없는 AI 답변 문장 속에서 방문할 곳을 고르는 고객에게 우리 브랜드가 추천되는 데 있습니다. 기존 검색·메타 광고를 끄고 대체하는 것이 아니라, 광고가 닿지 못하는 질문 접점과 재검색 동선을 메우는 보완 축으로 함께 써야 합니다."}</strong>
        </p>
        <p>{"마케팅 예산을 따로 편성하는 기업 마케터와 병원 원장님, 매장 대표님이라면 이미 검색광고나 인스타그램·페이스북 기반의 메타 광고를 운영하고 계실 것입니다. 기존 광고를 유지하면서도 최근 'GEO 마케팅'에 예산을 나눠야 할지 고민하는 이유는 고객의 탐색 방식이 달라졌기 때문입니다. 짧은 단어만 검색하던 고객들이 이제는 ChatGPT와 네이버, 구글의 AI에게 구체적인 문장으로 추천을 묻고 있습니다."}</p>
        <p>{"그렇다고 검증된 광고 예산을 무작정 옮길 수는 없습니다. "}<a href="/guide/what-is-geo">{"GEO의 개념과 정보 정리 방식"}</a>{"을 아는 수준을 넘어 실제 투자 가치를 판단하려면, 지금 집행 중인 광고와 GEO 마케팅 효과를 나란히 놓고 무엇이 다른지 비교해 보아야 합니다."}</p>
        <h2>{"검색광고·메타 광고와 GEO 마케팅의 실무 특징 비교"}</h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="bg-slate-50 text-left">
                <th className="px-4 py-3 font-bold text-gray-900">{"비교 항목"}</th>
                <th className="px-4 py-3 font-bold text-gray-900">{"검색광고"}</th>
                <th className="px-4 py-3 font-bold text-gray-900">{"메타 광고"}</th>
                <th className="px-4 py-3 font-bold text-gray-900">{"GEO"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-semibold text-gray-900">{"고객과 만나는 시점"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"검색창에 키워드를 입력할 때"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"피드·릴스를 둘러볼 때"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"조건을 붙여 AI에게 추천을 물을 때"}</td>
              </tr>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-semibold text-gray-900">{"노출 자리의 성격"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"입찰로 확보하는 광고 영역"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"예산·타겟으로 띄우는 피드"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"광고비로 살 수 없는 AI 답변 문장"}</td>
              </tr>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-semibold text-gray-900">{"주된 운영 업무"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"입찰가·키워드·문안 관리"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"이미지와 문구의 반복 제작"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"정보 구조화 및 주기적 답변 측정"}</td>
              </tr>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-semibold text-gray-900">{"밤·주말 대응"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"설정 예산 내 광고 노출"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"설정 타겟에 소재 노출"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"쉬지 않고 답변(웹상 오정보 관리 필수)"}</td>
              </tr>
              <tr className="border-t border-slate-100">
                <td className="px-4 py-2.5 font-semibold text-gray-900">{"노출 후 고객 행동"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"클릭 후 페이지 확인·이탈"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"상세 화면 확인 후 비교"}</td>
                <td className="px-4 py-2.5 text-gray-700">{"이름 확인 뒤 네이버·구글 재검색"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2>{"광고비로 살 수 없는 답변 본문에서 나오는 GEO 마케팅 효과"}</h2>
        <p>{"검색광고는 예산을 투입해 원하는 검색 결과 상단 자리를 확보합니다. 네이버 AI 브리핑 화면에도 검색광고가 함께 붙곤 하지만, 유료 광고 영역을 보는 고객의 시선과 AI가 문장으로 정리해 준 답변 본문을 읽는 태도는 다릅니다."}</p>
        <p>{"AI가 작성한 답변 속 추천 문장은 광고비를 더 낸다고 살 수 있는 자리가 아닙니다. 우리 회사·가게·병원의 정보가 웹상에 명확히 정리되어 있을 때 질문 맥락에 맞춰 인용됩니다. 광고 문구가 아닌 설명 형태로 이름을 접하기 때문에 고객이 훨씬 덜 경계하며 후보군으로 받아들이는 것이 뚜렷한 GEO 마케팅 효과입니다."}</p>
        <h2>{"피드를 스치는 잠재 고객과 갈 곳을 정하는 질문의 차이"}</h2>
        <p>{"메타 광고는 구매 의사가 아직 뚜렷하지 않은 사람에게도 이미지와 문구로 말을 걸어 관심을 끌어냅니다. 도달 범위를 넓히는 데는 유리하지만, 당장 방문할 단계가 아닌 유입도 함께 섞입니다."}</p>
        <p>{"반면 AI에게 'OO동 라식 잘하는 안과 추천해 줘'처럼 지역과 조건까지 짚어 묻는 사람은 이미 방문할 곳을 고르는 단계인 경우가 많습니다. GEO 마케팅은 이처럼 결정을 앞둔 고객의 질문에 우리 브랜드가 알맞은 답으로 제시되도록 정보를 다듬어 두는 일입니다."}</p>
        <h2>{"소재 제작 부담은 줄지만 한 번의 정리로 끝나지 않습니다"}</h2>
        <p>{"인스타그램·페이스북 광고는 효율을 유지하려면 시선을 끄는 이미지와 문구를 계속 새로 만들어야 합니다. 반면 GEO는 고객 질문에 맞는 답이 되도록 정보를 탄탄히 정리해 두는 작업이라, 매번 새 광고 소재를 찍어 내는 부담이 한결 적습니다."}</p>
        <p>{"다만 한 번 세팅해 두고 손을 떼도 되는 일은 아닙니다. AI는 밤이나 주말에도 답하는데, 인터넷에 오래되거나 틀린 영업시간·전화번호·위치·가격 정보가 남아 있으면 그 내용을 그대로 잘못 안내할 수 있습니다. 바뀐 정보를 제때 맞추고 같은 기준으로 답변을 다시 재 보며 관리해야 하므로, "}<a href="/guide/geo-cost">{"GEO 비용과 관리 범위 기준"}</a>{"도 이 운영 주기를 고려해 살펴봐야 합니다."}</p>
        <h2>{"AI 추천을 본 고객은 네이버와 구글에서 다시 검색합니다"}</h2>
        <p>{"AI가 읽기 좋게 정리한 정보는 구글·빙·네이버 같은 검색엔진이 웹페이지를 이해하는 데도 도움을 줍니다. AI 답변 대비가 곧 기존 검색 기반을 다지는 일과 맞닿아 있어 "}<a href="/guide/geo-vs-seo">{"GEO와 SEO의 차이와 연결 구조"}</a>{"를 함께 이해하면 예산 중복을 줄일 수 있습니다."}</p>
        <p>{"고객의 이동 경로를 봐도 두 영역은 하나로 이어집니다. AI 답변에서 이름을 처음 본 사람은 곧장 방문하기보다 네이버나 구글에 그 이름을 다시 검색해 후기와 평판을 확인합니다. 따라서 GEO와 기본 검색 관리를 함께 챙겨야 재검색 단계에서의 이탈을 줄일 수 있습니다."}</p>
        <h2>{"광고를 끄는 대신 역할을 나눌 때 마케팅 빈틈이 메워집니다"}</h2>
        <p>{"GEO를 시작한다고 해서 지금 성과가 나는 광고를 끌 필요는 없습니다. 유료 광고는 즉각적인 노출을 만들고, GEO는 광고비로 들어갈 수 없는 AI 추천 접점과 정보 정확도를 받쳐 주는 상호 보완 관계이기 때문입니다. 또한 AI 답변 환경의 특성상 GEO 마케팅 효과를 특정 숫자로 미리 약속할 수는 없습니다."}</p>
        <p>{"위즈더플래닝은 2016년부터 광고주 7,000여 곳과 일하며 쌓은 경험을 바탕으로 광고와 맞물려 돌아가는 "}<a href="/services/search">{"검색·AI 노출 관리 서비스"}</a>{"를 운영합니다. 감에 기대지 않고 매주 같은 기준으로 AI 답변을 측정해 매월 보고서로 공유하며 브랜드의 정보 자산을 관리합니다."}</p>

        <h2>자주 묻는 질문</h2>
        <div className="mt-6 space-y-4">
          {FAQ.map((f, i) => (
            <div key={f.q} className="rounded-2xl border border-gray-200 bg-[#f9fafb] p-5 md:p-6">
              <p className="flex gap-2 text-lg font-bold leading-snug text-gray-900">
                <span className="shrink-0 text-[#0055FF]">Q{i + 1}.</span>
                <span>{f.q}</span>
              </p>
              <p className="mt-3 text-base leading-[1.85] text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </GuideArticle>
    </>
  )
}
