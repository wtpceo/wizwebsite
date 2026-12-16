import type { Metadata } from "next"
import GuideArticle, { MEDICAL_CTA } from "@/components/guide/GuideArticle"
import { share } from "@/lib/share-meta"
import { FigureQuestions, FigureClinicTimeline, FigureDentalCompare } from "@/components/guide/ClinicCaseFigures"

// 2026-12-16 대표 지시("이거 우리 지이오 사례들 취합한건데 홈피 칼럼에 넣자").
// 원고: 02.비즈니스/27.자사브랜딩/20_글/원고/2026-12-16_병의원GEO사례_칼럼.md ('---' 아래 본문).
// 팀장 세션이 숫자를 측정 원자료(ops_ai_measurements)와 대조해 고친 원고다. 본문 숫자·날짜·문장은 원고 그대로 둔다.
// 광고주 상호·지역 비공개. 사례 1 질문은 '(지역명)'으로 가린 그대로.
// 주 키워드: 병원 GEO 사례 / 연관: 병의원 GEO, AI 병원 추천, ChatGPT 병원, 한의원 GEO, 치과 GEO
// 메타 설명 META_DESC 는 Gemini 작성(원고 사실만 넣음).
// 12/16 대표 지시("상호명 숨기고 상세한 실행 노하우 숨겨서 자료나 도식 첨부해서 올려줘"): 사례 3 제외, 점검 채널·항목·정리 순서 삭제, 도식 3개 추가.
const TITLE = "AI에 동네 병원을 물어봤더니: 병의원 GEO 실제 사례"
const META_DESC =
  "병원명 없이 지역·진료 조건만 AI에 물으면 병원이 나올까? 한의원 1곳과 치과 1곳을 측정한 위즈더플래닝의 기록."
const DATE = "2026-12-16"
const PATH = "/guide/case-clinic-ai-questions"
const URL = `https://wiztheplanning.com${PATH}`
const COVER = "/covers/case-clinic-ai-questions.jpg"

