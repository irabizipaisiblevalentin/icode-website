import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSeo } from "./seo";

/**
 * Existing page call sites use this hook.
 * Metadata is resolved centrally from the current route by useSeo.
 */
export function useDocumentTitle(_title: string) {
  useSeo();
}

export function ScrollManager() {
  const location = useLocation();
  const { pathname, hash } = location;
  const state = location.state as { scrollTo?: string } | null;

  useEffect(() => {
    const id = state?.scrollTo ?? hash.replace("#", "");
    if (id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, state]);

  return null;
}