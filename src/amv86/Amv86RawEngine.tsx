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
  AMV86_BEATS,
  type Amv86Shot,
} from "./amv86Timeline";

// ============================================================================
// BEAT IMPULSE CALCULATOR (0..1 exponential decay on every 78/156 BPM beat!)
// ============================================================================
export const getBeatImpulse = (globalFrame: number): number => {
  let maxImp = 0;
  for (let i = 0; i < AMV86_BEATS.length; i++) {
    const b = AMV86_BEATS[i];
    const diff = globalFrame - b.frame;
    if (diff >= 0 && diff <= 11) {
      const val = b.strength * Math.exp(-diff * 0.36);
      if (val > maxImp) maxImp = val;
    }
  }
  return maxImp;
};

// ============================================================================
// AE-STYLE 3x3 MIRRORED MOTION TILE (Zero black borders on hard zoom/spin/whip!)
// ============================================================================
const MotionTileImage: React.FC<{
  readonly src: string;
  readonly objectPos: string;
  readonly filter?: string;
  readonly mirrorEdges?: boolean;
}> = ({ src, objectPos, filter, mirrorEdges = true }) => {
  const imgUrl = staticFile(src);

  if (!mirrorEdges) {
    return (
      <Img
        src={imgUrl}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: objectPos,
          filter,
        }}
      />
    );
  }

  // 3x3 mirrored grid so scale < 1 or aggressive whip-pan wraps seamlessly like AE Motion Tile!
  const offsets: ReadonlyArray<{ dx: number; dy: number; sx: number; sy: number }> = [
    { dx: -100, dy: -100, sx: -1, sy: -1 },
    { dx: 0, dy: -100, sx: 1, sy: -1 },
    { dx: 100, dy: -100, sx: -1, sy: -1 },
    { dx: -100, dy: 0, sx: -1, sy: 1 },
    { dx: 0, dy: 0, sx: 1, sy: 1 },
    { dx: 100, dy: 0, sx: -1, sy: 1 },
    { dx: -100, dy: 100, sx: -1, sy: -1 },
    { dx: 0, dy: 100, sx: 1, sy: -1 },
    { dx: 100, dy: 100, sx: -1, sy: -1 },
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {offsets.map((o, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: `${o.dx}%`,
            top: `${o.dy}%`,
            width: "100%",
            height: "100%",
            transform: `scale(${o.sx}, ${o.sy})`,
          }}
        >
          <Img
            src={imgUrl}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: objectPos,
              filter,
            }}
          />
        </div>
      ))}
    </div>
  );
};