export const metadata: Metadata = share({
  title: TITLE,
  description: META_DESC,
  alternates: { canonical: PATH },
  openGraph: {
    images: [COVER], title: TITLE, description: META_DESC, url: URL, type: "article",
  },
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: META_DESC,
  datePublished: DATE,
  dateModified: DATE,
  inLanguage: "ko",
  image: `https://wiztheplanning.com${COVER}`,
  author: { "@id": "https://wiztheplanning.com/#organization" },
  publisher: { "@id": "https://wiztheplanning.com/#organization" },
  mainEntityOfPage: URL,
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideArticle
        href={PATH}
        cta={MEDICAL_CTA}
        kicker="병의원 사례 · 자체 실측"
        title={TITLE}
        description={META_DESC}
        date="2026년 12월 16일"
      >
        <p>
          “우리 병원 이름을 검색하면 홈페이지는 잘 나오는데, AI에 ‘이 동네에서 진료받을 곳을 알려줘’라고
          물으면 왜 안 나올까요?”
        </p>
        <p>
          병원 이름을 이미 아는 사람이 하는 검색과, 어디로 갈지 아직 정하지 않은 사람이 하는 질문은
          다릅니다. 위즈더플래닝은 두 번째 질문에서 병원이 실제로 언급되는지, AI가 어떤 출처를 함께
          보여주는지 확인합니다. 한의원과 치과의 실제 측정 사례를 통해 어떤 차이가 있었는지 살펴봤습니다.
        </p>
        <FigureQuestions />

        <h2>사례 1. 지역 한의원: ‘입원 가능한 곳’ 질문에서 처음으로 등장했습니다</h2>
        <h3>문제</h3>
        <p>
          병원 이름 없이 지역과 진료 조건만 넣어 물으면, 해당 한의원이 답변에 빠지는 경우가 있었습니다.
          ‘(지역명)에서 입원 가능한 한의원 알려줘’라는 질문에서는 ChatGPT로 다섯 번 확인했는데도 병원명이
          나오지 않았습니다.
        </p>
        <h3>접근</h3>
        <p>
          ‘한의원 추천’처럼 넓은 질문만 보지 않았습니다. 입원 가능 여부와 한방 다이어트처럼 환자가 실제로
          궁금해하는 조건을 질문으로 나누고, 병원명을 넣지 않은 상태에서 반복 측정했습니다. 병원 이름이
          답변에 나왔는지와 관련 출처가 인용됐는지도 따로 집계했습니다.
        </p>
        <h3>결과</h3>
        <p>
          입원 가능 여부를 묻는 같은 질문에서 11월 13일 처음 병원명이 확인됐습니다. 12월 11일까지 최근
          5일간의 ChatGPT 테스트에서는 <strong>100회 중 96회</strong> 병원명이 등장했고, 64회에서 관련
          출처가 인용됐습니다. 이 기간에 입원 가능 여부를 묻는 이 질문과 한방 다이어트를 묻는 질문은 각각
          5회 중 5회 병원명이 나왔습니다.
        </p>
        <FigureClinicTimeline />

        <h2>사례 2. 지역 치과: AI는 답하고 있었지만, 병원은 절반만 등장했습니다</h2>
        <h3>문제</h3>
        <p>
          첫 측정에서 AI는 질문에 모두 답했지만, 해당 치과가 답변에 등장한 비율은 50%였습니다. AI가 답변을
          잘 생성한다고 해서 특정 병원이 함께 소개되는 건 아니었습니다.
        </p>
        <h3>접근</h3>
        <p>
          임플란트, 주말 진료, 신경치료, 치아교정처럼 환자가 치과를 고를 때 묻는 질문을 나눠 확인했습니다.
          답변이 생성됐는지, 병원이 언급됐는지, 관련 출처가 붙었는지를 각각 기록하고 실제 답변 화면까지
          확인했습니다.
        </p>
        <h3>결과</h3>
        <p>
          11월 3일 첫 측정과 12월 10일 측정을 비교했을 때 답변률은 100%로 같았습니다. 병원 노출률은{" "}
          <strong>50%에서 75%</strong>로, 인용률은 5%에서 15%로 변했습니다. AI가 더 자주 답한 게 아니라,
          답변 안에서 해당 치과를 더 자주 확인한 사례입니다.
        </p>
        <FigureDentalCompare />

        <h2>위즈더플래닝은 어디부터 손보나요?</h2>
        <p>
          먼저 병원 이름을 빼고 질문합니다. ‘주말에도 진료하는 치과’, ‘입원 가능한 한의원’처럼 환자가
          병원을 고를 때 쓰는 조건을 기준으로,{" "}
          <a href="/guide/check-hospital-ai-visibility">어느 질문에서 병원이 빠지는지 확인합니다</a>. 그다음{" "}
          <a href="/guide/medical-geo">해당 질문에 필요한 정보를 확인할 수 있는지 점검하고</a>, 정리한 뒤 다시
          측정합니다.
        </p>
        <p>
          위 사례는 초기 작업을 진행한 상태에서 시작한 첫 측정과 이후의 관측 결과입니다. 특정 작업 하나의
          효과나 모든 질문에서의 노출을 보장하지 않으며, 실제 문의·예약 증가와도 별개입니다. 그래도
          출발점은 분명합니다. 환자가 병원 이름을 모르고 물었을 때, 우리 병원이 어떤 질문에서는 보이고 어떤
          질문에서는 빠지는지부터 확인하는 것입니다.
        </p>
        <p>
          우리 병원이 어떤 질문에서 후보로 등장하는지 궁금하다면, 위즈더플래닝에{" "}
          <a href="/medical-diagnosis">GEO 진단을 문의해 주세요</a>.
        </p>
      </GuideArticle>
    </>
  )
}
