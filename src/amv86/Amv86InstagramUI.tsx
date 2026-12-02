import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  AMV86_DROP_FRAME,
  AMV86_OUTRO_FRAME,
  type Amv86Shot,
} from "./amv86Timeline";
import { getBeatImpulse, HeavyTransitionShot } from "./Amv86RawEngine";

// ============================================================================
// ALIVE DARK-MODE INSTAGRAM UI SHELL (RAW / DADDY ANIME EDIT SIGNATURE!)
// ============================================================================
export const Amv86InstagramShell: React.FC<{
  readonly shot: Amv86Shot;
  readonly shotIndex: number;
  readonly username: string;
  readonly sansFont: string;
  readonly serifFont: string;
}> = ({ shot, shotIndex, username, sansFont, serifFont }) => {
  const frame = useCurrentFrame();
  const beat = getBeatImpulse(frame);
  const local = frame - shot.fromFrame;

  const isFlipPhase = shot.phase === "ig_flip";
  const isOutroPhase = shot.phase === "ig_outro";

  // 1. Card 3D Perspective Entry / Flip / Shatter-Out into Full-Screen Drop!
  const dropZoomOut = interpolate(
    frame,
    [AMV86_DROP_FRAME - 10, AMV86_DROP_FRAME],
    [1, 2.2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.7, 0, 1, 0.4),
    },
  );
  const outroReturnScale = interpolate(
    frame,
    [AMV86_OUTRO_FRAME, AMV86_OUTRO_FRAME + 16],
    [1.45, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  // Heavy 3D Instagram Card Flip during Phase 2 (`ig_flip`)
  const flipY = isFlipPhase
    ? interpolate(local, [0, 12], [shotIndex % 2 === 0 ? 52 : -52, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.14, 1, 0.24, 1),
      })
    : 0;
  const flipX = isFlipPhase
    ? interpolate(local, [0, 12], [-18, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.14, 1, 0.24, 1),
      })
    : 0;

  const cardScale =
    (isOutroPhase ? outroReturnScale : dropZoomOut) +
    (isFlipPhase ? beat * 0.045 : beat * 0.015);

  // 2. Like Heart Burst on Beat 4 (shot c02: frame ~92)
  const likeTriggerFrame = 92;
  const isLiked = frame >= likeTriggerFrame;
  const likePop = interpolate(
    frame,
    [likeTriggerFrame, likeTriggerFrame + 5, likeTriggerFrame + 16],
    [0, 1.38, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const heartBeatScale = isLiked ? 1 + beat * 0.22 : 1;

  // Animated Like Counter: 86 -> 86,420
  const likeCount = isOutroPhase
    ? 86420
    : isLiked
      ? Math.round(
          interpolate(frame, [likeTriggerFrame, AMV86_DROP_FRAME], [86, 86420], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        )
      : 86;

  // Spinning Audio Reel Disc
  const discRot = frame * 4.2;

  // Carousel Dot Index (0..6)
  const activeDot = Math.min(6, shotIndex % 7);

  // Pop-in Live Comment on Phase 1/2/4
  const commentText = isOutroPhase
    ? { user: "lena_milize", text: "Finally... I caught up to you. ❤️" }
    : isFlipPhase
      ? { user: "undertaker_86", text: "Let's go, Handler One. // 86" }
      : { user: "spearhead_squad", text: "We won't forget. Never. 🥀" };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050508",
        perspective: "1500px",
        overflow: "hidden",
      }}
    >
      {/* RAW Dark Editorial Halftone Background Behind IG Card */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "radial-gradient(rgba(220,38,38,0.18) 1.5px, transparent 1.5px), radial-gradient(rgba(192,132,252,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
          backgroundPosition: `${frame * 0.8}px ${frame * 0.4}px, ${17 - frame * 0.5}px ${17 + frame * 0.6}px`,
        }}
      />

      {/* Giant Kinetic Watermark Behind IG Card */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: -20,
          right: -20,
          fontFamily: serifFont,
          fontSize: 220,
          fontWeight: 900,
          letterSpacing: 16,
          color: "rgba(220, 38, 38, 0.08)",
          textAlign: "center",
          lineHeight: 0.85,
          pointerEvents: "none",
        }}
      >
        EIGHTY-SIX
      </div>

      {/* Top Authentic Mobile Status Bar + IG Nav */}
      <div
        style={{
          position: "absolute",
          top: 42,
          left: 52,
          right: 52,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: sansFont,
          color: "#f8fafc",
          opacity: 0.9,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>
          21:50
        </div>
        <div
          style={{
            padding: "6px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(220,38,38,0.18)",
            border: "1.5px solid rgba(220,38,38,0.65)",
            fontSize: 20,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#fca5a5",
          }}
        >
          ● REELS // RAW EDIT
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 22, fontWeight: 800 }}>
          <span>5G</span>
          <div
            style={{
              width: 38,
              height: 18,
              borderRadius: 5,
              border: "2px solid #f8fafc",
              padding: 2,
              display: "flex",
            }}
          >
            <div style={{ width: "86%", height: "100%", backgroundColor: "#dc2626", borderRadius: 2 }} />
          </div>
        </div>
      </div>

      {/* CENTERPIECE: 3D PERSPECTIVE INSTAGRAM POST CARD */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
          borderRadius: 34,
          backgroundColor: "#0e0e13",
          border: isFlipPhase
            ? "3px solid #dc2626"
            : "2px solid rgba(255,255,255,0.14)",
          boxShadow: isFlipPhase
            ? "0 28px 90px rgba(220, 38, 38, 0.45), 0 0 40px rgba(192,132,252,0.28)"
            : "0 26px 80px rgba(0, 0, 0, 0.85)",
          overflow: "hidden",
          transform: `scale(${cardScale}) rotateY(${flipY}deg) rotateX(${flipX}deg)`,
          fontFamily: sansFont,
        }}
      >
        {/* IG Post Header (Avatar + Verified Username + Sector 86 Geotag) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "22px 26px",
            backgroundColor: "#111118",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* Instagram Gradient Story Ring around Undertaker Emblem */}
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                padding: 4,
                background:
                  "linear-gradient(45deg, #f59e0b, #dc2626, #c084fc)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                  backgroundColor: "#09090b",
                  border: "3px solid #111118",
                }}
              >
                <Img
                  src={staticFile("amv-86/undertaker-emblem.png")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: "#ffffff",
                  }}
                >
                  {username}
                </span>
                {/* Blue Verified Checkmark SVG */}
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="11" fill="#38bdf8" />
                  <path
                    d="M 7.5 12.2 L 10.6 15.2 L 16.8 8.8"
                    stroke="#ffffff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: "#a1a1aa",
                  marginTop: 2,
                }}
              >
                San Magnolia • Sector 86 • ♪ LilaS
              </div>
            </div>
          </div>

          {/* 3-dot Menu Icon */}
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map((d) => (
              <div
                key={d}
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: "#e4e4e7",
                }}
              />
            ))}
          </div>
        </div>

        {/* IG 4:5 MEDIA VIEWPORT (Hosts Live HeavyTransitionShot!) */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 920,
            overflow: "hidden",
            backgroundColor: "#050507",
          }}
        >
          <HeavyTransitionShot
            shot={shot}
            globalFrame={frame}
            isFullScreen={false}
          />

          {/* Top-Right IG Carousel Slide Pill */}
          <div
            style={{
              position: "absolute",
              top: 22,
              right: 22,
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(9, 9, 11, 0.78)",
              border: "1.5px solid rgba(255,255,255,0.22)",
              fontSize: 20,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: 1,
            }}
          >
            {isOutroPhase ? "86 / 86" : `${activeDot + 1} / 7`}
          </div>

          {/* Bottom-Left Tag Pill inside IG Photo */}
          <div
            style={{
              position: "absolute",
              bottom: 22,
              left: 22,
              padding: "8px 18px",
              borderRadius: 10,
              backgroundColor: "rgba(9, 9, 11, 0.8)",
              borderLeft: "4px solid #dc2626",
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: 2,
              color: "#f8fafc",
            }}
          >
            {shot.label}
          </div>

          {/* DOUBLE-TAP EXPLODING CRIMSON HEART BURST */}
          {likePop > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <svg
                width="240"
                height="240"
                viewBox="0 0 24 24"
                style={{
                  transform: `scale(${likePop})`,
                  filter: "drop-shadow(0 0 36px rgba(220,38,38,0.95))",
                }}
              >
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="#ef4444"
                />
              </svg>
            </div>
          ) : null}
        </div>

        {/* IG Action Bar (Like / Comment / Share / Carousel Dots / Bookmark + Spinning Disc) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 26px 12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
            {/* Heart Icon */}
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              style={{ transform: `scale(${heartBeatScale})` }}
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill={isLiked ? "#ef4444" : "none"}
                stroke={isLiked ? "#ef4444" : "#ffffff"}
                strokeWidth="2"
              />
            </svg>
            {/* Comment Bubble */}
            <svg width="40" height="40" viewBox="0 0 24 24">
              <path
                d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </svg>
            {/* Share Plane */}
            <svg width="40" height="40" viewBox="0 0 24 24">
              <path
                d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Carousel Pagination Dots */}
          <div style={{ display: "flex", gap: 8 }}>
            {[0, 1, 2, 3, 4, 5, 6].map((dot) => (
              <div
                key={dot}
                style={{
                  width: dot === activeDot ? 22 : 9,
                  height: 9,
                  borderRadius: 999,
                  backgroundColor:
                    dot === activeDot ? "#dc2626" : "rgba(255,255,255,0.28)",
                }}
              />
            ))}
          </div>

          {/* Bookmark + Spinning Audio Disc */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="38" height="38" viewBox="0 0 24 24">
              <path
                d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                fill={isOutroPhase ? "#ffffff" : "none"}
                stroke="#ffffff"
                strokeWidth="2"
              />
            </svg>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                border: "3px solid #c084fc",
                overflow: "hidden",
                transform: `rotate(${discRot}deg)`,
              }}
            >
              <Img
                src={staticFile("amv-86/kv3.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>

        {/* Likes Count, Caption & Live Comment Bar */}
        <div style={{ padding: "4px 26px 26px" }}>
          <div style={{ fontSize: 25, fontWeight: 900, color: "#ffffff" }}>
            {likeCount.toLocaleString("en-US")} likes{" "}
            {isOutroPhase ? (
              <span style={{ color: "#c084fc", marginLeft: 12 }}>• Saved ✓</span>
            ) : null}
          </div>
          <div
            style={{
              fontSize: 23,
              color: "#e4e4e7",
              marginTop: 6,
              lineHeight: 1.35,
            }}
          >
            <span style={{ fontWeight: 900, color: "#ffffff" }}>
              {username}{" "}
            </span>
            <span>
              &ldquo;Ima, aeta sora de.&rdquo;{" "}
              <span style={{ color: "#f87171", fontWeight: 700 }}>
                #86eightysix #LilaS #rawedit
              </span>
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              padding: "10px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(255,255,255,0.05)",
              fontSize: 21,
              color: "#d4d4d8",
              display: "flex",
              gap: 10,
            }}
          >
            <span style={{ fontWeight: 900, color: "#c084fc" }}>
              @{commentText.user}
            </span>
            <span>{commentText.text}</span>
          </div>
        </div>
      </div>

      {/* Bottom Audio Pill Bar (IG Reels Style) */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "center",
          fontFamily: sansFont,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(18, 18, 26, 0.9)",
            border: "1.5px solid rgba(192,132,252,0.5)",
            color: "#f8fafc",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1,
          }}
        >
          <span style={{ color: "#dc2626" }}>♪</span>
          <span>LilaS — SawanoHiroyuki[nZk], honoka takahashi</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
