import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { KYOANI_ACTS, KYOANI_CUES } from "../kyoaniTimeline";

type OverlayProps = {
  readonly sansFont: string;
  readonly serifFont: string;
  readonly jpFont: string;
  readonly tagline: string;
};

// Minimalist floating editorial title (keeps the Full 3D world completely unobstructed!)
const FloatingHeading: React.FC<{
  readonly eyebrow: string;
  readonly title: string;
  readonly sub?: string;
  readonly eyebrowColor?: string;
  readonly sansFont: string;
  readonly serifFont: string;
  readonly top?: number;
}> = ({
  eyebrow,
  title,
  sub,
  eyebrowColor = "#fde047",
  sansFont,
  serifFont,
  top = 155,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, 12], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 72,
        right: 72,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        translate: `0px ${y}px`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: sansFont,
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: 6,
          color: eyebrowColor,
          textShadow: "0 4px 16px rgba(0,0,0,0.95)",
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: serifFont,
          fontSize: 78,
          fontWeight: 900,
          color: "#ffffff",
          lineHeight: 1.05,
          marginTop: 8,
          WebkitTextStroke: "8px #070512",
          paintOrder: "stroke fill",
          textShadow: "0 10px 30px rgba(0,0,0,0.85)",
        }}
      >
        {title}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: 10,
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 800,
            color: "#e2e8f0",
            WebkitTextStroke: "5px #070512",
            paintOrder: "stroke fill",
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
};

