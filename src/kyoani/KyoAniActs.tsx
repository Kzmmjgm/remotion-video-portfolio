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
import { KyoAni3DStage } from "./KyoAni3DStage";
import { KYOANI_ACTS, KYOANI_CUES } from "./kyoaniTimeline";

type KyoAniFonts = {
  readonly sansFont: string;
  readonly serifFont: string;
  readonly jpFont: string;
  readonly tagline: string;
};

// ============================================================================
// ACT 1: UJI BRIDGE 3D GOLDEN HOUR + 3D APERTURE & SAKURA + TITLE REVEAL
// ============================================================================
export const Act1UjiHook: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
  jpFont,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const titleCue = KYOANI_CUES.hook_title;

  // Smooth 3D cinematic dolly-in
  const bgScale = interpolate(
    frame,
    [0, 18, titleCue, durationInFrames],
    [1.22, 1.07, 1.12, 1.18],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const questionOpacity = interpolate(
    frame,
    [KYOANI_CUES.hook_question, KYOANI_CUES.hook_question + 10, titleCue - 6, titleCue],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const titleOpacity = interpolate(frame, [titleCue, titleCue + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleScale = interpolate(frame, [titleCue, titleCue + 14], [1.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 160 }),
  });

  const flash = interpolate(
    frame,
    [titleCue, titleCue + 3, titleCue + 14],
    [0, 0.45, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0c0a18" }}>
      <Img
        name="3D Uji Bridge Golden Hour"
        src={staticFile("kyoani/uji-bridge-3d.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
        }}
      />

      {/* Cinematic warm dusk gradient scrim */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(12,10,28,0.78) 0%, rgba(12,10,28,0.12) 34%, rgba(12,10,28,0.08) 60%, rgba(10,8,22,0.92) 94%)",
        }}
      />

      {/* Real-time 3D brushed-gold film aperture rings + fluttering 3D sakura petals */}
      <KyoAni3DStage mode="uji-film" opacity={0.92} />

      {/* Beat 2: Hook Callout */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 76,
          right: 76,
          textAlign: "center",
          opacity: questionOpacity,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: 7,
            color: "#fbcfe8",
            textShadow: "0 4px 18px #000",
          }}
        >
          DI LUAR TOKYO • LEGENDA ANIME
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.06,
            marginTop: 12,
            WebkitTextStroke: "8px #0b0718",
            paintOrder: "stroke fill",
            textShadow: "0 10px 30px rgba(251,191,36,0.4)",
          }}
        >
          DEWA ANIMASI
          <br />
          JEPANG?
        </div>
      </div>

      {/* Beat 3: Editorial KyoAni Title Reveal */}
      <div
        style={{
          position: "absolute",
          top: 205,
          left: 64,
          right: 64,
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
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: 10,
            color: "#fbcfe8",
            textShadow: "0 4px 24px rgba(0,0,0,0.95)",
          }}
        >
          京都アニメーション
        </div>
        <Interactive.Div
          name="Kyoto Animation Title"
          style={{
            fontFamily: serifFont,
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.02,
            marginTop: 10,
            WebkitTextStroke: "9px #0b0718",
            paintOrder: "stroke fill",
            textShadow: "0 12px 38px rgba(251,191,36,0.6)",
          }}
        >
          KYOTO
          <br />
          ANIMATION
        </Interactive.Div>
        <div
          style={{
            marginTop: 18,
            padding: "8px 28px",
            borderRadius: 999,
            border: "3px solid #fde047",
            backgroundColor: "rgba(15, 10, 30, 0.72)",
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 5,
            color: "#fde047",
          }}
        >
          ★ KYOANI ★
        </div>
      </div>

      <AbsoluteFill
        style={{
          backgroundColor: "#fef3c7",
          opacity: flash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 2: 1981 UJI KYOTO — 3D SUNLIT STUDIO + 3D FLOATING HARUHI & CLANNAD
// ============================================================================
const Floating3DPoster: React.FC<{
  readonly src: string;
  readonly title: string;
  readonly year: string;
  readonly side: "left" | "right";
  readonly localFrame: number;
  readonly sansFont: string;
  readonly serifFont: string;
}> = ({ src, title, year, side, localFrame, sansFont, serifFont }) => {
  if (localFrame < 0) return null;

  const slideX = interpolate(
    localFrame,
    [0, 14],
    [side === "left" ? -520 : 520, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 165 }),
    },
  );
  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(localFrame * 0.08) * 10;

  return (
    <div
      style={{
        width: 410,
        opacity,
        translate: `${slideX}px ${floatY}px`,
        transform: `perspective(1100px) rotateY(${side === "left" ? 14 : -14}deg) rotateZ(${side === "left" ? -3 : 3}deg)`,
        borderRadius: 22,
        padding: 12,
        background:
          "linear-gradient(145deg, rgba(254, 243, 199, 0.92), rgba(245, 158, 11, 0.72))",
        boxShadow:
          "0 28px 65px rgba(0, 0, 0, 0.75), 0 0 36px rgba(251, 191, 36, 0.35)",
      }}
    >
      <div
        style={{
          borderRadius: 14,
          overflow: "hidden",
          position: "relative",
          height: 550,
          backgroundColor: "#0a0814",
        }}
      >
        <Img
          name={`Poster ${title}`}
          src={staticFile(src)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "28px 18px 18px",
            background:
              "linear-gradient(180deg, transparent 0%, rgba(10,7,20,0.92) 70%)",
          }}
        >
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 26,
              fontWeight: 900,
              color: "#fde047",
              letterSpacing: 3,
            }}
          >
            {year}
          </div>
          <div
            style={{
              fontFamily: serifFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Act2Origin1981: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[1].startFrame;
  const foundersLocal = KYOANI_CUES.founders - actStart;
  const breakoutLocal = KYOANI_CUES.haruhi_clannad - actStart;
  const { durationInFrames } = useVideoConfig();

  const bgScale = interpolate(frame, [0, durationInFrames], [1.05, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badgeOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const foundersOpacity = interpolate(
    frame,
    [foundersLocal, foundersLocal + 10, breakoutLocal - 6, breakoutLocal],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#120c08" }}>
      <Img
        name="3D Sunlit Kyoto Studio"
        src={staticFile("kyoani/studio-sunlit-3d.jpg")}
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
            "linear-gradient(180deg, rgba(16,10,6,0.8) 0%, rgba(16,10,6,0.22) 32%, rgba(16,10,6,0.18) 60%, rgba(10,6,4,0.92) 94%)",
        }}
      />

      {/* 3D Floating Translucent Animation Cel-Sheets */}
      <KyoAni3DStage mode="cel-sheets" opacity={0.85} />

      {/* Top Archival Origin Stamp */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: badgeOpacity,
        }}
      >
        <div
          style={{
            padding: "10px 30px",
            borderRadius: 999,
            backgroundColor: "rgba(245, 158, 11, 0.22)",
            border: "3px solid #fbbf24",
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 5,
            color: "#fde047",
          }}
        >
          1981 • UJI, KYOTO
        </div>

        <div
          style={{
            marginTop: 16,
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.05,
            WebkitTextStroke: "8px #140b05",
            paintOrder: "stroke fill",
          }}
        >
          BUKAN DI TOKYO!
        </div>
      </div>

      {/* Founders Callout */}
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: foundersOpacity,
        }}
      >
        <div
          style={{
            padding: "24px 38px",
            borderRadius: 24,
            backgroundColor: "rgba(22, 13, 8, 0.82)",
            border: "3px solid rgba(251, 191, 36, 0.7)",
            textAlign: "center",
            boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
          }}
        >
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 4,
              color: "#fbbf24",
            }}
          >
            PENDIRI KYOANI
          </div>
          <div
            style={{
              fontFamily: serifFont,
              fontSize: 54,
              fontWeight: 900,
              color: "#ffffff",
              marginTop: 8,
            }}
          >
            Hideaki & Yoko Hatta
          </div>
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 32,
              fontWeight: 700,
              color: "#fed7aa",
              marginTop: 8,
            }}
          >
            Mulai dari Studio Pewarnaan Kecil → Legenda Dunia
          </div>
        </div>
      </div>

      {/* 3D Floating Breakout Posters: Haruhi & Clannad */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Floating3DPoster
          src="kyoani/posters/haruhi.png"
          title="Haruhi Suzumiya"
          year="2006"
          side="left"
          localFrame={frame - breakoutLocal}
          sansFont={sansFont}
          serifFont={serifFont}
        />
        <Floating3DPoster
          src="kyoani/posters/clannad.jpg"
          title="CLANNAD"
          year="2007"
          side="right"
          localFrame={frame - (breakoutLocal + 28)}
          sansFont={sansFont}
          serifFont={serifFont}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3: RAHASIA ANIMASI "NGGAK NGOTAK" — 3D CONTRAST SPLIT (DARK -> GOLDEN)
// ============================================================================
export const Act3Philosophy: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[2].startFrame;
  const darkLocal = KYOANI_CUES.industry_dark - actStart;
  const salaryLocal = KYOANI_CUES.kyoani_salary - actStart;
  const punchLocal = KYOANI_CUES.masterpiece_punch - actStart;
  const { durationInFrames } = useVideoConfig();

  // Cold desaturated dark tint during "industri brutal", then golden warm bloom when KyoAni salary model hits!
  const isDarkPhase = frame >= darkLocal && frame < salaryLocal;
  const darkFactor = interpolate(
    frame,
    [darkLocal - 4, darkLocal + 6, salaryLocal - 4, salaryLocal + 10],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const bgScale = interpolate(frame, [0, durationInFrames], [1.14, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const salarySlide = interpolate(frame, [salaryLocal, salaryLocal + 14], [900, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 165 }),
  });

  const punchScale = interpolate(frame, [punchLocal, punchLocal + 12], [1.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 150 }),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a12" }}>
      <Img
        name="3D Studio Philosophy"
        src={staticFile("kyoani/studio-sunlit-3d.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
          filter: `saturate(${1.12 - darkFactor * 0.95}) brightness(${1.04 - darkFactor * 0.45}) contrast(${1.05 + darkFactor * 0.18})`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(10,8,16,0.82) 0%, rgba(10,8,16,0.2) 34%, rgba(10,8,16,0.22) 64%, rgba(10,8,16,0.94) 94%)",
        }}
      />

      <KyoAni3DStage mode="cel-sheets" opacity={0.8 - darkFactor * 0.4} />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 185,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 6,
            color: isDarkPhase ? "#f87171" : "#fde047",
            textShadow: "0 4px 18px #000",
          }}
        >
          {isDarkPhase ? "REALITA INDUSTRI UMUM" : "RAHASIA KUALITAS KYOANI"}
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.06,
            marginTop: 8,
            WebkitTextStroke: "8px #090612",
            paintOrder: "stroke fill",
          }}
        >
          {isDarkPhase ? "BAYAR PER LEMBAR" : "MANUSIAKAN SENIMAN"}
        </div>
      </div>

      {/* Contrast Comparison Panels Tilted in 3D Perspective */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 76,
          right: 76,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {/* Industry Brutal Card */}
        {frame >= darkLocal ? (
          <div
            style={{
              padding: "30px 36px",
              borderRadius: 24,
              backgroundColor: "rgba(15, 23, 42, 0.86)",
              borderLeft: "12px solid #ef4444",
              borderTop: "2px solid rgba(239,68,68,0.45)",
              transform: "perspective(1000px) rotateX(6deg) rotateY(-4deg)",
              opacity: frame >= salaryLocal ? 0.55 : 1,
              boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
            }}
          >
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 3,
                color: "#f87171",
              }}
            >
              ✕ MAYORITAS STUDIO LAIN
            </div>
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 44,
                fontWeight: 800,
                color: "#e2e8f0",
                marginTop: 8,
              }}
            >
              Freelance • Bayar Per Frame • Lembur Brutal
            </div>
          </div>
        ) : null}

        {/* KyoAni Salaried Model Card */}
        {frame >= salaryLocal ? (
          <div
            style={{
              padding: "34px 38px",
              borderRadius: 24,
              background:
                "linear-gradient(135deg, rgba(120, 53, 15, 0.88), rgba(30, 20, 12, 0.9))",
              borderLeft: "12px solid #fde047",
              border: "3px solid rgba(253, 224, 71, 0.85)",
              transform: "perspective(1000px) rotateX(-5deg) rotateY(4deg)",
              translate: `${salarySlide}px 0px`,
              boxShadow:
                "0 24px 60px rgba(0,0,0,0.75), 0 0 42px rgba(251,191,36,0.35)",
            }}
          >
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 3,
                color: "#fde047",
              }}
            >
              ✦ MODEL KYOTO ANIMATION
            </div>
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 46,
                fontWeight: 900,
                color: "#ffffff",
                marginTop: 8,
                lineHeight: 1.2,
              }}
            >
              Gaji Tetap Bulanan + Sekolah Animator Internal!
            </div>
          </div>
        ) : null}

        {/* Final Stamp */}
        {frame >= punchLocal ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: 12,
              scale: `${punchScale}`,
            }}
          >
            <div
              style={{
                padding: "16px 40px",
                borderRadius: 999,
                backgroundColor: "#fde047",
                color: "#1c1106",
                fontFamily: sansFont,
                fontSize: 42,
                fontWeight: 900,
                letterSpacing: 2,
                boxShadow: "0 0 45px rgba(253,224,71,0.7)",
                rotate: "-2deg",
              }}
            >
              HASILNYA? MAHAKARYA TENAN!
            </div>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4: 3D FLOATING GLASS GALLERY + HERO SPOTLIGHT VIOLET EVERGARDEN!
