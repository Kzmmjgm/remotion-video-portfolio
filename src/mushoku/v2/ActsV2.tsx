import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeMagicLayer } from "./ThreeMagicScene";
import { V2_ACTS, V2_CUES } from "./timelineData";

type ActFonts = {
  readonly sansFont: string;
  readonly serifFont: string;
  readonly jpFont: string;
  readonly tagline: string;
};

// Utility deterministik untuk efek getar kamera anime saat impact
const getCameraShake = (localFrame: number, duration = 12, intensity = 16) => {
  if (localFrame < 0 || localFrame > duration) {
    return { x: 0, y: 0 };
  }
  const decay = 1 - localFrame / duration;
  return {
    x: Math.sin(localFrame * 2.9) * intensity * decay,
    y: Math.cos(localFrame * 3.7) * intensity * decay,
  };
};

// ============================================================================
// ACT 1: VIRAL HOOK + 3D ARCANE RINGS + ANIME TITLE SLAM
// ============================================================================
export const Act1HookV2: React.FC<ActFonts> = ({
  sansFont,
  serifFont,
  jpFont,
}) => {
  const frame = useCurrentFrame(); // local to Act 1 (starts at global frame 0)
  const { fps, durationInFrames } = useVideoConfig();

  const titleCue = V2_CUES.title_slam;
  const twistCue = V2_CUES.hook_twist;
  const studioCue = V2_CUES.hook_studio;

  // Impact shake at opening & at title slam
  const shakeOpen = getCameraShake(frame, 14, 18);
  const shakeTitle = getCameraShake(frame - titleCue, 14, 22);
  const shakeX = shakeOpen.x + shakeTitle.x;
  const shakeY = shakeOpen.y + shakeTitle.y;

  // Dramatic quick punch zoom at start, then slow epic drift, then slam zoom at title
  const bgScale = interpolate(
    frame,
    [0, 12, titleCue - 5, titleCue + 8, durationInFrames],
    [1.26, 1.08, 1.14, 1.05, 1.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Brief impact flash on hook & title slam
  const flashOpacity =
    interpolate(frame, [0, 3, 12], [0.55, 0.35, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [titleCue, titleCue + 3, titleCue + 14], [0, 0.65, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Dramatic red/amber tension tint during "kontroversi" twist
  const twistOpacity = interpolate(
    frame,
    [twistCue - 4, twistCue + 8, titleCue - 6, titleCue],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const studioBadgeOpacity = interpolate(
    frame,
    [studioCue, studioCue + 8, twistCue - 5, twistCue],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const titleScale = interpolate(frame, [titleCue, titleCue + 12], [1.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 140, stiffness: 220 }),
  });

  const titleOpacity = interpolate(frame, [titleCue, titleCue + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060914",
        translate: `${shakeX}px ${shakeY}px`,
      }}
    >
      <Img
        name="Act 1 Cliff Sunset"
        src={staticFile("mushoku/scene1-hook.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
          filter: `contrast(${1.06 + twistOpacity * 0.14}) saturate(${1.08 - twistOpacity * 0.3})`,
        }}
      />

      {/* Cinematic top/bottom shadow gradient */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,20,0.8) 0%, rgba(5,8,20,0.12) 32%, rgba(5,8,20,0.06) 55%, rgba(5,8,20,0.88) 92%, rgba(5,8,20,0.96) 100%)",
        }}
      />

      {/* Real 3D Three.js rotating golden arcane rings */}
      <ThreeMagicLayer mode="hook" opacity={0.92} />

      {/* Tension crimson vignette on twist beat */}
      <AbsoluteFill
        style={{
          opacity: twistOpacity * 0.45,
          background:
            "radial-gradient(circle at 50% 45%, transparent 30%, rgba(185, 28, 28, 0.85) 100%)",
        }}
      />

      {/* Beat 2 kinetic stamp: STUDIO BARU DIBANGUN */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: studioBadgeOpacity,
          scale: `${interpolate(frame, [studioCue, studioCue + 10], [0.82, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 170 }),
          })}`,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 6,
            color: "#38bdf8",
            textShadow: "0 4px 18px rgba(0,0,0,0.95)",
          }}
        >
          FAKTA GILA ANIME
        </div>
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.05,
            marginTop: 10,
            WebkitTextStroke: "8px #050814",
            paintOrder: "stroke fill",
            textShadow: "0 10px 30px rgba(0,0,0,0.9)",
          }}
        >
          1 STUDIO KHUSUS
          <br />
          DEMI 1 CERITA!
        </div>
      </div>

      {/* Beat 3 kinetic tension stamp: PENUH KONTROVERSI */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: twistOpacity,
          rotate: "-3deg",
        }}
      >
        <div
          style={{
            padding: "14px 36px",
            backgroundColor: "#dc2626",
            color: "#ffffff",
            fontFamily: sansFont,
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: 3,
            boxShadow: "0 12px 36px rgba(220,38,38,0.65)",
          }}
        >
          PENUH KONTROVERSI?!
        </div>
      </div>

      {/* Beat 4: EPIC ANIME TITLE SLAM */}
      <div
        style={{
          position: "absolute",
          top: 205,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: titleOpacity,
          scale: `${titleScale}`,
        }}
      >
        <div
          style={{
            fontFamily: jpFont,
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: 14,
            color: "#fde047",
            textShadow: "0 4px 24px rgba(0,0,0,0.95)",
            marginBottom: 8,
          }}
        >
          無職転生
        </div>
        <Interactive.Div
          name="V2 Anime Title"
          style={{
            fontFamily: serifFont,
            fontSize: 104,
            fontWeight: 900,
            letterSpacing: 4,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 0.98,
            WebkitTextStroke: "10px #060914",
            paintOrder: "stroke fill",
            textShadow: "0 12px 40px rgba(251,191,36,0.55)",
          }}
        >
          MUSHOKU
          <br />
          TENSEI
        </Interactive.Div>
        <div
          style={{
            marginTop: 18,
            width: interpolate(frame, [titleCue + 4, titleCue + 0.6 * fps], [0, 520], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            height: 6,
            background: "linear-gradient(90deg, transparent, #fbbf24, transparent)",
          }}
        />
      </div>

      {/* Impact flash */}
      <AbsoluteFill
        style={{
          backgroundColor: "#fef9c3",
          opacity: Math.min(0.75, flashOpacity),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 2: PREMIS — DARK RAINY PAST -> REALITY SLASH -> BRIGHT REBIRTH
// ============================================================================
const RAIN_DROPS = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 97) % 1080,
  yOffset: (i * 173) % 1920,
  len: 65 + (i % 4) * 28,
  speed: 44 + (i % 5) * 9,
}));

