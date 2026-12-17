import type { Metadata } from "next"
import GuideArticle, { CheckItem, Callout } from "@/components/guide/GuideArticle"
import { share } from "@/lib/share-meta"
import GuideFaq, { faqPageJsonLd, type GuideFaqItem } from "@/components/guide/GuideFaq"

const TITLE = "네이버 플레이스 검색 노출 자가점검 체크리스트 10가지"
const DESC =
  "네이버 플레이스는 지역 검색과 AI 답변의 근거가 되는 가장 중요한 채널입니다. 사장님이 오늘 바로 점검할 수 있는 플레이스 관리 체크리스트 10가지를 정리했습니다."
// 12-03 기존 글 고치기(작가 원고, Gemini): 검색 결과용 설명. '상위노출'은 대표 결정(11/25·12/3)으로 빼고 '검색 노출'로 쓴다. 화면의 소개 문장 DESC 는 그대로 둔다
const META_DESC = "플레이스에서 잘 보이고 싶다면 대행사 연락 전에 내 매장의 기본 정보, 콘텐츠, 리뷰 상태부터 점검하세요. 지역 검색은 물론 AI 검색의 기반이 되는 플레이스 필수 체크리스트 10가지를 정리했습니다."
const DATE = "2026-07-08"

export const metadata: Metadata = share({
  title: TITLE,
  description: META_DESC,
  alternates: { canonical: "/guide/naver-place-checklist" },
  openGraph: {
    images: ["/covers/naver-place-checklist.jpg"], title: TITLE, description: META_DESC, url: "https://wiztheplanning.com/guide/naver-place-checklist", type: "article" },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: DATE,
  dateModified: "2026-12-03",
  inLanguage: "ko",
  author: { "@id": "https://wiztheplanning.com/#organization" },
  publisher: { "@id": "https://wiztheplanning.com/#organization" },
  mainEntityOfPage: "https://wiztheplanning.com/guide/naver-place-checklist",
}

// 12-03 기존 글 고치기(작가 원고, Gemini·팀장 사실 점검): 화면 FAQ와 FAQPage 구조화 데이터를 같은 배열로
const FAQ: GuideFaqItem[] = [
  { q: "네이버 플레이스 노출 관리는 무엇부터 시작해야 하나요?", a: "영업시간, 전화번호, 주소 같은 기본 정보가 다른 채널과 일치하는지 확인하고 대표 키워드에 지역과 업종을 담는 것부터 시작하세요. 그다음 최근 3개월 이내의 사진과 월 2회 이상의 소식, 투명한 가격표를 채우고 예약이나 톡톡을 연결해 매장의 기본기를 다져야 합니다." },
  { q: "플레이스 리뷰는 무조건 많아야 검색 노출에 유리한가요?", a: "전체 리뷰 수보다 이번 달에도 방문자 리뷰가 꾸준히 쌓이는 최신성이 더 중요합니다. 또한 고객이 남긴 리뷰에 정성껏 답글을 달아야 하며, 특히 낮은 평점의 리뷰일수록 세심하게 답변해 매장의 신뢰를 보여주어야 합니다." },
  { q: "네이버 플레이스 순위 체크와 내 매장 검색 진단은 어떻게 하나요?", a: "내가 설정한 지역 및 업종 대표 키워드를 검색해 노출 상태를 확인하는 것과 함께, 이제는 AI 검색에서도 우리 가게가 제대로 나오는지 살펴야 합니다. 플레이스를 고쳐도 다른 곳에 남은 옛 정보를 AI가 안내할 수 있으므로, 위즈더플래닝의 무료 AI 검색 진단을 통해 네이버 AI·ChatGPT·제미나이의 매장 노출 여부와 정보 오류, 경쟁 가게와의 차이를 리포트로 확인해 보세요." },
  { q: "플레이스 관리 대행을 맡기면 순위가 올라가나요?", a: "플레이스 순위는 네이버가 정하므로 위즈더플래닝은 순위를 약속하지 않습니다. 무리한 대행에 의존하기보다 정확한 매장 정보와 가격 공개, 예약 연결 등 고객과 AI가 신뢰할 수 있는 기반 10가지를 직접 채우는 것이 먼저입니다." },
]

const faqJsonLd = faqPageJsonLd(FAQ)

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideArticle href="/guide/naver-place-checklist" kicker="NAVER PLACE" title={TITLE} description={DESC} date="2026년 7월 8일">
        <p>
          <strong>{"네이버 플레이스에서 잘 보이고 싶다면 광고를 알아보기 전에 내 매장의 기본 정보, 최신 콘텐츠, 리뷰 상태 10가지부터 직접 점검해야 합니다."}</strong>
          {" 고객은 지인에게 매장을 소개받아도 결국 네이버에 검색해 먼저 나오는 플레이스로 첫인상을 결정하기 때문입니다. 게다가 네이버 AI와 ChatGPT 같은 생성형 AI도 플레이스의 위치, 영업시간, 리뷰를 답변의 근거로 쓰므로, 플레이스 관리는 지역 검색과 AI 검색 모두의 기본이 됩니다."}
        </p>

        <h2>기본 정보 (1~4)</h2>
        <ol>
          <CheckItem>
            <strong>영업시간·휴무일이 실제와 일치하는가</strong>: 휴게시간, 라스트오더, 임시휴무까지.
            "영업 중"으로 떠 있는데 문이 닫혀 있으면 리뷰 테러로 돌아옵니다.
          </CheckItem>
          <CheckItem>
            <strong>전화번호가 최신인가</strong>: 스마트콜(0507) 번호와 실제 번호가 채널마다 다르지
            않은지 확인하세요. AI가 옛 번호를 안내하는 사례가 실제로 많습니다.
          </CheckItem>
          <CheckItem>
            <strong>주소·찾아오는 길이 정확한가</strong>: 건물명, 층, 출입구 안내까지. 지번/도로명
            주소가 다른 채널과 일치해야 합니다.
          </CheckItem>
          <CheckItem>
            <strong>대표 키워드가 업종과 지역을 담고 있는가</strong>: "○○동 파스타", "○○역 필라테스"처럼
            고객이 검색하는 형태로 설정돼 있는지 확인하세요.
          </CheckItem>
        </ol>

        <h2>콘텐츠 (5~7)</h2>
        <ol start={5}>
          <CheckItem>
            <strong>사진이 최근 3개월 안에 올라갔는가</strong>: 메뉴·내부·외관 사진을 계절감 있게
            갱신하세요. 오래된 사진만 있으면 "지금도 이런가?" 하는 의심이 생깁니다.
          </CheckItem>
          <CheckItem>
            <strong>소식(새소식)을 주기적으로 발행하는가</strong>: 이벤트, 신메뉴, 휴무 안내를 월 2회
            이상. 소식이 살아 있는 플레이스는 '운영 중인 살아있는 매장'으로 평가됩니다.
          </CheckItem>
          <CheckItem>
            <strong>가격 정보가 공개돼 있는가</strong>: 메뉴판·가격표를 등록하세요. "가격 얼마예요?"
            질문에 AI가 답할 수 있는 근거가 됩니다.
          </CheckItem>
        </ol>

        <h2>신뢰 요소 (8~10)</h2>
        <ol start={8}>
          <CheckItem>
            <strong>방문자 리뷰가 이번 달에도 쌓이고 있는가</strong>: 리뷰 수보다 최신성이 중요합니다.
            방문 고객에게 자연스럽게 리뷰를 요청하는 루틴을 만드세요.
          </CheckItem>
          <CheckItem>
            <strong>리뷰에 답변을 남기고 있는가</strong>: 특히 낮은 평점 리뷰일수록 정중한 답변이
            다음 손님에게 신뢰를 줍니다.
          </CheckItem>
          <CheckItem>
            <strong>예약·주문 기능을 연결했는가</strong>: 네이버 예약·톡톡을 열어두면 노출 지면이
            넓어지고, "예약 되나요?" 질문에 대한 답도 생깁니다.
          </CheckItem>
        </ol>

        <Callout>
          <strong>우리 가게 정보, AI는 맞게 말하고 있을까요</strong>
          <br />
          플레이스를 고쳐도 다른 곳에 남은 옛 정보를 AI가 그대로 안내하기도 합니다.{" "}
          <a href="/diagnosis">무료 AI 검색 진단</a>을 신청하시면 네이버 AI·ChatGPT·제미나이에 손님이 쓸 법한 질문을
          물어, 우리 가게가 나오는지와 틀린 정보는 없는지, 추천받는 경쟁 가게와 무엇이 다른지 리포트로 보내
          드리겠습니다. 마케팅을 맡길지는 그 결과를 보고 정하셔도 됩니다.
        </Callout>

        <h2>플레이스 관리가 GEO의 시작인 이유</h2>
        <p>
          생성형 AI는 지역 매장 질문에 답할 때 플레이스류 데이터(위치, 영업시간, 리뷰, 평점)를 가장
          신뢰하는 근거로 사용합니다. 즉 위 체크리스트는 네이버 지역 검색 순위만이 아니라{" "}
          <strong>AI 답변에 인용될 확률</strong>을 함께 끌어올리는 작업입니다. 플레이스를 정리한 다음
          단계는 브랜드 블로그와 웹사이트 콘텐츠 구조화입니다.
        </p>
        <p>
          플레이스 다음 단계인 홈페이지·콘텐츠 구조화까지 포함한 전체 그림은{" "}
          <a href="/guide/geo">GEO란? 뜻부터 최적화 방법까지 총정리</a>에서 확인하실 수 있습니다.
        </p>
        <p>
          플레이스 정비가 왜 AI 노출로 이어지는지는{" "}
          <a href="/guide/what-is-geo">AI 검색 최적화 기본</a>에 정리해 두었습니다.
        </p>
        <GuideFaq items={FAQ} />
      </GuideArticle>
    </>
  )
}