// ============================================================================
const GalleryShowcaseFrame: React.FC<{
  readonly src: string;
  readonly title: string;
  readonly year: string;
  readonly note: string;
  readonly accent: string;
  readonly localFrame: number;
  readonly isHero?: boolean;
  readonly sansFont: string;
  readonly serifFont: string;
}> = ({
  src,
  title,
  year,
  note,
  accent,
  localFrame,
  isHero = false,
  sansFont,
  serifFont,
}) => {
  const enterScale = interpolate(localFrame, [0, 12], [0.72, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 155 }),
  });
  const enterY = interpolate(localFrame, [0, 12], [140, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const tiltY = Math.sin(localFrame * 0.045) * (isHero ? 7 : 10);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        translate: `0px ${enterY}px`,
        scale: `${enterScale}`,
      }}
    >
      {isHero ? (
        <div
          style={{
            marginBottom: 20,
            padding: "10px 32px",
            borderRadius: 999,
            background: "linear-gradient(90deg, #059669, #10b981)",
            border: "3px solid #fde047",
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#fef9c3",
            boxShadow: "0 0 36px rgba(16, 185, 129, 0.75)",
          }}
        >
          ★ ANIME KYOANI KESUKAANKU ★
        </div>
      ) : null}

      <div
        style={{
          width: isHero ? 620 : 560,
          padding: 16,
          borderRadius: 28,
          background: isHero
            ? "linear-gradient(145deg, #fde047, #10b981, #fde047)"
            : `linear-gradient(145deg, ${accent}, rgba(255,255,255,0.45))`,
          transform: `perspective(1200px) rotateY(${tiltY}deg) rotateX(4deg)`,
          boxShadow: `0 34px 80px rgba(0,0,0,0.85), 0 0 55px ${accent}`,
        }}
      >
        <div
          style={{
            borderRadius: 18,
            overflow: "hidden",
            height: isHero ? 820 : 750,
            position: "relative",
            backgroundColor: "#060812",
          }}
        >
          <Img
            name={`Gallery ${title}`}
            src={staticFile(src)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              padding: "60px 28px 28px",
              background:
                "linear-gradient(180deg, transparent 0%, rgba(6,10,20,0.94) 68%)",
            }}
          >
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 30,
                fontWeight: 900,
                color: accent,
                letterSpacing: 4,
              }}
            >
              {year}
            </div>
            <div
              style={{
                fontFamily: serifFont,
                fontSize: isHero ? 56 : 52,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.06,
                marginTop: 4,
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 32,
                fontWeight: 700,
                color: "#e2e8f0",
                marginTop: 8,
              }}
            >
              {note}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Act4GalleryAndViolet: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[3].startFrame;

  const konStart = KYOANI_CUES.card_kon - actStart;
  const hyoukaStart = KYOANI_CUES.card_hyouka - actStart;
  const silentStart = KYOANI_CUES.card_silent - actStart;
  const violetStart = KYOANI_CUES.violet_spotlight - actStart;

  const isViolet = frame >= violetStart;

  // Pick active gallery item synced to narrator's exact speech!
  let active = {
    src: "kyoani/posters/kon.png",
    title: "K-ON!",
    year: "2009",
    note: "Mengubah genre Slice-of-Life selamanya",
    accent: "#fb923c",
    localFrame: Math.max(0, frame - konStart),
    isHero: false,
  };

  if (frame >= violetStart) {
    active = {
      src: "kyoani/posters/violet.png",
      title: "Violet Evergarden",
      year: "2018 • MASTERPIECE",
      note: "Visual Level Bioskop • Bikin Banjir Air Mata",
      accent: "#34d399",
      localFrame: frame - violetStart,
      isHero: true,
    };
  } else if (frame >= silentStart) {
    active = {
      src: "kyoani/posters/silent-voice.jpg",
      title: "A Silent Voice",
      year: "2016 • FILM",
      note: "Empati & Penebusan yang Bikin Mata Sembab",
      accent: "#f472b6",
      localFrame: frame - silentStart,
      isHero: false,
    };
  } else if (frame >= hyoukaStart) {
    active = {
      src: "kyoani/posters/hyouka.jpg",
      title: "Hyouka",
      year: "2012",
      note: "Metafora Visual & Misteri Paling Jenius",
      accent: "#38bdf8",
      localFrame: frame - hyoukaStart,
      isHero: false,
    };
  }

  // Smooth emerald glow flash when Violet Evergarden hits!
  const violetFlash = interpolate(
    frame,
    [violetStart, violetStart + 4, violetStart + 18],
    [0, 0.55, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        background: isViolet
          ? "radial-gradient(circle at 50% 42%, #064e3b 0%, #05161f 55%, #030712 100%)"
          : "radial-gradient(circle at 50% 35%, #1e1b3a 0%, #0b0a1c 65%, #050510 100%)",
      }}
    >
      {/* Blurred atmospheric reflection of the active poster behind the 3D gallery */}
      <Img
        name="Gallery Ambient Backdrop"
        src={staticFile(active.src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "blur(55px) brightness(0.36) saturate(1.3)",
          scale: "1.18",
        }}
      />

      {/* REAL 3D Rotating Faceted Emerald Brooch during Violet Evergarden Hero Spotlight! */}
      {isViolet ? (
        <KyoAni3DStage mode="violet-emerald" opacity={0.95} />
      ) : (
        <KyoAni3DStage mode="uji-film" opacity={0.55} />
      )}

      {/* Top Section Header */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 7,
            color: isViolet ? "#6ee7b7" : "#fde047",
            textShadow: "0 4px 18px #000",
          }}
        >
          {isViolet ? "✦ SPOTLIGHT UTAMA ✦" : "GALERI MAHAKARYA KYOANI"}
        </div>
      </div>

      {/* Centered 3D Floating Poster Frame */}
      <div
        style={{
          position: "absolute",
          top: isViolet ? 235 : 290,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <GalleryShowcaseFrame
          {...active}
          sansFont={sansFont}
          serifFont={serifFont}
        />
      </div>

      <AbsoluteFill
        style={{
          backgroundColor: "#6ee7b7",
          opacity: violetFlash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 5: TRAGEDI 18 JULI 2019 & KEBANGKITAN — FULL REAL-TIME 3D LANTERNS!
// ============================================================================
export const Act5TragedyAndSunrise: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[4].startFrame;
  const tragedyLocal = KYOANI_CUES.tragedy_2019 - actStart;
  const comebackLocal = KYOANI_CUES.comeback_sunrise - actStart;

  const sunriseProgress = interpolate(
    frame,
    [comebackLocal - 8, comebackLocal + 55],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const memorialOpacity = interpolate(
    frame,
    [tragedyLocal, tragedyLocal + 16, comebackLocal - 12, comebackLocal],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const comebackOpacity = interpolate(
    frame,
    [comebackLocal + 6, comebackLocal + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #050816 0%, #0f172a 55%, #1e1b2e 100%)",
      }}
    >
      {/* 3D Uji Bridge transitioning smoothly from solemn twilight night -> warm golden sunrise */}
      <Img
        name="Act 5 Night to Sunrise Bridge"
        src={staticFile("kyoani/uji-bridge-3d.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${interpolate(frame, [0, 750], [1.06, 1.15], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
          filter: `brightness(${0.28 + sunriseProgress * 0.65}) saturate(${0.55 + sunriseProgress * 0.65})`,
        }}
      />

      {/* Solemn deep twilight scrim fading into radiant golden sunrise */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,9,24,0.88) 0%, rgba(12,16,38,0.62) 45%, rgba(6,8,20,0.92) 95%)",
          opacity: 1 - sunriseProgress * 0.65,
        }}
      />

      <AbsoluteFill
        style={{
          opacity: sunriseProgress * 0.55,
          background:
            "radial-gradient(circle at 50% 58%, rgba(253,224,71,0.72) 0%, rgba(217,119,6,0.35) 45%, transparent 78%)",
          mixBlendMode: "screen",
        }}
      />

      {/* PURE REAL-TIME 3D SCENE: Glowing Golden Orbs, Lantern Lights & 34 Sakura Petals Ascending */}
      <KyoAni3DStage
        mode="lanterns-sunrise"
        opacity={0.92}
        blendScreen
        sunriseProgress={sunriseProgress}
      />

      {/* Respectful In Memoriam Tribute (July 18, 2019) */}
      <div
        style={{
          position: "absolute",
          top: 260,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: memorialOpacity,
        }}
      >
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 38,
            fontWeight: 700,
            letterSpacing: 8,
            color: "#fcd34d",
          }}
        >
          IN MEMORIAM
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 84,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 14,
            textShadow: "0 8px 32px rgba(0,0,0,0.9)",
          }}
        >
          18 JULI 2019
        </div>
        <div
          style={{
            marginTop: 20,
            width: 240,
            height: 3,
            background:
              "linear-gradient(90deg, transparent, #fde68a, transparent)",
          }}
        />
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 40,
            fontWeight: 700,
            color: "#e2e8f0",
            marginTop: 22,
            lineHeight: 1.35,
            textShadow: "0 4px 18px rgba(0,0,0,0.95)",
          }}
        >
          Mengenang 36 Talenta Terbaik Studio 1
        </div>
      </div>

      {/* Hopeful Sunrise Comeback: Violet Evergarden The Movie */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          opacity: comebackOpacity,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 6,
            color: "#fef08a",
            textShadow: "0 4px 18px rgba(0,0,0,0.9)",
          }}
        >
          ✦ KEBANGKITAN 2020 ✦
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 74,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 10,
            lineHeight: 1.08,
            WebkitTextStroke: "7px #1a0d04",
            paintOrder: "stroke fill",
          }}
        >
          CAHAYA TAK PERNAH PADAM
        </div>
        <div
          style={{
            marginTop: 34,
            width: 390,
            height: 520,
            padding: 10,
            borderRadius: 22,
            background: "linear-gradient(145deg, #fde047, #34d399)",
            boxShadow:
              "0 28px 70px rgba(0,0,0,0.75), 0 0 50px rgba(253,224,71,0.5)",
          }}
        >
          <Img
            name="Violet Evergarden Comeback"
            src={staticFile("kyoani/posters/violet.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: 14,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 6: CLOSING — 3D UJI BRIDGE + 3D EMERALD CRYSTAL + SOBATWIBU CTA
// ============================================================================
export const Act6ClosingKyoAni: React.FC<KyoAniFonts> = ({
  sansFont,
  serifFont,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const actStart = KYOANI_ACTS[5].startFrame;
  const ctaLocal = KYOANI_CUES.outro_cta - actStart;
  const { durationInFrames } = useVideoConfig();

  const bgScale = interpolate(frame, [0, durationInFrames], [1.05, 1.16], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const emblemScale = interpolate(frame, [8, 22], [0.65, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 150 }),
  });
  const ctaPulse = 1 + 0.04 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill style={{ backgroundColor: "#090714" }}>
      <Img
        name="3D Uji Bridge Outro"
        src={staticFile("kyoani/uji-bridge-3d.jpg")}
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
            "linear-gradient(180deg, rgba(10,7,22,0.76) 0%, rgba(10,7,22,0.18) 38%, rgba(10,7,22,0.22) 66%, rgba(8,6,18,0.92) 94%)",
        }}
      />

      {/* Real-time 3D Faceted Emerald Brooch Homage */}
      <KyoAni3DStage mode="violet-emerald" opacity={0.94} />

      <div
        style={{
          position: "absolute",
          top: 235,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          scale: `${emblemScale}`,
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 900,
            letterSpacing: 7,
            color: "#6ee7b7",
            textShadow: "0 4px 18px #000",
          }}
        >
          ★ KYOTO ANIMATION LEGACY ★
        </div>

        <Interactive.Div
          name="SobatWibu KyoAni Emblem"
          style={{
            marginTop: 18,
            fontFamily: serifFont,
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: 4,
            color: "#fde047",
            textTransform: "uppercase",
            WebkitTextStroke: "10px #0a0714",
            paintOrder: "stroke fill",
            textShadow:
              "0 0 50px rgba(251, 191, 36, 0.78), 0 12px 34px rgba(0,0,0,0.95)",
          }}
        >
          {tagline}
        </Interactive.Div>

        <div
          style={{
            marginTop: 12,
            fontFamily: sansFont,
            fontSize: 36,
            fontWeight: 800,
            color: "#f8fafc",
            WebkitTextStroke: "6px #0a0714",
            paintOrder: "stroke fill",
          }}
        >
          #{tagline} • Violet Evergarden Supporter 💚
        </div>
      </div>

      {frame >= ctaLocal ? (
        <div
          style={{
            position: "absolute",
            top: 660,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            scale: `${ctaPulse}`,
          }}
        >
          <div
            style={{
              padding: "18px 40px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #059669, #0284c7)",
              border: "3px solid #fde047",
              fontFamily: sansFont,
              fontSize: 38,
              fontWeight: 900,
              color: "#ffffff",
              boxShadow: "0 0 38px rgba(52, 211, 153, 0.72)",
            }}
          >
            💬 SPILL ANIME KYOANI FAVORITMU!
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
