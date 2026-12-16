// /guide/case-clinic-ai-questions 도식 3개 (2026-12-16 대표 지시: "자료나 도식 첨부해서 올려줘").
// 숫자는 원고 머리 '첨부 도식 3개'(팀장이 ops_ai_measurements 에서 조회)에 적힌 것만 쓴다.
// 제목·설명 글은 Gemini 작성. 상호·지역은 넣지 않는다. 강조색 #0055FF 는 도식마다 한 곳만.

const INK = "#14161A"
const ACCENT = "#0055FF"

function Figure({ no, title, caption, children }: { no: number; title: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="mt-10 border-t border-[#14161A] pt-5">
      <p className="text-sm font-semibold tabular-nums text-[#6B7079]">도식 {no}</p>
      <p className="mt-1 text-lg font-bold leading-snug text-[#14161A]">{title}</p>
      <div className="mt-6">{children}</div>
      <figcaption className="mt-5 border-t border-[#D9DCE1] pt-3 text-sm leading-relaxed text-[#6B7079]">{caption}</figcaption>
    </figure>
  )
}

export function FigureQuestions() {
  return (
    <Figure
      no={1}
      title="병원을 정하지 않은 AI 질문과 3가지 측정법"
      caption="병원 이름을 이미 아는 사람의 검색과 어디로 갈지 정하지 않은 사람이 AI에 하는 질문은 다릅니다. 후자의 질문에 나온 AI 답변마다 생성·병원명 등장·출처 첨부 여부를 확인해 현재 상태를 측정합니다."
    >
      <div className="grid gap-6 sm:grid-cols-[2fr_3fr]">
        <div className="border-t border-[#D9DCE1] pt-3">
          <p className="text-sm font-semibold text-[#6B7079]">병원명을 아는 검색</p>
          <p className="mt-2 text-base text-[#2B2F36]">갈 곳을 정한 뒤 병원 이름을 직접 입력</p>
        </div>
        <div className="border-t-2 pt-3" style={{ borderColor: ACCENT }}>
          <p className="text-sm font-semibold" style={{ color: ACCENT }}>병원을 정하지 않은 질문</p>
          <p className="mt-2 text-base font-semibold text-[#14161A]">어디로 갈지 정하지 않고 AI에 묻는 질문</p>
          <p className="mt-3 text-sm text-[#6B7079]">예: ‘(지역명)에서 입원 가능한 한의원 알려줘’</p>
        </div>
      </div>
      <p className="mt-8 text-sm font-semibold text-[#6B7079]">답변마다 확인하는 3가지</p>
      <ol className="mt-3 flex flex-col gap-2 text-base text-[#14161A] sm:flex-row sm:items-center sm:gap-3">
        <li><span className="mr-2 tabular-nums text-[#6B7079]">1</span>답변이 생성됐는가</li>
        <li aria-hidden className="hidden text-[#6B7079] sm:block">→</li>
        <li><span className="mr-2 tabular-nums text-[#6B7079]">2</span>병원명이 나왔는가</li>
        <li aria-hidden className="hidden text-[#6B7079] sm:block">→</li>
        <li><span className="mr-2 tabular-nums text-[#6B7079]">3</span>관련 출처가 붙었는가</li>
      </ol>
    </Figure>
  )
}

// 같은 질문을 ChatGPT에 물은 22번 (날짜순). false = 병원명 없음
const SAME_QUESTION: [string, boolean][] = [
  ["11/4", false], ["11/5", false], ["11/6", false], ["11/9", false], ["11/12", false],
  ["11/13", true], ["11/17", true], ["11/18", true], ["11/20", true], ["11/23", true], ["11/24", true],
  ["11/25", true], ["11/26", true], ["11/30", true], ["12/1", true], ["12/3", true], ["12/4", true],
  ["12/7", true], ["12/8", true], ["12/9", true], ["12/10", true], ["12/11", true],
]

// 병원명을 뺀 질문 20개, 주별 ChatGPT 병원명 등장 [주, 전체, 등장]
const WEEKLY: [string, number, number][] = [
  ["11/2 주", 80, 26], ["11/9 주", 60, 49], ["11/16 주", 80, 72],
  ["11/23 주", 100, 94], ["11/30 주", 100, 95], ["12/7 주", 100, 96],
]

