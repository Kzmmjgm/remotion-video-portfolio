import React, { useMemo } from "react";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KYOANI_CAPTIONS } from "./kyoaniTimeline";

const EMERALD_WORDS = new Set(["violet", "evergarden", "kesukaanku", "juaranya", "bioskop"]);
const SAKURA_WORDS = new Set(["kyoto", "animation", "kyoani", "uji", "1981", "mahakarya", "sakura", "haruhi", "clannad", "hyouka", "kon", "silent", "voice"]);
const CYAN_WORDS = new Set(["sobatwibu", "gokil", "tenan", "sungkem", "mewek", "spill"]);

const clean = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/gi, "");

export const KyoAniCaptions: React.FC<{
  readonly fontFamily: string;
}> = ({ fontFamily }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: KYOANI_CAPTIONS,
        combineTokensWithinMilliseconds: 820,
      }),
    [],
  );

  let activeIdx = -1;
  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const nextStart = i + 1 < pages.length ? pages[i + 1].startMs : p.startMs + 2200;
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

  const opacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 155,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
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
          const key = clean(text);
          const isActive = currentTimeMs >= tok.fromMs && currentTimeMs <= tok.toMs + 90;

          let accent = "#fde047";
          let glow = "rgba(253, 224, 71, 0.72)";
          if (EMERALD_WORDS.has(key)) {
            accent = "#34d399";
            glow = "rgba(52, 211, 153, 0.85)";
          } else if (SAKURA_WORDS.has(key)) {
            accent = "#f9a8d4";
            glow = "rgba(249, 168, 212, 0.85)";
          } else if (CYAN_WORDS.has(key)) {
            accent = "#38bdf8";
            glow = "rgba(56, 189, 248, 0.85)";
          }

          const color = isActive ? accent : "#ffffff";

          return (
            <span
              key={`${activeIdx}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily,
                fontSize: isActive ? 62 : 56,
                fontWeight: 900,
                color,
                letterSpacing: -0.4,
                textTransform: "uppercase",
                WebkitTextStroke: "11px #090612",
                paintOrder: "stroke fill",
                textShadow: isActive
                  ? `0 8px 24px rgba(0,0,0,0.92), 0 0 26px ${glow}`
                  : "0 8px 20px rgba(0,0,0,0.9)",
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
