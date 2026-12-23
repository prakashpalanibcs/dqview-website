"use client";

import type { ReactElement } from "react";
import LogoTileLink from "@/components/footer/LogoTileLink";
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
          <LogoTileLink
            href={assistant.href}
            logoSrc={assistant.logoSrc}
            label={`Ask ${assistant.name} about deKorvai`}
            onClick={() => trackAiClick(assistant.key)}
          />
        </li>
      ))}
    </ul>
  );
}
