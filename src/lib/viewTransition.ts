"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void | Promise<void>) => {
    finished: Promise<void>;
  };
};

export function useViewTransitionNavigate() {
  const router = useRouter();

  return useCallback(
    (href: string) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const doc = document as DocumentWithVT;

      if (reduced || typeof doc.startViewTransition !== "function") {
        router.push(href);
        return;
      }

      doc.startViewTransition(() => {
        router.push(href);
      });
    },
    [router]
  );
}

export function navigateWithTransition(href: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as DocumentWithVT;

  if (reduced || typeof doc.startViewTransition !== "function") {
    window.location.assign(href);
    return;
  }

  doc.startViewTransition(() => {
    window.location.assign(href);
  });
}
