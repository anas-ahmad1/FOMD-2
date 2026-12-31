import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Opens every page at the top, including on browser back/forward.
export default function useScrollToTop() {
  const { pathname } = useLocation();

  // Stop the browser from restoring the previous scroll position itself
  useEffect(() => {
    window.history.scrollRestoration = "manual";
  }, []);

  // "instant" overrides Bootstrap's global smooth scrolling
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
}
