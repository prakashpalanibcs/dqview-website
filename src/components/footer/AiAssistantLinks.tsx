"use client";

import Image from "next/image";
import type { ReactElement } from "react";
import { pushAnalyticsEvent } from "@/lib/analytics";
import { AI_ASSISTANTS } from "@/lib/footer-links";

function trackAiClick(assistantKey: string): void {
  pushAnalyticsEvent("ai_explore_click", {
    ai_platform: assistantKey,
    page_path: window.location.pathname,
  });
}

/** Tiles that open an AI assistant with a question about deKorvai filled in. */
export default function AiAssistantLinks({ labelId }: { labelId: string }): ReactElement {
  return (
    <ul aria-labelledby={labelId} className="flex flex-wrap gap-2.5">
      {AI_ASSISTANTS.map((assistant) => (
        <li key={assistant.key}>
          <a
            href={assistant.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Ask ${assistant.name} about deKorvai`}
            onClick={() => trackAiClick(assistant.key)}
            className="flex size-12 items-center justify-center rounded-lg border border-gray-300 bg-slate-50 transition-[border-color,box-shadow] hover:border-accent hover:shadow-[0_6px_18px_rgba(139,92,246,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light"
          >
            <Image src={assistant.logoSrc} alt="" width={26} height={26} unoptimized />
            <span className="sr-only">Ask {assistant.name} about deKorvai (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
