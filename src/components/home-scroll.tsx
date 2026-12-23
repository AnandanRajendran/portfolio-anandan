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

    // Once the page has settled, tidy an incoming /#section address.
    let timer: number | undefined;
    const settle = () => {
      timer = window.setTimeout(dropHash, 300);
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });

    rememberPosition();
    window.addEventListener("pagehide", forgetPosition);
    // Fires when Back brings the page out of the browser's memory.
    window.addEventListener("pageshow", rememberPosition);

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("load", settle);
      window.removeEventListener("pagehide", forgetPosition);
      window.removeEventListener("pageshow", rememberPosition);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