export const KyoAniWorldOverlays: React.FC<OverlayProps> = ({
  sansFont,
  serifFont,
  jpFont,
  tagline,
}) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Subtle cinema vignette for top/bottom text legibility over 3D */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,6,16,0.68) 0%, transparent 24%, transparent 72%, rgba(6,6,16,0.85) 100%)",
        }}
      />

      {/* ACT 1: Title Slam on cue */}
      <Sequence
        from={KYOANI_CUES.hook_title}
        durationInFrames={KYOANI_ACTS[0].endFrame - KYOANI_CUES.hook_title}
      >
        <FloatingHeading
          eyebrow="京都アニメーション"
          title="KYOTO ANIMATION"
          sub="★ KYOANI ★"
          eyebrowColor="#fbcfe8"
          sansFont={jpFont}
          serifFont={serifFont}
          top={165}
        />
      </Sequence>

      {/* ACT 2: Origin Label */}
      <Sequence
        from={KYOANI_ACTS[1].startFrame}
        durationInFrames={KYOANI_ACTS[1].durationInFrames}
      >
        <FloatingHeading
          eyebrow="1981 • UJI, KYOTO"
          title="BUKAN DI TOKYO"
          sub="Hideaki & Yoko Hatta"
          eyebrowColor="#fde047"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      {/* ACT 3 — Beat 1A: AIR */}
      <Sequence from={KYOANI_ACTS[2].startFrame} durationInFrames={46}>
        <FloatingHeading
          eyebrow="DETAIL SAKUGA KYOANI • 01"
          title="ANIMASI AIR"
          eyebrowColor="#38bdf8"
          sansFont={sansFont}
          serifFont={serifFont}
          top={155}
        />
      </Sequence>

      {/* ACT 3 — Beat 1B: CAHAYA */}
      <Sequence from={KYOANI_ACTS[2].startFrame + 46} durationInFrames={25}>
        <FloatingHeading
          eyebrow="DETAIL SAKUGA KYOANI • 02"
          title="CAHAYA"
          eyebrowColor="#fde047"
          sansFont={sansFont}
          serifFont={serifFont}
          top={155}
        />
      </Sequence>

      {/* ACT 3 — Beat 1C: RAMBUT */}
      <Sequence
        from={KYOANI_ACTS[2].startFrame + 71}
        durationInFrames={KYOANI_CUES.industry_dark - (KYOANI_ACTS[2].startFrame + 71)}
      >
        <FloatingHeading
          eyebrow="DETAIL SAKUGA KYOANI • 03"
          title="GERAK RAMBUT"
          sub="Halus Nggak Ngotak!"
          eyebrowColor="#fbbf24"
          sansFont={sansFont}
          serifFont={serifFont}
          top={155}
        />
      </Sequence>

      {/* ACT 3 — Beat 2: Cold Industry Pay-Per-Frame + Overtime */}
      <Sequence
        from={KYOANI_CUES.industry_dark}
        durationInFrames={KYOANI_CUES.kyoani_salary - KYOANI_CUES.industry_dark}
      >
        <FloatingHeading
          eyebrow="✕ INDUSTRI UMUM"
          title="BAYAR PER LEMBAR"
          sub="Tumpukan Frame • Lembur Brutal"
          eyebrowColor="#f87171"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      {/* ACT 3 — Beat 3A: Golden KyoAni Salaried Model */}
      <Sequence
        from={KYOANI_CUES.kyoani_salary}
        durationInFrames={1370 - KYOANI_CUES.kyoani_salary}
      >
        <FloatingHeading
          eyebrow="✦ MODEL KYOANI"
          title="GAJI TETAP"
          sub="Stabil Bulanan • Seperti Pegawai Kantoran"
          eyebrowColor="#fde047"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      {/* ACT 3 — Beat 3B: Sekolah Pelatihan Internal */}
      <Sequence
        from={1370}
        durationInFrames={KYOANI_CUES.masterpiece_punch - 1370}
      >
        <FloatingHeading
          eyebrow="✦ INVESTASI TALENTA"
          title="SEKOLAH ANIMATOR"
          sub="Dilatih Langsung Dari Nol!"
          eyebrowColor="#34d399"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      {/* ACT 3 — Beat 3C: Mahakarya Tenan */}
      <Sequence
        from={KYOANI_CUES.masterpiece_punch}
        durationInFrames={KYOANI_ACTS[2].endFrame - KYOANI_CUES.masterpiece_punch}
      >
        <FloatingHeading
          eyebrow="SENIMAN DIMANUSIAKAN"
          title="MAHAKARYA TENAN!"
          eyebrowColor="#fde047"
          sansFont={sansFont}
          serifFont={serifFont}
          top={155}
        />
      </Sequence>

      {/* ACT 4: Gallery Labels synced to camera flight */}
      <Sequence
        from={KYOANI_CUES.card_kon}
        durationInFrames={KYOANI_CUES.card_hyouka - KYOANI_CUES.card_kon}
      >
        <FloatingHeading
          eyebrow="2009 • SLICE OF LIFE"
          title="K-ON!"
          eyebrowColor="#fb923c"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      <Sequence
        from={KYOANI_CUES.card_hyouka}
        durationInFrames={KYOANI_CUES.card_silent - KYOANI_CUES.card_hyouka}
      >
        <FloatingHeading
          eyebrow="2012 • METAFORA VISUAL"
          title="HYOUKA"
          eyebrowColor="#38bdf8"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      <Sequence
        from={KYOANI_CUES.card_silent}
        durationInFrames={KYOANI_CUES.violet_spotlight - KYOANI_CUES.card_silent}
      >
        <FloatingHeading
          eyebrow="2016 • FILM EMPATI"
          title="A SILENT VOICE"
          eyebrowColor="#f472b6"
          sansFont={sansFont}
          serifFont={serifFont}
          top={150}
        />
      </Sequence>

      <Sequence
        from={KYOANI_CUES.violet_spotlight}
        durationInFrames={KYOANI_ACTS[3].endFrame - KYOANI_CUES.violet_spotlight}
      >
        <FloatingHeading
          eyebrow="★ ANIME KYOANI KESUKAANKU ★"
          title="VIOLET EVERGARDEN"
          sub="Visual Level Bioskop • 2018"
          eyebrowColor="#34d399"
          sansFont={sansFont}
          serifFont={serifFont}
          top={145}
        />
      </Sequence>

      {/* ACT 5A: In Memoriam */}
      <Sequence
        from={KYOANI_CUES.tragedy_2019}
        durationInFrames={KYOANI_CUES.comeback_sunrise - KYOANI_CUES.tragedy_2019}
      >
        <FloatingHeading
          eyebrow="IN MEMORIAM"
          title="18 JULI 2019"
          sub="Mengenang 36 Talenta Terbaik Studio 1"
          eyebrowColor="#fcd34d"
          sansFont={sansFont}
          serifFont={serifFont}
          top={165}
        />
      </Sequence>

      {/* ACT 5B: Sunrise Comeback */}
      <Sequence
        from={KYOANI_CUES.comeback_sunrise}
        durationInFrames={KYOANI_ACTS[4].endFrame - KYOANI_CUES.comeback_sunrise}
      >
        <FloatingHeading
          eyebrow="✦ KEBANGKITAN 2020 ✦"
          title="CAHAYA TAK PADAM"
          sub="Violet Evergarden: The Movie"
          eyebrowColor="#fef08a"
          sansFont={sansFont}
          serifFont={serifFont}
          top={155}
        />
      </Sequence>

      {/* ACT 6: Clean Closing Emblem + CTA */}
      <Sequence
        from={KYOANI_ACTS[5].startFrame}
        durationInFrames={KYOANI_ACTS[5].durationInFrames}
      >
        <FloatingHeading
          eyebrow="★ KYOTO ANIMATION LEGACY ★"
          title={tagline.toUpperCase()}
          sub={`#${tagline} • Spill Anime KyoAni Favoritmu!`}
          eyebrowColor="#6ee7b7"
          sansFont={sansFont}
          serifFont={serifFont}
          top={165}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
