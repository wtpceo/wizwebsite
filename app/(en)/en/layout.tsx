import "../../globals.css"
import type { Metadata, Viewport } from "next"
import RootShell from "@/components/layout/RootShell"
import { BASE_METADATA } from "@/lib/site-metadata"

// /en 전용 루트 레이아웃. 제목·설명·OG·hreflang은 page.tsx가 자기 언어로 정의한다.
export const metadata: Metadata = { ...BASE_METADATA }

// 휴대폰 브라우저 주소창 색. 사이트 머리글과 같은 남색(11-10)
export const viewport: Viewport = { themeColor: "#0A1A33" }

// 12-02 Ahrefs 'Organization 구조화 데이터 없음' 대응: 국문 레이아웃처럼 /en 전 페이지에 회사 정보를 한 번 싣는다.
// @id 는 영문 홈(/en)·문의·한국 진출 페이지가 이미 쓰는 /en#organization 과 같게 둔다. 사실은 영문 회사 홈(/en)과 같은 것만 쓴다
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://wiztheplanning.com/en#organization",
  name: "WIZ THE PLANNING",
  legalName: "WIZ THE PLANNING Inc.",
  alternateName: ["위즈더플래닝", "WizThePlanning"],
  url: "https://wiztheplanning.com/en",
  logo: "https://wiztheplanning.com/icon.png",
  foundingDate: "2016",
  address: { "@type": "PostalAddress", addressLocality: "Seoul", addressCountry: "KR" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      {children}
    </RootShell>
  )
}