export const Act2RebirthV2: React.FC<ActFonts> = ({
  sansFont,
  serifFont,
  jpFont,
}) => {
  const frame = useCurrentFrame(); // local to Act 2
  const actStart = V2_ACTS[1].startFrame;
  const slashLocal = V2_CUES.rebirth_slash - actStart;
  const vowLocal = V2_CUES.vow - actStart;
  const { durationInFrames } = useVideoConfig();

  const isAfterSlash = frame >= slashLocal;
  const shake = getCameraShake(frame - slashLocal, 14, 24);

  // Before slash: cold monochrome gloomy past; After slash: vivid sunlit golden rebirth!
  const saturation = interpolate(
    frame,
    [slashLocal - 2, slashLocal + 8],
    [0.12, 1.18],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const brightness = interpolate(
    frame,
    [slashLocal - 2, slashLocal + 8],
    [0.58, 1.06],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Pan upward from rainy city street to sunlit fantasy window right at rebirth!
  const panY = interpolate(
    frame,
    [0, slashLocal, slashLocal + 28, durationInFrames],
    [85, 70, -45, -75],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const zoom = interpolate(
    frame,
    [0, slashLocal, slashLocal + 16, durationInFrames],
    [1.22, 1.24, 1.08, 1.16],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Diagonal white-gold reality slash beam
  const slashProgress = interpolate(
    frame,
    [slashLocal - 3, slashLocal + 4, slashLocal + 16],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const rainOpacity = interpolate(
    frame,
    [slashLocal - 4, slashLocal + 4],
    [0.75, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const vowOpacity = interpolate(frame, [vowLocal, vowLocal + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const vowScale = interpolate(frame, [vowLocal, vowLocal + 12], [1.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 160 }),
  });

  // Subtle glitch offset in dark past
  const glitchX =
    !isAfterSlash && frame % 19 === 0 ? 14 : !isAfterSlash && frame % 29 === 0 ? -12 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040711",
        translate: `${shake.x + glitchX}px ${shake.y}px`,
      }}
    >
      <Img
        name="Act 2 Reincarnation Portal"
        src={staticFile("mushoku/scene2-reincarnation.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${zoom}`,
          translate: `0px ${panY}px`,
          filter: `saturate(${saturation}) brightness(${brightness}) contrast(1.1)`,
        }}
      />

      {/* Animated Rain Streaks during Dark Past */}
      {rainOpacity > 0.01 ? (
        <AbsoluteFill style={{ opacity: rainOpacity, pointerEvents: "none" }}>
          {RAIN_DROPS.map((d, idx) => {
            const y = ((d.yOffset + frame * d.speed) % 2100) - 100;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: d.x,
                  top: y,
                  width: 3,
                  height: d.len,
                  background:
                    "linear-gradient(180deg, transparent, rgba(186,230,253,0.75))",
                  rotate: "10deg",
                }}
              />
            );
          })}
        </AbsoluteFill>
      ) : null}

      {/* Top/bottom readability scrim */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,7,18,0.82) 0%, transparent 28%, transparent 66%, rgba(4,7,18,0.92) 94%)",
        }}
      />

      {/* Top Kinetic Label: switches from MASA LALU (34 THN) -> REINKARNASI */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {!isAfterSlash ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: 8,
                color: "#94a3b8",
              }}
            >
              KEHIDUPAN PERTAMA
            </div>
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 92,
                fontWeight: 900,
                color: "#e2e8f0",
                WebkitTextStroke: "8px #020617",
                paintOrder: "stroke fill",
              }}
            >
              34 TAHUN • PENYESALAN
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              opacity: interpolate(frame, [slashLocal, slashLocal + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                fontFamily: jpFont,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: 10,
                color: "#7dd3fc",
                textShadow: "0 4px 18px rgba(0,0,0,0.95)",
              }}
            >
              転生 • REINKARNASI
            </div>
            <div
              style={{
                fontFamily: serifFont,
                fontSize: 90,
                fontWeight: 900,
                color: "#ffffff",
                textAlign: "center",
                WebkitTextStroke: "8px #050814",
                paintOrder: "stroke fill",
                textShadow: "0 8px 34px rgba(56,189,248,0.65)",
              }}
            >
              RUDEUS GREYRAT
            </div>
          </div>
        )}
      </div>

      {/* Vow Stamp ("HIDUP SERIUS!") right on cue */}
      {frame >= vowLocal ? (
        <div
          style={{
            position: "absolute",
            top: 430,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            opacity: vowOpacity,
            scale: `${vowScale}`,
          }}
        >
          <div
            style={{
              padding: "14px 40px",
              border: "5px solid #fde047",
              backgroundColor: "rgba(15, 23, 42, 0.72)",
              fontFamily: sansFont,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 4,
              color: "#fde047",
              rotate: "-2deg",
              boxShadow: "0 0 40px rgba(251, 191, 36, 0.5)",
            }}
          >
            ✦ HIDUP SERIUS ✦
          </div>
        </div>
      ) : null}

      {/* Diagonal White-Gold Reality Slash Beam */}
      {slashProgress > 0.01 ? (
        <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: -300,
              top: 860,
              width: 1800,
              height: 40 + slashProgress * 180,
              background:
                "linear-gradient(180deg, transparent, #38bdf8, #ffffff, #fde047, transparent)",
              rotate: "-26deg",
              opacity: slashProgress,
              boxShadow: "0 0 90px #ffffff",
            }}
          />
          <AbsoluteFill
            style={{
              backgroundColor: "#ffffff",
              opacity: slashProgress * 0.55,
            }}
          />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3: REAL 3D ARCANE MATRIX + DIEGETIC ANIME CALLOUTS (NO DARK BOXES!)
