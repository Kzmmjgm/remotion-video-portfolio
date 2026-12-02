import React, { useMemo } from "react";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { V2_CAPTIONS } from "./timelineData";

const HIGHLIGHT_KEYWORDS = new Set([
  "sobatwibu",
  "mushoku",
  "tensei",
  "rudeus",
  "greyrat",
  "roxy",
  "sylphie",
  "eris",
  "studio",
  "bind",
  "isekai",
  "sihir",
  "mantra",
  "kontroversi",
  "trauma",
  "dewasa",
  "brutal",
  "pelopor",
]);

const cleanWord = (w: string) =>
  w.toLowerCase().replace(/[^a-z0-9]/gi, "");

export const AnimeKaraokeCaptions: React.FC<{
  readonly fontFamily: string;
}> = ({ fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: V2_CAPTIONS,
        combineTokensWithinMilliseconds: 820,
      }),
    [],
  );

  // Find active caption page
  let activePageIndex = -1;
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const nextStart = i + 1 < pages.length ? pages[i + 1].startMs : page.startMs + 2200;
    const endMs = Math.min(nextStart, page.startMs + 2200);
    if (currentTimeMs >= page.startMs && currentTimeMs < endMs) {
      activePageIndex = i;
      break;
    }
  }

  if (activePageIndex === -1) {
    return null;
  }

  const activePage = pages[activePageIndex];
  const localFrame = Math.max(0, frame - (activePage.startMs / 1000) * fps);

  const popScale = interpolate(localFrame, [0, 5], [0.86, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 160, stiffness: 260 }),
  });

  const pageOpacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 165,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        opacity: pageOpacity,
        scale: `${popScale}`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "8px 16px",
          maxWidth: 936,
          textAlign: "center",
          lineHeight: 1.18,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isActive =
            currentTimeMs >= token.fromMs && currentTimeMs <= token.toMs + 90;
          const isKeyword = HIGHLIGHT_KEYWORDS.has(cleanWord(token.text));
          const tokenText = token.text.trim();
          if (!tokenText) return null;

          const color = isActive
            ? isKeyword
              ? "#38bdf8"
              : "#fde047"
            : isKeyword
              ? "#fef08a"
              : "#ffffff";

          return (
            <span
              key={`${activePageIndex}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily,
                fontSize: isActive ? 64 : 58,
                fontWeight: 900,
                color,
                letterSpacing: -0.5,
                textTransform: "uppercase",
                WebkitTextStroke: "12px #050814",
                paintOrder: "stroke fill",
                textShadow: isActive
                  ? `0 8px 26px rgba(0,0,0,0.95), 0 0 28px ${
                      isKeyword ? "rgba(56,189,248,0.85)" : "rgba(253,224,71,0.75)"
                    }`
                  : "0 8px 22px rgba(0,0,0,0.92)",
                translate: isActive ? "0px -5px" : "0px 0px",
              }}
            >
              {tokenText}
            </span>
          );
        })}
      </div>
    </div>
  );
};
