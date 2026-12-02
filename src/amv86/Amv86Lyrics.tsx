import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { AMV86_LYRICS, type Amv86Lyric } from "./amv86Timeline";
import { getBeatImpulse } from "./Amv86RawEngine";

export const Amv86KineticLyrics: React.FC<{
  readonly sansFont: string;
  readonly serifFont: string;
  readonly isIgMode: boolean;
}> = ({ sansFont, serifFont, isIgMode }) => {
  const frame = useCurrentFrame();
  const beat = getBeatImpulse(frame);

  const active: Amv86Lyric | undefined = AMV86_LYRICS.find(
    (l) => frame >= l.fromFrame && frame < l.toFrame,
  );
  if (!active) return null;

  const local = frame - active.fromFrame;
  const dur = active.toFrame - active.fromFrame;

  const outOpacity = interpolate(local, [Math.max(8, dur - 6), dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1. IG MODE (Phase 1 / 2 / 4): Crisp editorial lyric strip cleanly positioned below the IG card!
  if (isIgMode) {
    const isRiser = active.style === "riser" || active.style === "build";
    const slideY = interpolate(local, [0, 9], [36, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });
    const glitchX =
      active.style === "riser" ? Math.sin(frame * 4.5) * 6 : 0;

    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            bottom: 158,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            opacity: outOpacity,
            transform: `translate3d(${glitchX}px, ${slideY}px, 0)`,
          }}
        >
          {/* Japanese Kanji Accent */}
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 6,
              color: isRiser ? "#f87171" : "#c084fc",
              textShadow: "0 2px 14px rgba(0,0,0,0.95)",
            }}
          >
            {active.kanji}
          </div>

          {/* Main Romaji Lyric */}
          <div
            style={{
              marginTop: 4,
              fontFamily: isRiser ? serifFont : sansFont,
              fontSize: isRiser ? 52 : 42,
              fontWeight: 900,
              letterSpacing: isRiser
                ? interpolate(local, [0, dur], [2, 10], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1.5,
              color: isRiser ? "#ffffff" : "#f8fafc",
              lineHeight: 1.12,
              WebkitTextStroke: "6px #050507",
              paintOrder: "stroke fill",
              textShadow: isRiser
                ? "0 0 28px rgba(220,38,38,0.85)"
                : "0 4px 18px rgba(0,0,0,0.95)",
            }}
          >
            {active.romaji}
          </div>

          {/* Poetic Indonesian Subtitle */}
          <div
            style={{
              marginTop: 6,
              padding: "4px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(9, 9, 14, 0.72)",
              fontFamily: sansFont,
              fontSize: 24,
              fontWeight: 700,
              color: "#cbd5e1",
            }}
          >
            {active.indo}
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // 2. FULL-SCREEN RAW DADDY CHORUS DROP & FINALE MODE!
  const isFinale = active.style === "finale";
  const words = active.romaji.split(" ");
  const isSplit = active.style === "drop_split";

  const barWidth = interpolate(local, [0, 14], [0, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Giant Translucent Outlined Kanji Background Accent */}
      <div
        style={{
          position: "absolute",
          bottom: 295,
          left: 24,
          right: 24,
          textAlign: "center",
          fontFamily: sansFont,
          fontSize: isFinale ? 64 : 88,
          fontWeight: 900,
          letterSpacing: 12,
          color: "rgba(192, 132, 252, 0.22)",
          WebkitTextStroke: "2px rgba(255, 255, 255, 0.26)",
          opacity: outOpacity,
          transform: `translateY(${interpolate(local, [0, dur], [18, -14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        {active.kanji}
      </div>

      {/* Main Kinetic RAW Typography Block (Safe above 165px bottom cinemascope bar!) */}
      <div
        style={{
          position: "absolute",
          bottom: 225,
          left: 48,
          right: 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: outOpacity,
          transform: `scale(${1 + beat * 0.045})`,
        }}
      >
        {/* Staggered Word-by-Word RAW Kinetic Slam */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "8px 18px",
            maxWidth: 960,
          }}
        >
          {words.map((word, idx) => {
            const wStart = idx * 3;
            const wp = interpolate(local, [wStart, wStart + 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.14, 1, 0.22, 1),
            });
            const wScale = interpolate(wp, [0, 0.65, 1], [1.65, 0.94, 1]);
            const wY = interpolate(wp, [0, 1], [isSplit && idx % 2 === 1 ? -45 : 48, 0]);
            const isHeroWord =
              idx === 0 || idx === words.length - 1 || word.length >= 8;

            return (
              <span
                key={`${word}-${idx}`}
                style={{
                  display: "inline-block",
                  fontFamily: isFinale ? serifFont : sansFont,
                  fontSize: isFinale ? 62 : 70,
                  fontWeight: 900,
                  lineHeight: 1.04,
                  letterSpacing: isFinale ? 5 : 2,
                  color: isFinale
                    ? "#ffffff"
                    : isHeroWord
                      ? "#ffffff"
                      : "#fca5a5",
                  opacity: wp,
                  transform: `translateY(${wY}px) scale(${wScale})`,
                  WebkitTextStroke: "10px #050507",
                  paintOrder: "stroke fill",
                  textShadow: isFinale
                    ? "0 0 32px rgba(192,132,252,0.85)"
                    : isHeroWord
                      ? "0 0 30px rgba(220,38,38,0.9)"
                      : "0 6px 20px rgba(0,0,0,0.95)",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Animated Crimson-to-Lilac Kinetic Slash Underline */}
        <div
          style={{
            marginTop: 14,
            width: barWidth,
            height: 5,
            borderRadius: 999,
            background:
              "linear-gradient(90deg, transparent, #dc2626, #ffffff, #c084fc, transparent)",
            boxShadow: "0 0 18px rgba(220,38,38,0.85)",
          }}
        />

        {/* Poetic Indonesian Translation Badge */}
        <div
          style={{
            marginTop: 12,
            padding: "8px 26px",
            borderRadius: 8,
            backgroundColor: "rgba(5, 5, 9, 0.82)",
            borderLeft: "5px solid #dc2626",
            borderRight: "5px solid #c084fc",
            fontFamily: sansFont,
            fontSize: 28,
            fontWeight: 800,
            color: "#f1f5f9",
            letterSpacing: 1,
          }}
        >
          {active.indo}
        </div>
      </div>
    </AbsoluteFill>
  );
};