// ============================================================================
const DiegeticCallout: React.FC<{
  readonly label: string;
  readonly sub: string;
  readonly color: string;
  readonly top: number;
  readonly align: "left" | "right";
  readonly startLocal: number;
  readonly fontFamily: string;
}> = ({ label, sub, color, top, align, startLocal, fontFamily }) => {
  const frame = useCurrentFrame();
  const local = frame - startLocal;
  if (local < 0) return null;

  const lineWidth = interpolate(local, [0, 10], [0, 380], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const textOpacity = interpolate(local, [4, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: align === "left" ? 72 : undefined,
        right: align === "right" ? 72 : undefined,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "left" ? "flex-start" : "flex-end",
        opacity: textOpacity,
      }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 48,
          fontWeight: 900,
          color,
          letterSpacing: 1.5,
          WebkitTextStroke: "8px #050814",
          paintOrder: "stroke fill",
          textShadow: `0 0 24px ${color}`,
        }}
      >
        {label}
      </div>
      {/* Glowing vector HUD accent line */}
      <div
        style={{
          width: lineWidth,
          height: 5,
          marginTop: 6,
          marginBottom: 8,
          background:
            align === "left"
              ? `linear-gradient(90deg, ${color}, transparent)`
              : `linear-gradient(270deg, ${color}, transparent)`,
          boxShadow: `0 0 18px ${color}`,
        }}
      />
      <div
        style={{
          fontFamily,
          fontSize: 34,
          fontWeight: 800,
          color: "#f8fafc",
          WebkitTextStroke: "6px #050814",
          paintOrder: "stroke fill",
        }}
      >
        {sub}
      </div>
    </div>
  );
};

