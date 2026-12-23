"use client";

import { useEffect } from "react";

function dropHash() {
  if (window.location.hash) {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
  }
}

// The browser picks the scroll position before any script on the new page runs,
// so a refresh only starts at the top if this is set while leaving.
function forgetPosition() {
  window.history.scrollRestoration = "manual";
}

// Back and Forward inside the site still return to where the visitor was.
function rememberPosition() {
  window.history.scrollRestoration = "auto";
}

/** Keeps section names out of the address, so reopening or refreshing the page starts at the hero. */
export function HomeScroll() {
  useEffect(() => {
    // Capture phase, so this runs before next/link handles the click.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || link.target === "_blank" || link.origin !== window.location.origin) return;
      if (link.pathname !== window.location.pathname || !link.href.includes("#")) return;
      const target = document.getElementById(link.hash.slice(1) || "top");
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView();
      // Move keyboard focus along with the scroll, as a normal section link does.
      target.setAttribute("tabindex", "-1");
      target.style.outline = "none";
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick, { capture: true });

    // Wait for the page to finish loading. Switching restore back on any earlier
    // makes the browser jump to the old position after a refresh.
    let timer: number | undefined;
    const settle = () => {
      timer = window.setTimeout(() => {
        rememberPosition();
        dropHash();
      }, 300);
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });

    // Back can bring the page out of the browser's memory, where load does not fire again.
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) rememberPosition();
    };
    window.addEventListener("pagehide", forgetPosition);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("load", settle);
      window.removeEventListener("pagehide", forgetPosition);
      window.removeEventListener("pageshow", onPageShow);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
