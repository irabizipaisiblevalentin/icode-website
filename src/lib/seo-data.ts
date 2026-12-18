export const SITE_URL = "https://icodeai.vercel.app"

export type RobotsDirective = "index, follow" | "noindex, follow" | "noindex, nofollow"

export interface PageSeo {
  title: string
  description: string
  path: string
  robots: RobotsDirective
  ogType: "website"
  image: string
}

const OG_IMAGE = `${SITE_URL}/og.png`

export const websiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "iCode AI",
  alternateName: "iCode AI",
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organization` },
}

export const organizationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "iCode AI",
  alternateName: "iCode AI",
  url: SITE_URL,
  description:
    "iCode AI is an AI coding agent built in Rwanda, helping developers build, debug, and refactor software through CLI, desktop, web, and access-control tools.",
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo-white.png`,
  },
  founder: {
    "@type": "Person",
    name: "Irabizi Paisible Valentin",
  },
  sameAs: [
    "https://github.com/icode-agent",
    "https://github.com/irabizipaisiblevalentin/icode-website",
    "https://github.com/irabizipaisiblevalentin/icode-cli",
    "https://github.com/irabizipaisiblevalentin/icode",
    "https://github.com/irabizipaisiblevalentin/icode-desktop",
    "https://github.com/irabizipaisiblevalentin/icode-editor",
  ],
}

export const softwareApplicationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "iCode AI",
  alternateName: "iCode AI",
  applicationCategory: "DeveloperApplication",
  description:
    "An AI-powered coding agent built in Rwanda that helps developers build, debug, and refactor code from the terminal, desktop app, and web access page.",
  url: SITE_URL,
  operatingSystem: "Windows, macOS, Linux, ChromeOS",
  softwareHelp: `${SITE_URL}/documentation`,
  publisher: { "@id": `${SITE_URL}/#organization` },
}

function page(title: string, description: string, path: string): PageSeo {
  return {
    title,
    description,
    path,
    robots: "index, follow",
    ogType: "website",
    image: OG_IMAGE,
  }
}

export function normalizePath(pathname: string): string {
  const clean = (pathname || "").replace(/\/+$/, "")
  return clean || "/"
}

export function resolveSeo(pathname: string, search = ""): PageSeo {
  const path = normalizePath(pathname)
  const params = search.replace(/^\?/, "")
  const hasActivationParams = /(?:^|&)(?:machine|trial_started|expires)=/.test(params)

  switch (path) {
    case "/":
      return page(
        "iCode AI — AI Coding Agent Built in Rwanda",
        "Discover iCode AI, an AI-powered coding agent built in Rwanda. Explore intelligent software development tools across web, desktop, and CLI platforms.",
        "/",
      )

    case "/installation":
      return page(
        "Install iCode AI — CLI and Desktop App Guide",
        "Install the iCode AI coding agent on Windows, macOS, Linux, and ChromeOS. Follow the CLI install command or download the iCode desktop application.",
        "/installation",
      )

    case "/documentation":
      return page(
        "iCode AI Documentation — Setup, Trial, and Passcodes",
        "Read the iCode AI documentation for setup, the 3-week free trial, passcode activation, payment guidance, and troubleshooting.",
        "/documentation",
      )

    case "/pricing":
      return page(
        "iCode AI Pricing — Free Trial and Continued Access",
        "Start with a 3-week iCode AI free trial. Learn how continued access works with an administrator-issued passcode after payment verification.",
        "/pricing",
      )

    case "/contact":
      return page(
        "Contact iCode AI — Access and Installation Help",
        "Find iCode AI access, passcode, payment, and installation support contacts and answers to common questions.",
        "/contact",
      )

    case "/access":
    case "/activate":
      return {
        ...page(
          "Activate iCode AI — Enter Your Passcode",
          "Activate your iCode AI installation by entering the passcode issued by your administrator after payment verification.",
          "/access",
        ),
        robots: hasActivationParams ? "noindex, nofollow" : "index, follow",
      }

    case "/admin":
      return {
        ...page(
          "Admin — iCode AI",
          "Private iCode AI administration area.",
          "/admin",
        ),
        robots: "noindex, nofollow",
      }

    case "/admin/login":
      return {
        ...page(
          "Admin Sign In — iCode AI",
          "Private iCode AI administrator sign-in page.",
          "/admin/login",
        ),
        robots: "noindex, nofollow",
      }

    default:
      return {
        ...page(
          "Page Not Found — iCode AI",
          "The requested iCode AI page could not be found.",
          path,
        ),
        robots: "noindex, follow",
      }
  }
}
