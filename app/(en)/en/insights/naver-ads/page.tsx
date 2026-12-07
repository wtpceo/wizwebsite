import type { Metadata } from "next"
import EnArticle from "@/components/en/EnArticle"
import { hreflangFor } from "@/lib/i18n/config"
import { share } from "@/lib/share-meta"

// 콘텐츠 리드 원고(2026-12-05, 27.자사브랜딩/20_글/원고/2026-12-05_EN6_naver-ads.md). /en/korea-market-entry·agency-partners 범위 수정과 한 묶음. 문장은 Gemini가 썼고 글자 그대로 옮겼다
// 표지는 EN1~5와 같은 틀
const TITLE = "Naver Ads: Your First Month Account Guide"
const DESC =
  "Foreign companies can open a Naver Ads account. See where teams get stuck in month one: permits, Bizmoney top-up, ad review, and conversion tracking."
const DATE = "2026-12-07"
const PATH = "/en/insights/naver-ads"
const URL = `https://wiztheplanning.com${PATH}`
const COVER = "/covers/en-naver-ads.jpg"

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
  { q: "Can a foreign company run Naver Ads without a Korean entity?", a: "Naver's official guidance states that overseas companies can open and manage an account, and Naver offers an overseas advertiser account type. However, your business category must not require a Korean government license or permit, and you should verify onboarding steps such as real-name verification during your first Bizmoney top-up directly with Naver." },
  { q: "Is there a minimum budget for Naver Ads?", a: "Naver sets no fixed minimum budget for opening an account. Minimum keyword bids on Naver Powerlink start at 70 KRW per click, and total spend depends on your ad products and goals." },
  { q: "Do you need a Korean business registration number for a Naver Ads account?", a: "The overseas advertiser account type lists company name, representative and business address, with no Korean business registration number field. Because Naver's public guides do not list required foreign corporate documents, verify exact onboarding paperwork directly with Naver." },
  { q: "How do overseas advertisers pay for Naver Ads and does VAT apply?", a: "Overseas accounts top up prepaid Bizmoney using 3D Secure international credit cards or foreign currency wire transfers. Direct payments in foreign currency are billed without VAT (with no tax invoice issued), whereas payments in KRW include non-refundable VAT." },
  { q: "How long does Naver ad review take?", a: "Ad reviews take one to two business days once your website, keywords, and ad copy are submitted. However, review will not begin until your Bizmoney balance is funded above 0 KRW." },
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
        date="December 7, 2026"
        readingMinutes={9}
        ctaTitle="Planning your first month on Naver Ads?"
        ctaBody="Tell us your domain and category. We review your first-page visibility on Naver and reply in English."
        ctaLabel="Contact us"
      >
        <p>{"Yes, an overseas company can open and run a Naver Ads account directly. However, foreign teams often get stuck in their first month on predictable hurdles: industry licensing rules, Bizmoney top-up and identity verification, ad reviews that will not start without a funded balance, ads pausing automatically when funds run dry, and conversion tracking that must be requested separately."}</p>
        <p>{"If you have run Google Ads, the logic of paid search will feel familiar, even if the Korean interface does not. Naver reaches 48 million monthly users, or 94% of the South Korean population, and more than 591,000 advertisers use it each year (based on Naver's 2024 figures on "}<a href="https://ads.naver.com/sub/ggp/en" target="_blank" rel="noopener noreferrer">{"Naver's English guide for overseas advertisers"}</a>{"). Understanding "}<a href="/en/insights/naver-vs-google-korea">{"how Naver compares to Google in Korea"}</a>{" is the usual starting point, and this guide walks through what actually happens once you decide to launch. All official policies below are checked against Naver Ads documentation as of December 2026, paired with what our team in Seoul saw firsthand while running our own campaigns."}</p>
        <h2>{"Week 1: Check restrictions and open your Naver Ads account"}</h2>
        <p>{"Before creating logins, check whether your business category is allowed to advertise from abroad. Overseas advertisers cannot run ads in categories that require a Korean registration, license, or permit. Common blocked categories include e-commerce and mail-order retail (online shopping malls), medical institutions, medical device sales, health functional food sales, private academies, real estate brokerages, law offices, alcohol sales, and lending businesses. You can review the full criteria in "}<a href="https://ads.naver.com/help/faq/386" target="_blank" rel="noopener noreferrer">{"Naver's industry licensing and permit FAQ (in Korean)"}</a>{"."}</p>
        <p>{"Naver also rejects ads that lack required permits, redirect users to a domain different from the reviewed site, use false or exaggerated claims like \"100% guaranteed results,\" link to broken or unfinished websites, or bid on keywords unrelated to the landing page."}</p>
        <h3>{"Setting up the overseas advertiser account"}</h3>
        <p>{"Naver offers a dedicated \"overseas advertiser\" account type, allowing up to 10 ad accounts under one company name. The overseas advertiser account type lists company name, representative and business address, with no Korean business registration number field. However, Naver's public help pages do not list the exact verification documents or approval timeline for foreign entities, so you should confirm those directly with Naver before locking in a launch date."}</p>
        <p>{"The setup sequence follows three steps:"}</p>
        <ol>
          <li>{"Sign up for Naver Ads using a personal Naver ID (this requires a real-name verified Naver member aged 19 or older)."}</li>
          <li>{"Create your ad account."}</li>
          <li>{"Build your ads (Campaign > Ad Group > Keywords and Ad Copy)."}</li>
        </ol>
        <p><strong>{"What we experienced in Seoul:"}</strong>{" Your ad account is tied to an individual's personal Naver ID. If your browser happens to be logged into a different personal Naver ID for email or blog work, menus like the keyword research screen will suddenly block you with a \"no access permission\" error. Managers handling multiple company accounts run into this often."}</p>
        <h3>{"Preparing your landing page and documents"}</h3>
        <p>{"To run search ads, you need a registered landing site (called a Bizchannel). Along with standard websites, Naver lets you register blogs, Naver Cafes, Smart Stores, or open-market product pages. If you are also building organic reach, see our "}<a href="/en/insights/naver-seo-guide">{"Naver SEO guide"}</a>{", or our "}<a href="/en/insights/naver-place">{"Naver Place guide for physical locations"}</a>{". One strict rule applies to your landing page: the main page of your website must display the exact business information registered in your ad account."}</p>
        <p>{"If Naver asks for supporting files, you upload them under Tools > Document Management. Naver rejects files with blurry company seals, unreadable text, expired dates, or editable formats like Word and Excel. Mask the back digits of ID numbers, driver's license numbers, and passport numbers before uploading, because submitted documents cannot be deleted once uploaded."}</p>
        <h3>{"First-month preparation checklist"}</h3>
        <p>{"Gather these items with your team before building campaigns:"}</p>
        <ul className="list-disc pl-6">
          <li>{"Real-name verified Naver ID (aged 19 or older) dedicated to ad management"}</li>
          <li>{"Company name, representative name, and business address displayed on your website's main page"}</li>
          <li>{"Uneditable PDF or image files of business documents (with sensitive ID numbers masked)"}</li>
          <li>{"Overseas credit card enrolled in 3D Secure, or finance team approval for foreign wire transfers"}</li>
          <li>{"Technical contact's name, email, and mobile phone number for conversion tracking setup"}</li>
        </ul>
        <h2>{"Week 1 to 2: Research with the Naver keyword tool"}</h2>
        <p>{"If you are looking for a Naver keyword planner equivalent to Google's Keyword Planner, you will find it inside the platform at Naver Ads > Search Ads > Tools > Keyword Tool. You can enter up to five seed keywords at a time or query a registered website URL. The tool returns related keywords along with monthly search volume, average monthly clicks, and click-through rates, showing 100 rows per page with an Excel download option."}</p>
        <p>{"To estimate budget, click into the monthly performance forecast view and enter a bid amount. Naver will show projected impressions, clicks, and cost based on the past four weeks of Powerlink data, though Naver notes these projections do not guarantee actual performance."}</p>
        <p><strong>{"What we experienced in Seoul:"}</strong>{" Unlike some platforms, the Naver keyword tool does not display average cost-per-click (CPC) right on the main keyword list. You can only see cost estimates by moving into the performance forecast screen. We also noticed that entering multiple seed words together sometimes returned an empty table, whereas typing those exact same words one by one brought up valid search data."}</p>
        <h2>{"Week 2: Fund Bizmoney and handle identity verification"}</h2>
        <p>{"Naver ads run on a prepaid balance called Bizmoney. Your ads will only go live after you top up Bizmoney and pass review. For accounts within 60 days of signup that have no spend yet, the dashboard displays a four-step First Ad Guide: Register Ads > Charge Bizmoney > Check Review > Check First Results."}</p>
        <h3>{"Payment methods, currency, and VAT"}</h3>
        <p>{"Overseas advertisers can fund Bizmoney via international credit cards (Visa 3D Secure, Mastercard SecureCode, or JCB J/Secure, with your card issuer's security service activated) or foreign currency wire transfer. For wire transfers, you email your intended deposit amount to Naver first, and they reply with an invoice and bank account details."}</p>
        <p>{"You can choose between Korean Won (KRW) and foreign currency. Overseas advertiser accounts default to foreign currency, and you can only switch payment currency once a month when your balance is sitting at exactly 0 KRW. Even on an overseas account, your Bizmoney balance inside the dashboard is displayed in KRW, and keyword bids are shown excluding VAT."}</p>
        <p>{"Tax treatment depends on how you pay, as outlined in "}<a href="https://ads.naver.com/help/faq/1187" target="_blank" rel="noopener noreferrer">{"Naver's Bizmoney payment and VAT guide for overseas advertisers (in Korean)"}</a>{":"}</p>
        <ul className="list-disc pl-6">
          <li><strong>{"Direct payment in foreign currency:"}</strong>{" Billed without VAT, and no Korean tax invoice is issued. Even if the dashboard screen displays a \"VAT included\" label, VAT is actually excluded from your charge."}</li>
          <li><strong>{"Payment in KRW:"}</strong>{" VAT is included and is non-refundable."}</li>
          <li><strong>{"Delegating tax invoices to a Korean partner agency:"}</strong>{" Processed strictly in KRW with VAT included."}</li>
        </ul>
        <h3>{"The identity verification bottleneck"}</h3>
        <p>{"When topping up Bizmoney for the first time, the account goes through a one-time real-name verification. Foreign residents in Korea verify using their Alien Registration Number, which Naver cross-checks against Ministry of Justice records for foreigners staying 91 days or longer. Without an Alien Registration Card, this check fails, and even after receiving a card it can take two to three days for the government record to update. Overseas companies without staff residing in Korea may get stuck here, though Naver's official guides do not specify whether overseas accounts paying in foreign currency trigger this exact same check."}</p>
        <h3>{"Keeping your balance above zero"}</h3>
        <p>{"When your Bizmoney runs low, Naver stops showing your ads. However, if clicks surge in a short window, especially right after adding keywords or raising bids, your balance can drop into negative numbers, which Naver deducts from your next top-up."}</p>
        <p><strong>{"What we experienced in Seoul:"}</strong>{" When Bizmoney hits zero, ads pause automatically and a notice appears stating delivery is suspended due to insufficient funds. Topping up resumes delivery. Without auto-charge enabled, your ads can quietly shut off over a weekend or overnight without anyone noticing. This happened to us twice."}</p>
        <h2>{"Week 2 to 3: Pass ad review for Naver Search Ads"}</h2>
        <p>{"Once registered, Naver search ads go through review within one to two business days before serving. Reviews follow a strict chain: Bizchannel (website) > Keywords > Ad Copy. If your website is still \"Under Review\" or restricted on both PC and mobile, keyword and ad copy reviews will not even begin. PC and mobile statuses are graded separately, so if only mobile passes, your ads can still serve on mobile."}</p>
        <p>{"Here is a trap that can delay your launch: even if your dashboard status says \"Under Review,\" no actual review takes place while your Bizmoney balance is 0 KRW. Registering campaigns days before funding your account just wastes waiting time. You can, however, pass review while your campaigns are toggled off."}</p>
        <p><strong>{"What we experienced in Seoul:"}</strong></p>
        <ul className="list-disc pl-6">
          <li><strong>{"Paused review:"}</strong>{" We registered our campaigns toggled off, our new site took one to two business days to clear review, and we switched them on after review cleared."}</li>
          <li><strong>{"Slowed ad copy:"}</strong>{" When we wrote the name of another ad platform inside an ad description, that single line stayed stuck in \"Under Review\" for several hours. Swapping it back to previously approved phrasing made it eligible immediately. It was not rejected, just held up."}</li>
          <li><strong>{"Extensions:"}</strong>{" Extra headlines, extra descriptions, sublinks, and images are each reviewed individually and will not appear until cleared. Most of ours passed the following morning."}</li>
          <li><strong>{"Sudden grace-period alerts:"}</strong>{" On an already active site, we received a \"grace period\" warning that ads might pause. The dashboard had no reason field explaining why, and it cleared after re-review."}</li>
        </ul>
        <h2>{"Week 3 to 4: Launch Naver Powerlink and apply for tracking"}</h2>
        <p>{"Naver Powerlink is Naver's basic search ad product. When users search keywords related to your business, your site and ad copy appear in Unified Search and partner placements (up to 10 ads in Unified Search). Registration and impressions are free, and you pay per click (CPC)."}</p>
        <h3>{"Bidding, budgets, and delivery settings"}</h3>
        <p>{"Keyword bids range from 70 KRW to 100,000 KRW. Ad rank is determined not by bid alone, but by combining your bid with search query-to-site relevance and ad quality (shown as a 7-bar Quality Index: 1 to 2 is low, 3 to 5 is average, 6 to 7 is high). Naver's help documentation recommends setting campaign and ad group budgets first, starting at the 70 KRW minimum default bid, and raising bids gradually while watching impressions, clicks, and spend."}</p>
        <p>{"Daily budgets are set at the campaign level. Because system cutoffs take a moment to process, actual charges can slightly exceed your daily cap."}</p>
        <p><strong>{"What we experienced in Seoul:"}</strong>{" We did see days where spend went slightly past our daily budget cap. We also tested Naver's \"even delivery\" setting, which paces daily budget across hours of the day. Campaigns with even delivery turned on barely appeared in search results, while standard campaigns in the same account showed normally. We switched back to standard delivery."}</p>
        <h3>{"Requesting conversion tracking early"}</h3>
        <p>{"Conversion tracking is not active by default. Until you apply for it under Tools > Conversion Tracking Management, your Naver dashboard will record zero conversions even when leads submit forms on your site."}</p>
        <p>{"After you apply, Naver emails a site identification key and installation guide to your technical contact within one to three days (or up to seven days). Once the script is installed and passes inspection, conversions begin recording the following day. Apply roughly a week before your planned launch date so you do not fly blind. Also make sure your website redirects or URL cleanup rules do not strip out the "}<code>{"NaPm"}</code>{" parameter that Naver appends to ad URLs, or conversions will fail to connect back to your clicks."}</p>
        <p><strong>{"What we experienced in Seoul:"}</strong>{" Submitting the conversion tracking application required entering a technical contact's name, email address, and mobile phone number as mandatory fields."}</p>
        <h3>{"Working with a Seoul team when you want hands-on help"}</h3>
        <p>{"Managing Korean ad copy, "}<code>{"NaPm"}</code>{" tags, and Bizmoney balances from another time zone takes steady attention. Founded in Seoul in 2016, WIZ THE PLANNING has worked with more than 7,000 advertisers, and runs campaigns across Naver Search and Display, Meta, Google and YouTube, Kakao, and Karrot. While we are an independent agency and not on Naver's official global partner directory, you can hire us strictly for ad management or broader "}<a href="/en/korea-market-entry">{"Korea market entry marketing"}</a>{"."}</p>
        <p>{"A dedicated 1:1 Account Executive communicates with your team in English by email and phone while our Seoul staff handles Korean keyword research and copywriting. We measure weekly, report monthly, never promise guaranteed rankings or approvals, and scope custom ranges after reviewing your baseline rather than selling fixed packages."}</p>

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
