import type { Metadata } from "next"
import EnArticle from "@/components/en/EnArticle"
import { hreflangFor } from "@/lib/i18n/config"
import { share } from "@/lib/share-meta"

// 작가 세션 원고(2026-12-02, 27.자사브랜딩/20_글/원고/2026-12-02_EN4_naver-place.md). 12/2 오가닉 리드 전략 영문 주 1편
// 문장은 Gemini가 썼고(작가 세션, 총괄 사실 점검 끝) 글자 그대로 옮겼다. 표지는 EN1~3과 같은 틀
const TITLE = "Naver Place: Registration & Management Guide"
const DESC =
  "See what you need to register on Naver Place via Naver Smart Place, plus a 10-point checklist for hours, pricing, reviews, and reservations."
const DATE = "2026-12-02"
const PATH = "/en/insights/naver-place"
const URL = `https://wiztheplanning.com${PATH}`
const COVER = "/covers/en-naver-place.jpg"

export const metadata: Metadata = share({
  title: { absolute: `${TITLE} | WIZ THE PLANNING` },
  description: DESC,
  alternates: {
    canonical: PATH,
    languages: hreflangFor(PATH),
  },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    images: [COVER],
    type: "article",
    locale: "en_US",
  },
}, "en")

const FAQ = [
  { q: "How do I add my business to Naver Map?", a: "You add a location to Naver Map by registering through Naver Smart Place. You will need a Naver account, a Korean business registration certificate, and a Korean mobile number for SMS verification (or a local landline whose area code matches your business address). If your venue already appears on the map, request an ownership transfer instead of creating a duplicate listing." },
  { q: "Is Naver Smart Place free to use?", a: "Yes. Any Naver member with a valid Korean business registration certificate can submit a listing and manage basic and additional business information on Naver Smart Place for free." },
  { q: "Can a foreign company register on Naver Place without a Korean business registration certificate?", a: "No. Naver requires a Korean business registration certificate for every new business registration on Naver Smart Place, and certain regulated categories require additional local documentation." },
  { q: "How long does Naver Place verification take?", a: "After you submit your application, Naver's review takes between two hours and five business days. Naver emails the result to the address registered on your Naver account, and you cannot edit your basic business information while the review is pending." },
  { q: "Why do prices, Naver reviews, and Naver Place reservation links matter after setup?", a: "Fresh monthly visitor reviews and thoughtful replies build trust with Korean visitors checking your profile today, while published price lists and connected reservation tools give AI search features concrete facts to answer questions about pricing and booking availability." },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  datePublished: DATE,
  dateModified: DATE,
  inLanguage: "en",
  image: `https://wiztheplanning.com${COVER}`,
  author: { "@type": "Organization", name: "WIZ THE PLANNING", url: "https://wiztheplanning.com/en" },
  publisher: { "@type": "Organization", name: "WIZ THE PLANNING", url: "https://wiztheplanning.com/en" },
  mainEntityOfPage: URL,
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "en",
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
      <EnArticle
        href={PATH}
        kicker="KOREA MARKET GUIDE"
        title={TITLE}
        description={DESC}
        date="December 2, 2026"
        readingMinutes={7}
        ctaTitle="Opening or operating a physical location in Korea?"
        ctaBody="Tell us your domain and category. We review your first-page visibility on Naver and reply in English."
        ctaLabel="Contact us"
      >
        <p>{"Listing a store, office, showroom, or hotel on Naver Place is free through Naver Smart Place, provided you have a Naver account, a Korean business registration certificate, and a verifiable Korean phone number. Once Naver approves your listing, ongoing management matters more than initial registration: keeping hours, phone numbers, and addresses identical across channels, updating photos and prices, earning and replying to monthly visitor reviews, and connecting reservations."}</p>
        <h2>{"What you need before registering on Naver Smart Place and Naver Map"}</h2>
        <p>{"The business profile that appears across Naver Search and Naver Map is commonly called Naver Place, and business owners manage it through a free console called Naver Smart Place."}</p>
        <p>{"Any Naver member can apply to register a listing at no cost. For overseas brands and international agencies, however, three practical prerequisites determine whether you can submit an application:"}</p>
        <ul className="list-disc pl-6">
          <li><strong>{"A Korean business registration certificate:"}</strong>{" Submitting a Korean business registration certificate is mandatory for every new listing. Depending on your business category, Naver may also ask for supplemental permits or documents."}</li>
          <li><strong>{"A Naver member account:"}</strong>{" You need an active Naver account to access Naver Smart Place, and Naver sends approval or rejection notices to the email address tied to that member profile."}</li>
          <li><strong>{"A verifiable Korean phone number:"}</strong>{" If you enter a mobile number, it must pass code verification. If you enter a landline number, code verification is skipped, but the regional area code must match your registered business address."}</li>
        </ul>
        <h2>{"How the 6-step Naver Place registration process works"}</h2>
        <p>{"According to "}<a href="https://help.naver.com/service/30026/bookmark/20366" target="_blank" rel="noopener noreferrer">{"Naver's official Smart Place registration guide (in Korean)"}</a>{", setting up a new location follows six steps in order:"}</p>
        <ol>
          <li><strong>{"Category search:"}</strong>{" Search and select the category that matches your physical location."}</li>
          <li><strong>{"Business verification:"}</strong>{" Upload an image of your Korean business registration certificate, or verify directly with your business registration number (number-based verification requires a Naver Certificate)."}</li>
          <li><strong>{"Duplicate check:"}</strong>{" Once your business information is verified, Naver Smart Place automatically checks whether the business is already listed. If the same business is already listed, do not submit a new registration; request an ownership transfer to claim management rights over the existing profile instead."}</li>
          <li><strong>{"Basic information entry:"}</strong>{" Enter your required core details: business name, category, phone number, street address, and exact map pin placement. Optional fields at this stage include photos, a detailed description, walking or transit directions, and up to five representative keywords."}</li>
          <li><strong>{"Naver review:"}</strong>{" Naver reviews the submission within two hours to five business days, and sends the result to your Naver account email. While the review is in progress, you cannot edit your basic information."}</li>
          <li><strong>{"Additional information entry:"}</strong>{" Add operational details such as services offered, website URL, parking availability, pricing, holidays, and operating hours. You can add or update these fields at any time. Note that restaurants, hair salons, and accommodations are required to list at least one menu item, treatment, or room option."}</li>
        </ol>
        <h2>{"A 10-point checklist after your listing goes live"}</h2>
        <p>{"Getting approved puts a pin on Naver Map, and the points below cover what to check after registration. Use this 10-point checklist to audit a live listing."}</p>
        <h3>{"1. Basic business facts"}</h3>
        <ol>
          <li><strong>{"Operating hours and holidays:"}</strong>{" Confirm that regular hours, break times, last-order cutoffs, and temporary holiday closures match reality on the ground."}</li>
          <li><strong>{"Phone number consistency:"}</strong>{" Check that your phone number is up to date, and verify that Naver's "}<code>{"0507"}</code>{" Smart Call number and your actual phone number do not differ across your website and other channels."}</li>
          <li><strong>{"Address and arrival directions:"}</strong>{" Match your street address across every channel, and include practical arrival details such as building name, floor number, and entrance instructions."}</li>
          <li><strong>{"Representative keywords:"}</strong>{" Use your five keyword slots to pair your local area with your category (for example, \"[Station Name] showroom\" or \"[District] pilates\" in Korean)."}</li>
        </ol>
        <h3>{"2. Fresh content and transparent pricing"}</h3>
        <ol>
          <li><strong>{"Recent photography:"}</strong>{" Make sure new venue, product, or interior photos have been uploaded within the past three months."}</li>
          <li><strong>{"Regular news updates:"}</strong>{" Post store notices, seasonal schedules, or event updates on a steady cadence; we recommend at least twice a month."}</li>
          <li><strong>{"Public pricing:"}</strong>{" Publish clear price lists or menu boards directly on your profile rather than hiding rates behind inquiries."}</li>
        </ol>
        <h3>{"3. Naver reviews and Naver Place reservation tools"}</h3>
        <ol>
          <li><strong>{"Monthly visitor reviews:"}</strong>{" Check whether new "}<a href="/en/insights/naver-reviews">{"Naver reviews"}</a>{" (also seen by users as Naver Map reviews) are being posted this month. Ongoing recency matters more than a large archive of old reviews."}</li>
          <li><strong>{"Owner replies to reviews:"}</strong>{" Reply consistently to visitor feedback, paying close attention to lower-rated reviews where prospective visitors read how management responds."}</li>
          <li><strong>{"Naver Place reservation and messaging:"}</strong>{" Connect Naver Booking (often searched as Naver Place reservation) and Naver TalkTalk chat if your venue takes appointments, room bookings, showroom visits, or table reservations."}</li>
        </ol>
        <h2>{"Why consistent business facts matter for Naver SEO and AI answers"}</h2>
        <p>{"Maintaining your listing does more than help map users find the front door. Clear pricing tables and an active Naver Place reservation setup give AI systems direct factual grounds to answer practical buyer prompts such as \"How much does it cost?\" and \"Can I book a visit?\""}</p>
        <p>{"Inside Korea, Naver AI Briefing summarizes answers from Naver's own index. At the same time, you cannot rely on Naver profiles alone to feed global AI platforms; as explained in our breakdown of "}<a href="/en/insights/naver-blocks-ai-crawlers">{"why Naver blocks external AI crawlers"}</a>{", external AI models cannot freely crawl everything inside Naver's ecosystem, which means your own website and your Naver presence must both carry accurate Korean information. Even after you update hours or phone numbers on Naver Smart Place, AI assistants may still repeat outdated facts left behind on your corporate site or third-party directories. Aligning consistent business facts across every channel is a core part of our "}<a href="/en/korea-market-entry">{"Korea market entry marketing guide"}</a>{" and our broader "}<a href="/en/insights/naver-seo-guide">{"Naver SEO guide for overseas brands"}</a>{"."}</p>
        <p>{"In one public case from our work, a physical store with six years of history saw its brand blog reach the #1 organic position on Naver for its \"[district + category]\" search term, and its blog began appearing as the second cited source in Naver AI Briefing. That outcome did not happen just by rewriting blog posts; it was supported by six years of real operating history, well-maintained Naver Place data, and steady visitor reviews."}</p>
        <h2>{"How WIZ THE PLANNING manages Naver Place alongside search and AI visibility"}</h2>
        <p>{"For overseas brands that operate a physical store, showroom, hotel, or office in Korea, WIZ THE PLANNING manages Naver Place alongside Naver Blog and website content rather than treating map listings as a one-off clerical task."}</p>
        <p>{"We fix site structure, Korean content, and Naver Place profiles in the order dictated by data. You can read the exact methodology behind "}<a href="/en/how-we-measure">{"how we measure search and AI visibility"}</a>{": we run weekly measurement under the same fixed criteria to see what changes and what still blocks discovery. By default, our weekly measurement tracks how ChatGPT, Gemini, and Perplexity answer Korean-language buyer prompts, and we measure Naver AI Briefing as well when it is included in your scope."}</p>
        <p>{"Founded in Seoul in 2016, WIZ THE PLANNING has worked with more than 7,000 Korean advertisers. Our Seoul team handles the Korean-language work, while a dedicated 1:1 Account Executive works with your international team in English via email and phone. We never guarantee search rankings or AI placements, and we never disclose client names without explicit permission."}</p>

        <h2>Frequently asked questions</h2>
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
      </EnArticle>
    </>
  )
}