export function FigureClinicTimeline() {
  return (
    <Figure
      no={2}
      title="지역 한의원, ChatGPT 병원명 등장 기록"
      caption="입원 가능한 한의원을 묻는 같은 질문 22회 중 11/4~11/12 다섯 번은 병원명이 없었고, 11/13부터 12/11까지는 17번 연속 나왔습니다. 병원명을 뺀 질문 20개의 주별 측정에서도 병원명 등장이 11/2 주 80회 중 26회에서 12/7 주 100회 중 96회로 올랐습니다."
    >
      <p className="text-sm font-semibold text-[#6B7079]">같은 질문 22번의 기록 (11/4~12/11)</p>
      <p className="mt-1 text-sm text-[#6B7079]">‘(지역명)에서 입원 가능한 한의원 알려줘’</p>
      <ol className="mt-4 grid grid-cols-11 gap-y-4" aria-label="날짜별 병원명 등장 여부">
        {SAME_QUESTION.map(([d, hit]) => (
          <li key={d} className="flex flex-col items-center gap-1.5" title={`${d} ${hit ? "나옴" : "없음"}`}>
            <span
              className="block h-3.5 w-3.5 rounded-full"
              style={hit ? { background: ACCENT } : { border: "1.5px solid #9AA0AA" }}
            />
            <span className="text-[10px] tabular-nums leading-none text-[#6B7079] sm:text-[11px]">{d}</span>
            <span className="sr-only">{hit ? "나옴" : "없음"}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#2B2F36]">
        <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-[#9AA0AA] align-middle" />없음 5번</span>
        <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: ACCENT }} />그 뒤 17번 연속 나옴</span>
      </p>

      <p className="mt-9 text-sm font-semibold text-[#6B7079]">병원명 뺀 질문 20개의 주별 등장 횟수</p>
      <div className="mt-3 space-y-3">
        {WEEKLY.map(([w, n, m]) => (
          <div key={w} className="grid grid-cols-[3.75rem_1fr_6.5rem] items-center gap-2.5 sm:grid-cols-[5rem_1fr_8rem] sm:gap-3">
            <span className="text-[13px] tabular-nums text-[#2B2F36] sm:text-sm">{w}</span>
            <span className="relative block h-3 bg-[#EEF0F3]">
              <span className="absolute inset-y-0 left-0" style={{ width: `${(m / n) * 100}%`, background: INK }} />
            </span>
            <span className="whitespace-nowrap text-right text-[13px] tabular-nums text-[#14161A] sm:text-sm">
              {n}회 중 {m}회
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-[#6B7079]">주마다 측정한 날 수(4일·3일·4일·5일·5일·5일)가 달라 주별 전체 횟수가 다릅니다.</p>
    </Figure>
  )
}

// 질문 20개 기준, ChatGPT·제미나이 중 한 곳이라도 나온 질문 수 [지표, 11/3, 12/10]
const DENTAL: [string, number, number][] = [
  ["답변률", 20, 20],
  ["노출률", 10, 15],
  ["인용률", 1, 3],
]

export function FigureDentalCompare() {
  const pct = (v: number) => `${(v / 20) * 100}%`
  return (
    <Figure
      no={3}
      title="지역 치과, 질문 20개의 AI 노출·인용 기록"
      caption="11/3과 12/10에 질문 20개 중 ChatGPT·제미나이 가운데 한 곳이라도 나온 질문 수를 확인한 결과입니다. 답변률은 20/20에서 20/20으로 같았고, 노출률은 10/20에서 15/20으로, 인용률은 1/20에서 3/20으로 올랐습니다."
    >
      <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#2B2F36]">
        <span><span className="mr-1.5 inline-block h-2.5 w-4 bg-[#B8BDC6] align-middle" />11/3</span>
        <span><span className="mr-1.5 inline-block h-2.5 w-4 align-middle" style={{ background: INK }} />12/10</span>
      </p>
      <div className="mt-4">
        {DENTAL.map(([k, a, b]) => (
          <div key={k} className="grid grid-cols-1 gap-2 border-t border-[#D9DCE1] py-4 sm:grid-cols-[5rem_1fr] sm:gap-4">
            <span className="text-base font-semibold text-[#14161A]">{k}</span>
            <div className="space-y-2">
              {([["11/3", a, "#B8BDC6"], ["12/10", b, INK]] as const).map(([d, v, c]) => (
                <div key={d} className="grid grid-cols-[1fr_9.5rem] items-center gap-3">
                  <span className="relative block h-3 bg-[#EEF0F3]">
                    <span className="absolute inset-y-0 left-0" style={{ width: pct(v), background: c }} />
                  </span>
                  <span className="whitespace-nowrap text-sm tabular-nums text-[#2B2F36]">
                    {d} · {v}/20 ({pct(v)})
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Figure>
  )
}