export const Act3Magic3DV2: React.FC<ActFonts> = ({ sansFont, serifFont }) => {
  const frame = useCurrentFrame();
  const actStart = V2_ACTS[2].startFrame;
  const worldStatsLocal = V2_CUES.world_stats - actStart;
  const { durationInFrames } = useVideoConfig();

  const shake = getCameraShake(frame, 12, 18);
  const bgScale = interpolate(frame, [0, 14, durationInFrames], [1.24, 1.07, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#040814",
        translate: `${shake.x}px ${shake.y}px`,
      }}
    >
      <Img
        name="Act 3 Magic Canyon"
        src={staticFile("mushoku/scene3-magic.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
          filter: "contrast(1.08) saturate(1.12)",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,8,20,0.78) 0%, rgba(4,8,20,0.12) 28%, rgba(4,8,20,0.1) 66%, rgba(4,8,20,0.92) 95%)",
        }}
      />

      {/* REAL 3D Three.js Intersecting Magic Circles + Pulsing Mana Core */}
      <ThreeMagicLayer mode="magic" opacity={0.94} />

      {/* Top Arcane Title */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 80,
          right: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: 7,
            color: "#38bdf8",
            textShadow: "0 4px 16px #000",
          }}
        >
          SISTEM KEKUATAN & DUNIA
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 6,
            WebkitTextStroke: "8px #050814",
            paintOrder: "stroke fill",
            textShadow: "0 0 32px rgba(56,189,248,0.65)",
          }}
        >
          DUNIA ENAM SISI
        </div>
      </div>

      {/* Diegetic Vector HUD Callouts — ZERO generic cards! */}
      <DiegeticCallout
        label="⚡ CHANTLESS"
        sub="Sihir Tanpa Mantra"
        color="#38bdf8"
        top={420}
        align="left"
        startLocal={14}
        fontFamily={sansFont}
      />

      <DiegeticCallout
        label="🌍 6 BENUA"
        sub="Bahasa & Politik Hidup"
        color="#fde047"
        top={1120}
        align="right"
        startLocal={worldStatsLocal}
        fontFamily={sansFont}
      />

      <DiegeticCallout
        label="⚔️ 3 ALIRAN PEDANG"
        sub="Sword • Water • North God"
        color="#f472b6"
        top={1310}
        align="left"
        startLocal={worldStatsLocal + 52}
        fontFamily={sansFont}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4: DIAGONAL ANIME MANGA CUT-IN PANELS (ROXY -> SYLPHIE -> ERIS)
