import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { SITE_URL, resolveSeo, type PageSeo } from "./seo-data"

function setMeta(attr: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[data-icode-seo][${attr}="${key}"]`,
  )
  if (!element) {
    element = document.createElement("meta")
    element.setAttribute("data-icode-seo", "")
    element.setAttribute(attr, key)
    document.head.appendChild(element)
  }
  element.setAttribute("content", content)
}

function setCanonical(href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[data-icode-seo][rel="canonical"]',
  )
  if (!element) {
    element = document.createElement("link")
    element.setAttribute("data-icode-seo", "")
    element.rel = "canonical"
    document.head.appendChild(element)
  }
  element.href = href
}

export function applySeo(seo: PageSeo) {
  const canonical = `${SITE_URL}${seo.path}`

  document.title = seo.title
  setMeta("name", "description", seo.description)
  setMeta("name", "robots", seo.robots)
  setMeta("property", "og:type", seo.ogType)
  setMeta("property", "og:site_name", "iCode AI")
  setMeta("property", "og:locale", "en_US")
  setMeta("property", "og:title", seo.title)
  setMeta("property", "og:description", seo.description)
  setMeta("property", "og:url", canonical)
  setMeta("property", "og:image", seo.image)
  setMeta("property", "og:image:alt", "iCode AI logo")
  setMeta("name", "twitter:card", "summary_large_image")
  setMeta("name", "twitter:title", seo.title)
  setMeta("name", "twitter:description", seo.description)
  setMeta("name", "twitter:url", canonical)
  setMeta("name", "twitter:image", seo.image)
  setCanonical(canonical)
}

export function useSeo() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    applySeo(resolveSeo(pathname, search))
  }, [pathname, search])
}
