import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import { MotionConfig } from "framer-motion";
import { Nav } from "./components/navigation/Nav";
import { Footer } from "./components/footer/Footer";
import { Home } from "./pages/Home";
import { Installation } from "./pages/Installation";
import { Documentation } from "./pages/Documentation";
import { Pricing } from "./pages/Pricing";
import { Contact } from "./pages/Contact";
import { Access } from "./pages/Access";
import { resolveSeo, SITE_URL } from "./lib/seo-data";

export const PRERENDER_ROUTES = [
  "/",
  "/installation",
  "/documentation",
  "/pricing",
  "/contact",
  "/access",
  "/activate",
] as const;

function pageForRoute(route: string) {
  switch (route) {
    case "/":
      return Home;
    case "/installation":
      return Installation;
    case "/documentation":
      return Documentation;
    case "/pricing":
      return Pricing;
    case "/contact":
      return Contact;
    case "/access":
    case "/activate":
      return Access;
    default:
      throw new Error(`No prerender component for route: ${route}`);
  }
}

export function renderRoute(route: string): string {
  const Page = pageForRoute(route);

  return renderToStaticMarkup(
    <MotionConfig reducedMotion="user">
      <StaticRouter location={route}>
        <div className="relative min-h-screen">
          <Nav />
          <main>{<Page />}</main>
          <Footer />
        </div>
      </StaticRouter>
    </MotionConfig>,
  );
}

export { resolveSeo, SITE_URL };
