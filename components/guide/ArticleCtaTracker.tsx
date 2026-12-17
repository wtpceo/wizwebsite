"use client"

import { useEffect } from "react"
import { trackCtaClick } from "@/lib/analytics"

// 신청 쪽으로 가는 주소만 잰다(12-17 팀장 요청)
const TARGET = /^\/(diagnosis|medical-diagnosis|contact|site-check|services\/[^/?#]+)\/?(?:[?#]|$)/

let bound = false

/** 글(GuideArticle·BizArticle) 본문(.gd-body)과 글 아래 상자(.gd-cta)의 링크 클릭을 한 곳에서 받아 cta_click 을 보낸다 */
export default function ArticleCtaTracker() {
  useEffect(() => {
    if (bound) return
    bound = true
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null
      if (!a) return
      const where = a.closest(".gd-body") ? "본문" : a.closest(".gd-cta") ? "글아래상자" : null
      if (!where) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || !TARGET.test(url.pathname + url.search + url.hash)) return
      trackCtaClick({ linkUrl: url.pathname, position: where })
    }
    // window 캡처 단계에서 받는다. public/sf/sf.js hardNav() 가 window 캡처에서 stopPropagation 하므로
    // document 에 걸면 글 안 링크 클릭이 여기까지 오지 않는다(같은 window 의 다른 리스너는 그대로 실행된다)
    window.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("click", onClick, true)
      bound = false
    }
  }, [])
  return null
}
