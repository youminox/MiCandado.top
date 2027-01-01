"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CHAT_ENDPOINT } from "@/lib/chat-constants";

const AMAZON_HOST_RE = /(?:^|\.)amazon\.(?:es|com)$|(?:^|\.)amzn\.to$/i;

function getOrCreateVisitorId(): string {
  try {
    let vid = window.localStorage.getItem("micandado_visitor_id");
    if (!vid) {
      vid = `mcd-${Math.random().toString(36).slice(2, 10)}`;
      window.localStorage.setItem("micandado_visitor_id", vid);
    }
    return vid;
  } catch {
    return "micandado-visitor";
  }
}

function sendAmazonClickBeacon(targetUrl: string) {
  try {
    const pathname = window.location.pathname || "/";
    const slug = pathname.replace(/^\/+|\/+$/g, "") || "home";
    const payload = JSON.stringify({
      action: "track_click",
      category: "amazon",
      target_url: targetUrl,
      page_url: window.location.href,
      article_slug: slug,
      article_title: document.title || slug,
      visitor_id: getOrCreateVisitorId(),
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      const sent = navigator.sendBeacon(CHAT_ENDPOINT, blob);
      if (sent) return;
    }

    fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking telemetry: never interrupt navigation
  }
}

export default function ClientEffects() {
  const pathname = usePathname();

  // 1. Scroll reveal observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // 2. Global 0ms non-blocking Amazon click tracker across all links (buttons, cards, tables, selector, chat)
  useEffect(() => {
    const handleGlobalClick = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (!target || typeof target.closest !== "function") return;
      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;
      if (anchor.hasAttribute("data-skip-global-track")) return;

      try {
        const parsed = new URL(anchor.href);
        if (AMAZON_HOST_RE.test(parsed.hostname)) {
          sendAmazonClickBeacon(anchor.href);
        }
      } catch {
        // ignore invalid href
      }
    };

    document.addEventListener("click", handleGlobalClick, true);
    return () => document.removeEventListener("click", handleGlobalClick, true);
  }, []);

  return null;
}