// ============================================================================
const AnimeCutInStrip: React.FC<{
  readonly imagePath: string;
  readonly charName: string;
  readonly jpName: string;
  readonly role: string;
  readonly accent: string;
  readonly fromSide: "left" | "right";
  readonly top: number;
  readonly localFrame: number;
  readonly exitProgress: number;
  readonly sansFont: string;
  readonly jpFont: string;
}> = ({
  imagePath,
  charName,
  jpName,
  role,
  accent,
  fromSide,
  top,
  localFrame,
  exitProgress,
  sansFont,
  jpFont,
}) => {
  if (localFrame < 0) return null;

  const enterX = interpolate(
    localFrame,
    [0, 9],
    [fromSide === "left" ? -1150 : 1150, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.12, 1, 0.28, 1),
    },
  );
  const exitX =
    exitProgress * (fromSide === "left" ? -1200 : 1200);

  const imgZoom = interpolate(localFrame, [0, 90], [1.26, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slant = fromSide === "left" ? -4 : 4;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: -60,
        width: 1200,
        height: 365,
        translate: `${enterX + exitX}px 0px`,
        rotate: `${slant}deg`,
        overflow: "hidden",
        borderTop: `8px solid ${accent}`,
        borderBottom: `8px solid ${accent}`,
        boxShadow: `0 18px 50px rgba(0,0,0,0.85), 0 0 36px ${accent}`,
        backgroundColor: "#050814",
      }}
    >
      <Img
        name={`Cut-in ${charName}`}
        src={staticFile(imagePath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 35%",
          scale: `${imgZoom}`,
        }}
      />

      {/* Dramatic anime gradient side mask for crisp slanted name */}
      <AbsoluteFill
        style={{
          background:
            fromSide === "left"
              ? "linear-gradient(90deg, rgba(5,8,20,0.88) 0%, rgba(5,8,20,0.35) 38%, transparent 65%)"
              : "linear-gradient(270deg, rgba(5,8,20,0.88) 0%, rgba(5,8,20,0.35) 38%, transparent 65%)",
        }}
      />

      {/* Character Anime Title Callout */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: fromSide === "left" ? 115 : undefined,
          right: fromSide === "right" ? 115 : undefined,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: fromSide === "left" ? "flex-start" : "flex-end",
        }}
      >
        <div
          style={{
            fontFamily: jpFont,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: 6,
            color: accent,
            textShadow: "0 3px 14px #000",
          }}
        >
          {jpName}
        </div>
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 0.98,
            WebkitTextStroke: "8px #050814",
            paintOrder: "stroke fill",
          }}
        >
          {charName}
        </div>
        <div
          style={{
            marginTop: 8,
            padding: "6px 18px",
            backgroundColor: accent,
            color: "#050814",
            fontFamily: sansFont,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {role}
        </div>
      </div>
    </div>
  );
};

