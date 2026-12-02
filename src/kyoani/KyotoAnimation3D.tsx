import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadNotoJP } from "@remotion/google-fonts/NotoSansJP";
import { KyoAniCaptions } from "./KyoAniCaptions";
import {
  KYOANI_ACTS,
  KYOANI_CUES,
  KYOANI_VOICE_CLIPS,
} from "./kyoaniTimeline";
import { KyoAniWorldCanvas } from "./world3d/KyoAniWorldCanvas";
import { KyoAniWorldOverlays } from "./world3d/KyoAniWorldOverlays";

const { fontFamily: sansFont } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const { fontFamily: serifFont } = loadCinzel("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

const { fontFamily: jpFont } = loadNotoJP("normal", {
  weights: ["700"],
  subsets: ["japanese"],
  ignoreTooManyRequestsWarning: true,
});

export type KyoAni3DProps = {
  readonly tagline: string;
};

// Clean Piano + Strings BGM with smooth auto-ducking (NO noisy/harsh SFX!)
const DuckedKyoAniPianoBgm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  let isSpeaking = false;
  for (const clip of KYOANI_VOICE_CLIPS) {
    if (currentMs >= clip.startMs - 70 && currentMs <= clip.endMs + 50) {
      isSpeaking = true;
      break;
    }
  }

  const tragedyStart = KYOANI_ACTS[4].startFrame;
  const sunriseStart = KYOANI_CUES.comeback_sunrise;
  const isQuietTribute = frame >= tragedyStart && frame < sunriseStart;

  const env = interpolate(
    frame,
    [0, 1.2 * fps, durationInFrames - 2 * fps, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const level = isQuietTribute ? 0.13 : isSpeaking ? 0.2 : 0.32;

  return (
    <Audio
      name="BGM Piano KyoAni (Clean Auto-Duck)"
      src={staticFile("kyoani/audio/bgm-kyoani-piano.wav")}
      loop
      volume={env * level}
    />
  );
};

// Minimal Top Progress Bar + SobatWibu Watermark
const KyoAniTopHud: React.FC<{ readonly tagline: string }> = ({ tagline }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 42,
          left: 72,
          right: 72,
          height: 7,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.22)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: "linear-gradient(90deg, #f9a8d4, #fde047, #34d399)",
            boxShadow: "0 0 18px rgba(253,224,71,0.8)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 70,
          right: 72,
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(10, 7, 22, 0.72)",
          border: "2px solid rgba(253, 224, 71, 0.75)",
          fontFamily: sansFont,
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: 2,
          color: "#fde047",
          textTransform: "uppercase",
        }}
      >
        ✦ {tagline}
      </div>
    </AbsoluteFill>
  );
};

export const KyotoAnimation3D: React.FC<KyoAni3DProps> = ({ tagline }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070914" }}>
      {/* 100% REAL FULL-3D THREE.JS ARCHITECTURAL WORLD FLY-THROUGH */}
      <KyoAniWorldCanvas />

      {/* Clean Minimalist Floating Typography Overlays */}
      <KyoAniWorldOverlays
        sansFont={sansFont}
        serifFont={serifFont}
        jpFont={jpFont}
        tagline={tagline}
      />

      {/* Word-by-Word Karaoke Subtitles */}
      <KyoAniCaptions fontFamily={sansFont} />

      {/* Minimal Top HUD */}
      <KyoAniTopHud tagline={tagline} />

      {/* CLEAN AUDIO ONLY: Piano BGM + Medok Narrator (NO noisy SFX!) */}
      <Track key="kyoani-bgm" name="BGM Piano KyoAni">
        <DuckedKyoAniPianoBgm />
      </Track>

      <Track key="kyoani-vo" name="Narasi Cowok Medok (Dimas)">
        {KYOANI_VOICE_CLIPS.map((clip) => (
          <Audio
            key={clip.id}
            name={`VO ${clip.id} (${clip.tag})`}
            src={staticFile(clip.src)}
            from={clip.fromFrame}
            volume={1}
          />
        ))}
      </Track>
    </AbsoluteFill>
  );
};
