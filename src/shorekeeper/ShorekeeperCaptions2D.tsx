import React, { useMemo } from "react";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SK_CAPTIONS } from "./shorekeeperTimeline";

const CYAN_WORDS = new Set([
  "shorekeeper",
  "black",
  "shores",
  "tethys",
  "system",
  "stellarealm",
  "butterfly",
  "binary",
  "remnant",
  "sonoro",
  "spectro",
  "rectifier",
]);

const GOLD_WORDS = new Set([
  "wuthering",
  "waves",
  "rover",
  "supernal",
  "discernment",
  "crit",
  "250",
  "100",
  "stellar",
  "symphony",
  "sobatwibu",
  "lament",
]);

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/gi, "");

export const ShorekeeperCaptions2D: React.FC<{
  readonly fontFamily: string;
}> = ({ fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: SK_CAPTIONS,
        combineTokensWithinMilliseconds: 820,
      }),
    [],
  );

  let activeIdx = -1;
  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const nextStart =
      i + 1 < pages.length ? pages[i + 1].startMs : p.startMs + 2200;
    const endMs = Math.min(nextStart, p.startMs + 2200);
    if (currentTimeMs >= p.startMs && currentTimeMs < endMs) {
      activeIdx = i;
      break;
    }
  }

  if (activeIdx === -1) return null;

  const page = pages[activeIdx];
  const localFrame = Math.max(0, frame - (page.startMs / 1000) * fps);

  const popScale = interpolate(localFrame, [0, 5], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 170, stiffness: 250 }),
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 145,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        scale: `${popScale}`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "8px 15px",
          maxWidth: 936,
          textAlign: "center",
          lineHeight: 1.18,
        }}
      >
        {page.tokens.map((tok, idx) => {
          const text = tok.text.trim();
          if (!text) return null;
          const k = clean(text);
          const isActive =
            currentTimeMs >= tok.fromMs && currentTimeMs <= tok.toMs + 90;

          let accent = "#38bdf8";
          let glow = "rgba(56, 189, 248, 0.85)";
          if (GOLD_WORDS.has(k)) {
            accent = "#fde047";
            glow = "rgba(253, 224, 71, 0.85)";
          } else if (CYAN_WORDS.has(k)) {
            accent = "#38bdf8";
            glow = "rgba(56, 189, 248, 0.85)";
          }

          return (
            <span
              key={`${activeIdx}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily,
                fontSize: isActive ? 60 : 54,
                fontWeight: 900,
                color: isActive ? accent : "#ffffff",
                letterSpacing: -0.4,
                textTransform: "uppercase",
                WebkitTextStroke: "11px #030712",
                paintOrder: "stroke fill",
                textShadow: isActive
                  ? `0 8px 24px rgba(0,0,0,0.95), 0 0 26px ${glow}`
                  : "0 8px 20px rgba(0,0,0,0.92)",
                translate: isActive ? "0px -4px" : "0px 0px",
              }}
            >
              {text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
