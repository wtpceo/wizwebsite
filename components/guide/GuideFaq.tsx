// 가이드 글 끝 '자주 묻는 질문'. FAQPage 구조화 데이터와 같은 배열을 화면에도 그대로 보여 준다
// (구조화 데이터에만 있고 화면에 없는 FAQ는 검색엔진 지침에 어긋난다. 12-03 기존 글 고치기에서 추가)
export type GuideFaqItem = {
  q: string
  a: string
  /** 답 안의 문구 하나를 화면에서만 링크로 바꾼다. 구조화 데이터는 글자 그대로 */
  link?: { href: string; text: string }
}

export function faqPageJsonLd(items: GuideFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

function Answer({ a, link }: GuideFaqItem) {
  if (!link) return <>{a}</>
  const i = a.indexOf(link.text)
  if (i < 0) return <>{a}</>
  return (
    <>
      {a.slice(0, i)}
      <a href={link.href}>{link.text}</a>
      {a.slice(i + link.text.length)}
    </>
  )
}

export default function GuideFaq({ items }: { items: GuideFaqItem[] }) {
  return (
    <>
      <h2>자주 묻는 질문</h2>
      <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {items.map((f) => (
          <div key={f.q} className="px-5 py-5">
            <dt className="font-bold text-gray-900">{f.q}</dt>
            <dd className="mt-2 text-gray-700">
              <Answer {...f} />
            </dd>
          </div>
        ))}
      </dl>
    </>
  )
}