export const Act4CharactersV2: React.FC<ActFonts> = ({
  sansFont,
  serifFont,
  jpFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = V2_ACTS[3].startFrame;
  const roxyLocal = V2_CUES.cutin_roxy - actStart;
  const sylphieLocal = V2_CUES.cutin_sylphie - actStart;
  const erisLocal = V2_CUES.cutin_eris - actStart;
  const growthLocal = V2_CUES.growth_heart - actStart;
  const { durationInFrames } = useVideoConfig();

  // Impact shake whenever each character cut-in slams in!
  const s1 = getCameraShake(frame - roxyLocal, 9, 16);
  const s2 = getCameraShake(frame - sylphieLocal, 9, 16);
  const s3 = getCameraShake(frame - erisLocal, 9, 20);

  // Panels sweep away cleanly when the emotional "tumbuh dewasa" beat starts
  const exitProgress = interpolate(
    frame,
    [growthLocal - 4, growthLocal + 12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.55, 0, 0.85, 1),
    },
  );

  // Darken backdrop while cut-in strips stack, then open brightly to full sunlit party!
  const backdropDim = interpolate(
    frame,
    [roxyLocal - 2, roxyLocal + 6, growthLocal - 2, growthLocal + 14],
    [0.15, 0.65, 0.65, 0.08],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const bgScale = interpolate(
    frame,
    [0, growthLocal, durationInFrames],
    [1.04, 1.08, 1.15],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const growthTitleOpacity = interpolate(
    frame,
    [growthLocal + 6, growthLocal + 18],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#060a14",
        translate: `${s1.x + s2.x + s3.x}px ${s1.y + s2.y + s3.y}px`,
      }}
    >
      <Img
        name="Act 4 Party Hillside"
        src={staticFile("mushoku/scene4-characters.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
        }}
      />

      <AbsoluteFill
        style={{
          backgroundColor: `rgba(5, 8, 20, ${backdropDim})`,
        }}
      />

      {/* Top/Bottom cinema scrim */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,8,20,0.75) 0%, transparent 26%, transparent 68%, rgba(5,8,20,0.92) 95%)",
        }}
      />

      {/* 3 STACKED DIAGONAL ANIME MANGA CUT-IN PANELS! */}
      <AnimeCutInStrip
        imagePath="mushoku/v2/cutin-roxy.jpg"
        charName="ROXY"
        jpName="ロキシー"
        role="Guru Sihir Air"
        accent="#38bdf8"
        fromSide="left"
        top={230}
        localFrame={frame - roxyLocal}
        exitProgress={exitProgress}
        sansFont={sansFont}
        jpFont={jpFont}
      />

      <AnimeCutInStrip
        imagePath="mushoku/v2/cutin-sylphie.jpg"
        charName="SYLPHIE"
        jpName="シルフィ"
        role="Sahabat Setia"
        accent="#4ade80"
        fromSide="right"
        top={650}
        localFrame={frame - sylphieLocal}
        exitProgress={exitProgress}
        sansFont={sansFont}
        jpFont={jpFont}
      />

      <AnimeCutInStrip
        imagePath="mushoku/v2/cutin-eris.jpg"
        charName="ERIS"
        jpName="エリス"
        role="Pendekar Pedang"
        accent="#f87171"
        fromSide="left"
        top={1070}
        localFrame={frame - erisLocal}
        exitProgress={exitProgress}
        sansFont={sansFont}
        jpFont={jpFont}
      />

      {/* Emotional Reveal Headline after cut-ins clear */}
      <div
        style={{
          position: "absolute",
          top: 195,
          left: 72,
          right: 72,
          textAlign: "center",
          opacity: growthTitleOpacity,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 6,
            color: "#fde047",
            textShadow: "0 4px 18px #000",
          }}
        >
          JATUH • SALAH • BANGKIT
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.06,
            marginTop: 8,
            WebkitTextStroke: "8px #050814",
            paintOrder: "stroke fill",
            textShadow: "0 10px 30px rgba(0,0,0,0.85)",
          }}
        >
          TUMBUH DEWASA
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 5: ANCIENT FANTASY GRIMOIRE SCROLL (2012 PELOPOR -> STUDIO BIND)
// ============================================================================
export const Act5GrimoireV2: React.FC<ActFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = V2_ACTS[4].startFrame;
  const bindLocal = V2_CUES.grimoire_bind - actStart;
  const { durationInFrames } = useVideoConfig();

  const bgScale = interpolate(frame, [0, durationInFrames], [1.05, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Grimoire parchment unfurls smoothly in perspective
  const scrollScaleY = interpolate(frame, [0, 18], [0.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const scrollOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated timeline line drawing across the parchment
  const timelineWidth = interpolate(frame, [16, bindLocal + 25], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Crimson-gold wax seal slam on Studio Bind beat!
  const sealScale = interpolate(frame, [bindLocal, bindLocal + 12], [2.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 140, stiffness: 240 }),
  });
  const sealOpacity = interpolate(frame, [bindLocal, bindLocal + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shake = getCameraShake(frame - bindLocal, 10, 14);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09080f",
        translate: `${shake.x}px ${shake.y}px`,
      }}
    >
      <Img
        name="Act 5 Fantasy Kingdom"
        src={staticFile("mushoku/scene5-production.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(12,8,20,0.65) 0%, rgba(12,8,20,0.3) 35%, rgba(12,8,20,0.88) 92%)",
        }}
      />

      {/* ANCIENT FANTASY GRIMOIRE / PARCHMENT CARD */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 76,
          right: 76,
          opacity: scrollOpacity,
          scale: `1 ${scrollScaleY}`,
          transformOrigin: "center top",
        }}
      >
        <div
          style={{
            position: "relative",
            padding: "56px 48px",
            borderRadius: 14,
            background:
              "linear-gradient(155deg, rgba(250, 238, 212, 0.95) 0%, rgba(235, 214, 174, 0.95) 55%, rgba(217, 190, 144, 0.96) 100%)",
            border: "5px solid #926227",
            boxShadow:
              "0 28px 70px rgba(0,0,0,0.78), inset 0 0 55px rgba(120, 74, 24, 0.35)",
            color: "#2c1808",
          }}
        >
          {/* Inner ornate gold double frame */}
          <div
            style={{
              position: "absolute",
              inset: 14,
              border: "2px solid rgba(146, 98, 39, 0.55)",
              borderRadius: 8,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              fontFamily: serifFont,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 6,
              color: "#92400e",
              textAlign: "center",
            }}
          >
            ✦ ARSIP SEJARAH ISEKAI ✦
          </div>

          <div
            style={{
              fontFamily: serifFont,
              fontSize: 68,
              fontWeight: 900,
              color: "#1e1005",
              textAlign: "center",
              lineHeight: 1.08,
              marginTop: 14,
            }}
          >
            PELOPOR GENRE
          </div>

          {/* Animated Vintage Ink Timeline */}
          <div style={{ marginTop: 42, position: "relative" }}>
            <div
              style={{
                width: timelineWidth,
                maxWidth: "100%",
                height: 6,
                backgroundColor: "#92400e",
                borderRadius: 999,
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 22,
                gap: 18,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: serifFont,
                    fontSize: 54,
                    fontWeight: 900,
                    color: "#991b1b",
                  }}
                >
                  2012
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 30,
                    fontWeight: 800,
                    color: "#3f220d",
                    marginTop: 4,
                    lineHeight: 1.25,
                  }}
                >
                  Web Novel Rifujin na Magonote
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  textAlign: "right",
                  opacity: sealOpacity,
                }}
              >
                <div
                  style={{
                    fontFamily: serifFont,
                    fontSize: 54,
                    fontWeight: 900,
                    color: "#1d4ed8",
                  }}
                >
                  STUDIO BIND
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 30,
                    fontWeight: 800,
                    color: "#3f220d",
                    marginTop: 4,
                    lineHeight: 1.25,
                  }}
                >
                  Dibentuk Khusus • Animasi Bioskop
                </div>
              </div>
            </div>
          </div>

          {/* Wax Seal Stamp slamming down on Studio Bind cue */}
          {frame >= bindLocal ? (
            <div
              style={{
                marginTop: 36,
                display: "flex",
                justifyContent: "center",
                opacity: sealOpacity,
                scale: `${sealScale}`,
              }}
            >
              <div
                style={{
                  padding: "14px 36px",
                  borderRadius: 999,
                  backgroundColor: "#991b1b",
                  border: "4px solid #fde047",
                  color: "#fef3c7",
                  fontFamily: serifFont,
                  fontSize: 36,
                  fontWeight: 900,
                  letterSpacing: 3,
                  boxShadow: "0 10px 26px rgba(153, 27, 27, 0.55)",
                  rotate: "-2deg",
                }}
              >
                ★ STANDAR EMAS ISEKAI ★
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 6: STARRY 3D CRYSTAL EMBLEM & SOBATWIBU OUTRO
// ============================================================================
export const Act6OutroV2: React.FC<ActFonts> = ({
  sansFont,
  serifFont,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const actStart = V2_ACTS[5].startFrame;
  const ctaLocal = V2_CUES.outro_cta - actStart;
  const { durationInFrames } = useVideoConfig();

  const bgScale = interpolate(frame, [0, durationInFrames], [1.03, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const emblemScale = interpolate(frame, [10, 24], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 140, stiffness: 200 }),
  });
  const emblemOpacity = interpolate(frame, [8, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaPulse = 1 + 0.04 * Math.sin(frame * 0.22);
  const ctaOpacity = interpolate(frame, [ctaLocal, ctaLocal + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040712" }}>
      <Img
        name="Act 6 Starry Campfire"
        src={staticFile("mushoku/scene6-outro.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,7,18,0.74) 0%, rgba(4,7,18,0.18) 38%, rgba(4,7,18,0.22) 66%, rgba(4,7,18,0.92) 95%)",
        }}
      />

      {/* REAL 3D Spinning Golden Crystal Diamond & Halo */}
      <ThreeMagicLayer mode="outro" opacity={0.95} />

      {/* Hero SobatWibu Emblem floating right in front of the 3D crystal */}
      <div
        style={{
          position: "absolute",
          top: 290,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: emblemOpacity,
          scale: `${emblemScale}`,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 8,
            color: "#38bdf8",
            textShadow: "0 4px 20px #000",
          }}
        >
          WAJIB MASUK WATCHLIST
        </div>

        <Interactive.Div
          name="SobatWibu Emblem V2"
          style={{
            marginTop: 18,
            fontFamily: serifFont,
            fontSize: 112,
            fontWeight: 900,
            letterSpacing: 5,
            color: "#fde047",
            textTransform: "uppercase",
            WebkitTextStroke: "10px #050814",
            paintOrder: "stroke fill",
            textShadow:
              "0 0 50px rgba(251, 191, 36, 0.8), 0 12px 34px rgba(0,0,0,0.95)",
          }}
        >
          {tagline}
        </Interactive.Div>

        <div
          style={{
            marginTop: 14,
            fontFamily: sansFont,
            fontSize: 38,
            fontWeight: 800,
            color: "#f8fafc",
            WebkitTextStroke: "6px #050814",
            paintOrder: "stroke fill",
          }}
        >
          #{tagline} • Anime Explainer
        </div>
      </div>

      {/* Pulsing CTA Pill right above captions */}
      {frame >= ctaLocal ? (
        <div
          style={{
            position: "absolute",
            top: 720,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            opacity: ctaOpacity,
            scale: `${ctaPulse}`,
          }}
        >
          <div
            style={{
              padding: "16px 38px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #0284c7, #2563eb)",
              border: "3px solid #fde047",
              fontFamily: sansFont,
              fontSize: 38,
              fontWeight: 900,
              color: "#ffffff",
              boxShadow: "0 0 36px rgba(56, 189, 248, 0.7)",
            }}
          >
            💬 KOMEN ARC FAVORITMU!
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
