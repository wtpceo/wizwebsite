import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "데이터 삭제 요청",
  description: "위즈더플래닝 메타(페이스북·인스타그램) 앱 관련 데이터 삭제 요청 안내입니다.",
  alternates: { canonical: "/data-deletion" },
  robots: { index: false, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
