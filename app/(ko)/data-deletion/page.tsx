"use client"

import Header from "@/components/sections/Header"
import Footer from "@/components/Footer"

// 메타 앱(wiztheplanning-organic) 설정의 '데이터 삭제 안내 URL' 로 쓰는 페이지.
// 2026-12-20 사용자 데이터 삭제 요청이 접수됐는데 안내 URL 이 비어 있어 만들었다.
export default function DataDeletion() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">데이터 삭제 요청 안내</h1>

        <div className="prose max-w-none">
          <section className="mb-8">
            <p className="mb-4">
              위즈더플래닝은 페이스북 페이지와 인스타그램 계정을 운영하기 위해 메타(Meta) 앱을 사용합니다.
              이 앱은 저희가 직접 만든 게시물을 올리고, 게시물의 성과(노출, 저장 수 등)를 확인하는 용도로만 사용합니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">저희가 보관하는 것</h2>
            <p className="mb-4">
              위즈더플래닝은 메타 앱을 통해 이용자의 개인정보를 따로 저장하지 않습니다.
              개인을 식별할 수 있는 정보는 일절 보관하지 않으며, 오직 게시물 발행 기록과 게시물 단위의 성과 수치만 보관합니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">삭제를 요청하는 방법</h2>
            <p className="mb-4">
              이메일(
              <a href="mailto:wiz@wiztheplanning.com" className="underline">wiz@wiztheplanning.com</a>
              )이나 전화(
              <a href="tel:1670-0704" className="underline">1670-0704</a>
              )로 연락해 주세요. 문의하실 때 아래 두 가지 정보를 함께 알려 주시면 됩니다.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>요청하시는 분의 인스타그램 아이디 또는 페이스북 계정 이름</li>
              <li>삭제를 원하시는 내용 (예: 댓글, 메시지, 저희가 보관 중일 수 있는 기록)</li>
            </ul>
            <p className="mt-4">
              요청이 접수되면 영업일 기준 5일 안에 확인하여 회신해 드립니다.
              보관 중인 기록이 있다면 즉시 삭제하고, 없다면 해당 기록이 없다고 안내해 드립니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">메타를 통해 요청하실 수도 있습니다</h2>
            <p className="mb-4">
              페이스북이나 인스타그램 설정에서 연결된 앱의 권한을 직접 해제하실 수도 있습니다.
              이 경우 메타가 저희에게 삭제 요청을 전달하며, 위와 동일한 절차로 처리됩니다.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">사업자 정보</h2>
            <p className="mb-1">(주)위즈더플래닝 · 사업자등록번호 668-81-00391</p>
            <p className="mb-1">서울시 금천구 디지털로 178 퍼블릭가산 A동 2518호·2519호</p>
            <p className="mb-1">wiz@wiztheplanning.com · 1670-0704</p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
