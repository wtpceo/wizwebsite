import Link from "next/link"
import { ArrowRight } from "lucide-react"
import EnHeader from "@/components/en/EnHeader"
import EnFooter from "@/components/en/EnFooter"
import { EN_INSIGHTS, fmtEnDate } from "@/lib/en/insights"

export { CheckItem, Callout } from "@/components/guide/GuideArticle"

// 영문 인사이트 글 레이아웃. 본문 스타일은 국문 GuideArticle과 같은 규칙을 쓴다.
export default function EnArticle({
  href,
  kicker,
  title,
  description,
  date,
  readingMinutes,
  ctaTitle = "Planning to reach customers in Korea?",
  ctaBody = "Tell us about your brand. We will show you how you currently appear on Naver, Google and AI assistants in Korea, then suggest where to start.",
  ctaLabel = "Talk to us",
  children,
}: {
  href: string
  kicker: string
  title: string
  description: string
  date: string
  readingMinutes?: number
  /** 글 아래 상자. 없으면 공통 문구 */
  ctaTitle?: string
  ctaBody?: string
  ctaLabel?: string
  children: React.ReactNode
}) {
  const related = EN_INSIGHTS.filter((a) => a.href !== href).slice(0, 3)
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <EnHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#0A1A33] py-16 md:py-20">
          <div className="geo-grid-bg absolute inset-0 opacity-60" />
          <div className="container relative mx-auto max-w-3xl px-4 md:px-6">
            <Link href="/en/insights" className="text-xs font-bold tracking-[0.2em] text-[#7FA8FF] hover:underline">
              {kicker.toUpperCase()}
            </Link>
            <h1 className="mt-4 text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.2] tracking-tight text-white">{title}</h1>
            <p className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg">{description}</p>
            <p className="mt-6 text-sm text-slate-500">
              WIZ THE PLANNING · {date}
              {readingMinutes ? ` · ${readingMinutes} min read` : ""}
            </p>
          </div>
        </section>

        <article className="container mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16 [&>h2]:mt-12 [&>h2]:text-2xl [&>h2]:font-extrabold [&>h2]:tracking-tight [&>h2]:text-gray-900 [&>h3]:mt-8 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-gray-900 [&>p]:mt-4 [&>p]:text-base [&>p]:leading-[1.85] [&>p]:text-gray-700 [&>ul]:mt-4 [&>ul]:space-y-2 [&>ul]:pl-1 [&>ol]:mt-4 [&>ol]:list-decimal [&>ol]:space-y-3 [&>ol]:pl-5 [&>blockquote]:mt-5 [&>blockquote]:border-l-4 [&>blockquote]:border-[#0055FF] [&>blockquote]:bg-slate-50 [&>blockquote]:px-5 [&>blockquote]:py-4 [&>blockquote]:text-gray-700 [&_a]:font-semibold [&_a]:text-[#0047D6] [&_a]:underline-offset-4 hover:[&_a]:underline">
          {children}
        </article>

        <section className="container mx-auto max-w-3xl px-4 pb-12 md:px-6">
          <div className="rounded-3xl bg-gradient-to-r from-[#0A1A33] to-[#0D2449] px-8 py-10 text-center">
            <p className="text-xl font-extrabold text-white md:text-2xl">{ctaTitle}</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
              {ctaBody}
            </p>
            <Link href="/en/contact" className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0055FF] px-6 py-3 text-sm font-bold text-white hover:bg-[#2B6FFF]">
              {ctaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {related.length > 0 && (
          <section className="container mx-auto max-w-5xl px-4 pb-20 md:px-6">
            <h2 className="mb-5 text-lg font-extrabold tracking-tight text-gray-900">Keep reading</h2>
            <div className="grid gap-5 sm:grid-cols-3">
              {related.map((a) => (
                <Link key={a.href} href={a.href} className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:border-[#0055FF]/40 hover:shadow-lg">
                  <span className="block aspect-[16/9] overflow-hidden bg-slate-100">
                    <img src={a.cover} alt="" width={1200} height={675} loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    <span className="text-[11px] font-bold tracking-[0.15em] text-[#0055FF]">{a.kicker.toUpperCase()}</span>
                    <span className="mt-1.5 line-clamp-3 text-sm font-bold leading-snug text-gray-900 group-hover:text-[#0047D6]">{a.title}</span>
                    <span className="mt-auto pt-3 text-xs text-gray-400">{fmtEnDate(a.date)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <EnFooter />
    </div>
  )
}
