import type { Metadata } from "next"
import EnArticle from "@/components/en/EnArticle"
import { hreflangFor } from "@/lib/i18n/config"
import { share } from "@/lib/share-meta"

// 작가 세션 원고(2026-12-03, 27.자사브랜딩/20_글/원고/2026-12-03_EN5_naver-reviews.md). 팀장 사실 점검(12/3) 끝. 문장은 Gemini가 썼고 글자 그대로 옮겼다
// 표지는 EN1~4와 같은 틀
const TITLE = "Naver Reviews: Rules and Limits for Brands"
const DESC =
  "Manage Naver reviews safely in Korea. Learn how Naver Map reviews work, what businesses can and cannot change, and which actions hide all reviews."
const DATE = "2026-12-03"
const PATH = "/en/insights/naver-reviews"
const URL = `https://wiztheplanning.com${PATH}`
const COVER = "/covers/en-naver-reviews.jpg"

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
  { q: "Can I read Naver Map reviews in English?", a: "Yes. Since October 2024, Naver Map automatically translates Korean visitor text reviews into English, Chinese, and Japanese using Papago, following your smartphone or app language settings." },
  { q: "Can a business delete bad Naver reviews?", a: "No. You cannot delete or hide genuine customer complaints. You can only request verification if another store's receipt was attached by mistake, or file a takedown request with the Naver Rights Protection Center if a post involves defamation, privacy breaches, or copyright infringement." },
  { q: "Can I turn off the star rating on Naver Place?", a: "Starting July 9, 2026, your venue's average star rating displays on your profile only when at least 10 people have left star ratings and the display setting is turned on. You can toggle this average star rating display on or off in SmartPlace, but individual review stars, text, keywords, and photos remain visible either way." },
  { q: "What happens if an agency posts fake Naver reviews for my store?", a: "Paying people who did not visit your store or using fake receipts violates Naver policy. Even a single confirmed case causes Naver to hide your venue's entire review section without prior notice. Your AI Briefing menu is also removed, so you can no longer turn it on or off." },
  { q: "Who can reply to customer reviews on Naver Place?", a: "An account with SmartPlace Owner permission can write, edit, or delete one reply per review. Multi-location Brand Channel administrator accounts do not have a review reply feature, so replies must be handled at the individual store owner level." },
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
        date="December 3, 2026"
        readingMinutes={7}
        ctaTitle="Need a realistic Naver Place and local content plan in Korea?"
        ctaBody="Tell us your domain and category. We review your first-page visibility on Naver and reply in English."
        ctaLabel="Contact us"
      >
        <p>{"Businesses cannot delete, hide, or handpick Naver reviews on their listing. Naver automatically aggregates verified visit feedback and blog posts, leaving business owners with a strictly defined set of tools: replying to customers, choosing preset review keywords, toggling the average star rating display, disputing mismatched receipts, and reporting legal rights violations."}</p>
        <p>{"If your brand operates a restaurant, retail store, hotel, showroom, or studio in Korea, customers can view these reviews on Naver Map. Since October 2024, Naver Map also translates visitor text reviews into English, Chinese, and Japanese via Papago based on phone or app language settings. Travelers looking for Naver Map reviews in English can read Korean visitor feedback directly in the app, which means international visitors can also read the same reviews through translation. If you still need to set up your business profile, read our "}<a href="/en/insights/naver-place">{"guide to Naver Place registration and management"}</a>{" first."}</p>
        <h2>{"How Naver Map reviews are structured on Naver Place"}</h2>
        <p>{"When someone searches for Naver restaurant reviews or checks a local store on Naver Map, the feedback is split into distinct formats. Business owners do not curate these tabs."}</p>
        <h3>{"Visitor reviews and blog reviews"}</h3>
        <ul className="list-disc pl-6">
          <li><strong>{"Visitor reviews:"}</strong>{" Only customers who prove their visit through a receipt, card payment record, or Naver Booking/Order history can leave a visitor review."}</li>
          <li><strong>{"Blog reviews:"}</strong>{" Naver automatically pulls in blog and cafe posts that embed your location's map pin. You cannot pick specific posts to feature, reorder them, or hide unfavourable ones. Once a blogger publishes a post, it takes roughly a week to appear in your review tab, and the count and order shift constantly based on Naver's search exposure standards."}</li>
        </ul>
        <h3>{"Keyword reviews and star ratings"}</h3>
        <ul className="list-disc pl-6">
          <li><strong>{"Keyword reviews:"}</strong>{" Visitors select from preset phrases tailored to your business category. An account with SmartPlace Owner permission can choose which preset keywords best highlight the venue's strengths so they appear at the top of the reviewer's selection screen, though you cannot write custom phrases."}</li>
          <li><strong>{"Star ratings:"}</strong>{" Starting with visit records from April 6, 2026, visitors can include star ratings, and from July 9, 2026, both individual review stars and the venue's average star rating appear on Place profiles. The average rating only displays once at least 10 people leave stars. Businesses can toggle this average rating display on or off (for businesses newly registered after star collection ended, the default is off). Turning off the average does not hide the stars, selected keywords, text, or photos on individual reviews. For complete details on these settings, check "}<a href="https://help.naver.com/service/30026/contents/20497" target="_blank" rel="noopener noreferrer">{"Naver's official guide to star ratings and keyword reviews (in Korean)"}</a>{"."}</li>
        </ul>
        <h3>{"Review sorting"}</h3>
        <p>{"The default sort order is newest first. However, restaurants, hair salons, accommodations, culture/arts spaces, sports/recreation venues, and travel attractions let users toggle between recommended and newest, with recommended set as the default. Naver calculates the recommended order automatically using review quality, reviewer activity, and visit timing. Business owners cannot add or remove sort options."}</p>
        <h2>{"What businesses can and cannot do with Naver reviews"}</h2>
        <p>{"Before assigning a Korean-speaking manager or hiring a local agency, make sure everyone understands the platform boundaries."}</p>
        <h3>{"What you cannot do"}</h3>
        <ul className="list-disc pl-6">
          <li><strong>{"Turn off review tabs:"}</strong>{" There is no setting to disable the visitor review tab or hide specific types of reviews."}</li>
          <li><strong>{"Remove standard complaints:"}</strong>{" Dissatisfied feedback from a genuine customer cannot be taken down simply because you disagree with it."}</li>
          <li><strong>{"Contact reviewers privately:"}</strong>{" Even if a review seems unfair, never reach out to the reviewer directly to ask for removal. Using customer contact details collected through Naver Booking to contact a reviewer privately can get your Naver Booking access restricted."}</li>
        </ul>
        <h3>{"What you can do"}</h3>
        <ul className="list-disc pl-6">
          <li><strong>{"Post replies:"}</strong>{" Using a SmartPlace ID with Owner permission, you can write, edit, or delete one reply per review. The SmartPlace app notifies you when a new review arrives, and the reviewer receives an alert when you reply. Do not include personal information like the reviewer's name or phone number in your reply, or Naver may delete it; replies that violate platform rules are hidden so only the business owner sees them. Note that Brand Channel managers overseeing multiple franchise branches at once do not have a reply feature. Naver also tests an AI review management solution that drafts replies and flags negative sentiment, though it is currently in beta and limited to select users such as restaurant owners using Place Plus (beta)."}</li>
          <li><strong>{"Dispute mismatched receipts:"}</strong>{" If optical character recognition errors attach another store's receipt review to your profile, check the payment details in SmartPlace and submit a match verification request. Naver reviews the claim in 2 to 5 business days and removes the review if it belongs to a different business."}</li>
          <li><strong>{"Report rights infringements:"}</strong>{" If a review involves defamation, portrait rights or privacy violations, or copyright infringement (such as unauthorized use of your venue's photos), you can request a temporary takedown through the Naver Rights Protection Center. With complete documentation, requests can be processed within about 24 hours, though delays happen. Approved posts are hidden for 30 days. If the author does not file an objection within 30 days, the post is deleted; if an objection is accepted, the review reappears after 30 days. Naver makes the final decision."}</li>
        </ul>
        <h2>{"Actions that trigger a venue-level Naver reviews penalty"}</h2>
        <p>{"Simply guiding customers to leave a review or asking them to take part is not, in itself, treated as abuse; Naver decides on penalties by looking at the venue's reviews as a whole and its visit and review patterns. Naver operates AI-based review cleansing and abuse detection systems. According to "}<a href="https://help.naver.com/service/30026/contents/25089" target="_blank" rel="noopener noreferrer">{"Naver's official venue-level penalty policy (in Korean)"}</a>{", the following actions bring severe consequences:"}</p>
        <ul className="list-disc pl-6">
          <li>{"Uploading reviews using fake receipts created with image editing software or AI tools"}</li>
          <li>{"Creating fake reservations solely to generate review eligibility"}</li>
          <li>{"Paying money or offering benefits to people who never visited or experienced the venue to write reviews (Naver explicitly cites fake reviews arranged through marketing agencies or mission-reward services)"}</li>
          <li>{"Writing reviews with someone else's receipt, or having staff photograph customer receipts to post reviews on their behalf"}</li>
          <li>{"Repeatedly using profanity, slander, or threats in owner replies, or uncovering, publishing, or privately contacting a reviewer's personal details to pressure them"}</li>
          <li>{"Demanding specific scores like 4 or 5 stars, instructing customers to use positive phrasing, repeatedly demanding changes to a review or rating, or checking the score on the spot while the customer writes it"}</li>
        </ul>
        <p>{"If manipulation is confirmed even once, Naver hides all reviews for that business without prior warning. The venue's AI Briefing menu is also removed, so the owner can no longer turn it on or off. Repeated violations lead to harsher restrictions and continuous monitoring. Share this list with your in-house team and any external partners before running store promotions."}</p>
        <h2>{"How Korean blog campaigns and Naver Place work together"}</h2>
        <p>{"Because businesses cannot manufacture visitor reviews or handpick which posts appear in the blog review tab, legitimate local visibility relies on structured, transparent operations."}</p>
        <p>{"At WIZ THE PLANNING, when a client operates a physical storefront or office, we manage their Naver Place profile alongside their brand blog. When we run blogger experience groups, we set clear recruitment notices and guidelines, select reviewers, coordinate real visit schedules, and have them publish honest accounts after experiencing the venue firsthand. Every post carries a sponsorship disclosure under Korea Fair Trade Commission endorsement guidelines; we never produce disguised consumer reviews, and whether Naver pulls those posts into the Place blog review tab is entirely up to Naver. You can read more in our "}<a href="/en/insights/korean-influencer-marketing">{"guide to Korean blogger and influencer campaigns"}</a>{"."}</p>
        <p>{"Across all channels, we update your site structure, content, and Naver Place in the order dictated by weekly measurement, re-measuring on the exact same criteria every week. By default, we track how ChatGPT, Gemini, and Perplexity answer Korean prompts, and we include Naver AI Briefing when it is part of the project scope. See "}<a href="/en/how-we-measure">{"how we measure search and AI visibility"}</a>{" for the full framework. In one public case, a six-year-old local venue's brand blog reached the top search spot for its region-plus-category query and began getting cited as the second source in Naver AI Briefing. That outcome rested on six years of operating history, accurate Place information, and steadily accumulated visitor reviews, not blog edits alone."}</p>
        <h2>{"Setting up your local workflow in Korea"}</h2>
        <p>{"To keep your venue's reputation safe, assign a Korean-speaking owner account holder to monitor incoming alerts, establish polite reply guidelines that never expose customer data, and ban any agency pitch that promises guaranteed ratings or bulk review counts."}</p>
        <p>{"Founded in Seoul in 2016, WIZ THE PLANNING has worked with over 7,000 Korean advertisers. Our Seoul team handles Korean-language execution while a dedicated account executive works with your international team 1:1 in English via email and calls. We do not guarantee rankings, exposure, or review outcomes, and we never disclose client names without permission. Explore our broader "}<a href="/en/korea-market-entry">{"Korea market entry marketing services"}</a>{" to see how local search and venue operations fit together."}</p>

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