// ============================================================================
// HEAVY TRANSITION SHOT RENDERER (RAW / DADDY AFTER-EFFECTS GRAPH CURVES)
// ============================================================================
export const HeavyTransitionShot: React.FC<{
  readonly shot: Amv86Shot;
  readonly globalFrame: number;
  readonly isFullScreen: boolean;
}> = ({ shot, globalFrame, isFullScreen }) => {
  const local = globalFrame - shot.fromFrame;
  const dur = shot.durationInFrames;
  const beat = getBeatImpulse(globalFrame);

  // Sharp AE speed-graph easing (fast slam, silky settle!)
  const graphEase = Easing.bezier(0.12, 1, 0.22, 1);
  const exitEase = Easing.bezier(0.76, 0, 0.92, 0.35);

  const inP = interpolate(local, [0, 11], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: graphEase,
  });
  const outP = interpolate(local, [Math.max(12, dur - 6), dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: exitEase,
  });

  // Base continuous Ken Burns drift + beat zoom punch
  const driftScale = interpolate(local, [0, dur], [1.04, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beatZoom = isFullScreen ? beat * 0.065 : beat * 0.03;

  // Deterministic pseudo-random camera shake on kicks/snares
  const shakeAmp = isFullScreen ? beat * 16 : beat * 5;
  const shakeX = Math.sin(globalFrame * 2.7 + 1.3) * shakeAmp;
  const shakeY = Math.cos(globalFrame * 3.1 + 0.7) * shakeAmp;

  // Compute Heavy Transition transforms per shot.transition
  let tx = 0;
  let ty = 0;
  let scale = driftScale + beatZoom;
  let rotZ = 0;
  let rotY = 0;
  let rotX = 0;
  let blurPx = 0;
  let useMirror = isFullScreen;

  switch (shot.fx) {
    case "shatter_drop": {
      scale = interpolate(inP, [0, 0.55, 1], [2.15, 0.88, 1.06]) + beatZoom;
      rotZ = interpolate(inP, [0, 1], [-16, 0]);
      blurPx = interpolate(inP, [0, 0.35, 1], [14, 3, 0]);
      break;
    }
    case "whip_left": {
      tx = interpolate(inP, [0, 1], [680, 0]) - outP * 260;
      rotZ = interpolate(inP, [0, 1], [8, 0]);
      blurPx = interpolate(inP, [0, 0.4, 1], [16, 3, 0]) + outP * 8;
      break;
    }
    case "whip_right": {
      tx = interpolate(inP, [0, 1], [-680, 0]) + outP * 260;
      rotZ = interpolate(inP, [0, 1], [-8, 0]);
      blurPx = interpolate(inP, [0, 0.4, 1], [16, 3, 0]) + outP * 8;
      break;
    }
    case "whip_up": {
      ty = interpolate(inP, [0, 1], [720, 0]) - outP * 240;
      scale = interpolate(inP, [0, 1], [1.24, 1.05]) + beatZoom;
      blurPx = interpolate(inP, [0, 0.4, 1], [14, 2, 0]) + outP * 7;
      break;
    }
    case "zoom_out_tile": {
      // Iconic RAW Motion-Tile Zoom-Out Bounce!
      scale = interpolate(inP, [0, 0.45, 1], [1.95, 0.76, 1.05]) + beatZoom;
      rotZ = interpolate(inP, [0, 0.5, 1], [12, -4, 0]);
      blurPx = interpolate(inP, [0, 0.3, 1], [10, 2, 0]);
      useMirror = true;
      break;
    }
    case "zoom_punch_in": {
      scale = interpolate(inP, [0, 1], [0.74, 1.12]) + beatZoom + outP * 0.42;
      blurPx = interpolate(inP, [0, 0.35, 1], [9, 1, 0]) + outP * 8;
      useMirror = true;
      break;
    }
    case "spin_3d_left": {
      rotZ = interpolate(inP, [0, 1], [-32, 0]) + outP * 14;
      rotY = interpolate(inP, [0, 1], [38, 0]);
      scale = interpolate(inP, [0, 0.5, 1], [0.78, 1.14, 1.06]) + beatZoom;
      blurPx = interpolate(inP, [0, 0.35, 1], [12, 2, 0]);
      useMirror = true;
      break;
    }
    case "spin_3d_right": {
      rotZ = interpolate(inP, [0, 1], [32, 0]) - outP * 14;
      rotY = interpolate(inP, [0, 1], [-38, 0]);
      scale = interpolate(inP, [0, 0.5, 1], [0.78, 1.14, 1.06]) + beatZoom;
      blurPx = interpolate(inP, [0, 0.35, 1], [12, 2, 0]);
      useMirror = true;
      break;
    }
    case "spin_snap": {
      rotZ = interpolate(inP, [0, 1], [24, 0]);
      scale = interpolate(inP, [0, 1], [1.45, 1.08]) + beatZoom;
      blurPx = interpolate(inP, [0, 0.4, 1], [10, 0, 0]);
      break;
    }
    case "card_flip_y": {
      rotY = interpolate(inP, [0, 1], [68, 0]);
      scale = interpolate(inP, [0, 1], [1.22, 1.06]);
      break;
    }
    case "card_flip_x": {
      rotX = interpolate(inP, [0, 1], [-58, 0]);
      scale = interpolate(inP, [0, 1], [1.22, 1.06]);
      break;
    }
    case "slow_bloom": {
      scale = interpolate(local, [0, dur], [1.14, 1.03], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      useMirror = false;
      break;
    }
    case "zoom_in":
    case "zoom_to_ig":
    case "clean_fade":
    default: {
      scale = driftScale + beatZoom;
      useMirror = false;
      break;
    }
  }

  // Handle special ep23-shot-01 black pillarbox crop cleanly
  if (shot.img.includes("ep23-shot-01")) {
    scale *= 1.32;
  }

  // RAW Impact Frame Logic (Frames 0-1 high-contrast Crimson/B&W Manga Impact!)
  const isCrimsonImpactFrame =
    (shot.impact === "crimson_impact" || shot.impact === "crimson_hit") &&
    local >= 0 &&
    local <= 2;
  const isWhiteFlash =
    (shot.impact === "white_flash" ||
      shot.impact === "crimson_impact" ||
      shot.impact === "soft_flash" ||
      shot.impact === "buildup_flash") &&
    local >= 0 &&
    local <= 7;
  const flashOpacity = isWhiteFlash
    ? interpolate(local, [0, 1, 7], [shot.impact === "soft_flash" ? 0.55 : 0.85, 0.72, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // RGB Chromatic Split intensity
  const rgbShift =
    shot.impact === "rgb_heavy"
      ? interpolate(local, [0, 10], [22, 5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }) + beat * 12
      : shot.impact === "rgb_punch" || isFullScreen
        ? beat * 10
        : 0;

  const baseFilter = isCrimsonImpactFrame
    ? "grayscale(1) contrast(2.6) brightness(1.15)"
    : blurPx > 0.5
      ? `blur(${blurPx.toFixed(1)}px) contrast(1.1) saturate(1.18)`
      : "contrast(1.08) saturate(1.15)";

  // SHUTTER SLICE TRANSITION: 4 vertical strips slamming in from alternating Y directions!
  if (shot.fx === "shutter_slice" && local < 14) {
    const strips = [0, 1, 2, 3];
    return (
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070709" }}>
        {strips.map((sIdx) => {
          const sp = interpolate(local, [sIdx * 1.5, sIdx * 1.5 + 9], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: graphEase,
          });
          const dir = sIdx % 2 === 0 ? -1 : 1;
          const stripY = interpolate(sp, [0, 1], [dir * 520, 0]);
          const leftPct = sIdx * 25;
          return (
            <div
              key={sIdx}
              style={{
                position: "absolute",
                inset: 0,
                clipPath: `inset(0% ${100 - (leftPct + 25)}% 0% ${leftPct}%)`,
                transform: `translate3d(${shakeX}px, ${stripY + shakeY}px, 0) scale(${scale})`,
              }}
            >
              <MotionTileImage
                src={shot.img}
                objectPos={shot.objectPos}
                filter={baseFilter}
                mirrorEdges
              />
              {/* Razor crimson edge divider during slice motion */}
              <div
                style={{
                  position: "absolute",
                  left: `${leftPct}%`,
                  top: 0,
                  bottom: 0,
                  width: 4,
                  backgroundColor: "#dc2626",
                  opacity: 1 - sp,
                  boxShadow: "0 0 18px #dc2626",
                }}
              />
            </div>
          );
        })}
        {flashOpacity > 0 ? (
          <AbsoluteFill
            style={{
              backgroundColor: isCrimsonImpactFrame ? "#dc2626" : "#ffffff",
              opacity: flashOpacity,
              mixBlendMode: isCrimsonImpactFrame ? "multiply" : "screen",
            }}
          />
        ) : null}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: "#070709",
        perspective: "1300px",
      }}
    >
      {/* Main Transformed Layer (with 3x3 AE Motion Tile Mirror Edges!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx + shakeX}px, ${ty + shakeY}px, 0) rotateZ(${rotZ}deg) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`,
        }}
      >
        <MotionTileImage
          src={shot.img}
          objectPos={shot.objectPos}
          filter={baseFilter}
          mirrorEdges={useMirror}
        />
      </div>

      {/* RGB Chromatic Aberration Split Ghost Layers on Heavy Beat Hits */}
      {rgbShift > 2.5 ? (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.min(0.45, rgbShift / 36),
              mixBlendMode: "screen",
              transform: `translate3d(${tx + shakeX + rgbShift}px, ${ty + shakeY}px, 0) rotateZ(${rotZ}deg) scale(${scale})`,
              filter: "sepia(1) hue-rotate(-55deg) saturate(5)",
              pointerEvents: "none",
            }}
          >
            <MotionTileImage
              src={shot.img}
              objectPos={shot.objectPos}
              mirrorEdges={false}
            />
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.min(0.4, rgbShift / 40),
              mixBlendMode: "screen",
              transform: `translate3d(${tx + shakeX - rgbShift}px, ${ty + shakeY}px, 0) rotateZ(${rotZ}deg) scale(${scale})`,
              filter: "sepia(1) hue-rotate(165deg) saturate(5)",
              pointerEvents: "none",
            }}
          >
            <MotionTileImage
              src={shot.img}
              objectPos={shot.objectPos}
              mirrorEdges={false}
            />
          </div>
        </>
      ) : null}

      {/* Crimson Impact Tint on 2-frame RAW Manga Flash */}
      {isCrimsonImpactFrame ? (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle, rgba(220,38,38,0.55) 0%, rgba(127,29,29,0.85) 100%)",
            mixBlendMode: "multiply",
            pointerEvents: "none",
          }}
        />
      ) : null}

      {/* Sharp White Impact Flash */}
      {flashOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#ffffff",
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// FLOATING LILAC & RED SPIDER LILY (LYCORIS) PETALS + PARA-RAID HUD OVERLAY
// ============================================================================
export const RawAtmosphereAndHud: React.FC<{
  readonly sansFont: string;
  readonly isDrop: boolean;
  readonly shotLabel: string;
  readonly shotSublabel: string;
  readonly tagline: string;
}> = ({ sansFont, isDrop, shotLabel, shotSublabel, tagline }) => {
  const frame = useCurrentFrame();
  const beat = getBeatImpulse(frame);

  // 14 floating Lilac (#c084fc) & Red Spider Lily (#ef4444) petals
  const petals = Array.from({ length: 14 }, (_, i) => {
    const speed = 3.2 + (i % 4) * 1.4 + (isDrop ? 2.8 : 0);
    const x = ((i * 197 + frame * (1.8 + (i % 3))) % 1240) - 80;
    const y = ((i * 263 + frame * speed) % 2100) - 90;
    const rot = frame * (3 + (i % 5)) + i * 47;
    const isLilac = i % 2 === 0;
    const size = 14 + (i % 3) * 7;
    return { x, y, rot, isLilac, size };
  });

  // 14-bar beat-reactive audio spectrum visualizer
  const eqBars = Array.from({ length: 14 }, (_, i) => {
    const wave = 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.24 + i * 0.65));
    const h = 10 + (isDrop ? 58 : 26) * wave * (0.45 + beat * 0.9);
    return h;
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Floating Lilac & Crimson Lycoris Petals (Pure Vector SVG — zero compositing box artifacts!) */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {petals.map((p, i) => (
          <g
            key={i}
            transform={`translate(${p.x}, ${p.y}) rotate(${p.rot})`}
            opacity={isDrop ? 0.82 : 0.52}
          >
            <path
              d={`M 0 ${-p.size * 0.45} C ${p.size * 0.65} ${-p.size * 0.45}, ${p.size * 0.75} ${p.size * 0.35}, 0 ${p.size * 0.55} C ${-p.size * 0.75} ${p.size * 0.35}, ${-p.size * 0.65} ${-p.size * 0.45}, 0 ${-p.size * 0.45} Z`}
              fill={p.isLilac ? "#c084fc" : "#ef4444"}
            />
          </g>
        ))}
      </svg>

      {/* RAW Drop Cinemascope Letterbox + Editorial Telemetry Strips */}
      {isDrop ? (
        <>
          {/* Top Crimson-Accented Cinemascope Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 155,
              backgroundColor: "#050507",
              borderBottom: "3px solid #dc2626",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 44px 20px",
              fontFamily: sansFont,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: 5,
                  color: "#dc2626",
                }}
              >
                ● PARA-RAID // ACTIVE SYNC
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  letterSpacing: 3,
                  color: "#ffffff",
                  marginTop: 2,
                }}
              >
                {shotLabel}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 4,
                  color: "#c084fc",
                }}
              >
                ♪ LilaS • 156 BPM
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 900,
                  letterSpacing: 3,
                  color: "#94a3b8",
                  marginTop: 2,
                }}
              >
                {tagline.toUpperCase()}
              </div>
            </div>
          </div>

          {/* Bottom Cinemascope Bar with Beat-Reactive Audio Visualizer */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 165,
              backgroundColor: "#050507",
              borderTop: "3px solid rgba(192,132,252,0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 44px",
              fontFamily: sansFont,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: 4,
                  color: "#94a3b8",
                }}
              >
                86 -EIGHTY SIX- // EP.23
              </div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  letterSpacing: 3,
                  color: "#f8fafc",
                  marginTop: 2,
                }}
              >
                {shotSublabel}
              </div>
            </div>

            {/* Live Beat-Reactive Spectrum Bars */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 6,
                height: 68,
              }}
            >
              {eqBars.map((h, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 8,
                    height: h,
                    borderRadius: 3,
                    background:
                      idx % 2 === 0
                        ? "linear-gradient(180deg, #ef4444, #991b1b)"
                        : "linear-gradient(180deg, #e879f9, #9333ea)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Subtle Corner Tactical Crosshairs inside viewport */}
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0, opacity: 0.55 }}
          >
            <path d="M 44 210 L 44 185 L 70 185" stroke="#ffffff" strokeWidth="3" fill="none" />
            <path d="M 1036 210 L 1036 185 L 1010 185" stroke="#ffffff" strokeWidth="3" fill="none" />
            <path d="M 44 1700 L 44 1725 L 70 1725" stroke="#ffffff" strokeWidth="3" fill="none" />
            <path d="M 1036 1700 L 1036 1725 L 1010 1725" stroke="#ffffff" strokeWidth="3" fill="none" />
          </svg>
        </>
      ) : null}

      {/* Subtle Halftone Scanline Film Texture */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)",
          opacity: 0.65,
        }}
      />
    </AbsoluteFill>
  );
};
