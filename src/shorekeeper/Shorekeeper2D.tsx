import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import {
  Act1ShorekeeperReveal,
  Act2TethysLore,
  Act3PianoAndRover,
  Act4KitMotion2D,
  Act5BuildGuide2D,
  Act6ShorekeeperOutro,
} from "./ShorekeeperActs2D";
import { ShorekeeperCaptions2D } from "./ShorekeeperCaptions2D";
import { SK_ACTS, SK_VOICE_CLIPS } from "./shorekeeperTimeline";

const { fontFamily: sansFont } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const { fontFamily: serifFont } = loadCinzel("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

export type Shorekeeper2DProps = {
  readonly tagline: string;
};

// Clean Auto-Ducking Astral Piano BGM (ZERO noisy/harsh SFX!)
const DuckedShorekeeperBgm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  let isSpeaking = false;
  for (const clip of SK_VOICE_CLIPS) {
    if (currentMs >= clip.startMs - 70 && currentMs <= clip.endMs + 50) {
      isSpeaking = true;
      break;
    }
  }

  const env = interpolate(
    frame,
    [0, 1.2 * fps, durationInFrames - 2 * fps, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Swell slightly during the emotional Piano/Rover Act 3!
  const isPianoAct = frame >= SK_ACTS[2].startFrame && frame < SK_ACTS[3].startFrame;
  const level = isSpeaking ? (isPianoAct ? 0.24 : 0.19) : 0.34;

  return (
    <Audio
      name="BGM Astral Piano Shorekeeper"
      src={staticFile("shorekeeper/audio/bgm-shorekeeper-piano.wav")}
      loop
      volume={env * level}
    />
  );
};

// Minimal Top Progress Bar + SobatWibu Watermark
const ShorekeeperHud: React.FC<{ readonly tagline: string }> = ({ tagline }) => {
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
            background: "linear-gradient(90deg, #38bdf8, #bae6fd, #fde047)",
            boxShadow: "0 0 18px rgba(56,189,248,0.85)",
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
          backgroundColor: "rgba(4, 10, 26, 0.78)",
          border: "2px solid rgba(56, 189, 248, 0.8)",
          fontFamily: sansFont,
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: 2,
          color: "#bae6fd",
          textTransform: "uppercase",
        }}
      >
        ✦ {tagline}
      </div>
    </AbsoluteFill>
  );
};

export const Shorekeeper2D: React.FC<Shorekeeper2DProps> = ({ tagline }) => {
  const actProps = { sansFont, serifFont, tagline };

  return (
    <AbsoluteFill style={{ backgroundColor: "#030712" }}>
      {/* 6 Distinct Full-2D Motion Graphic Acts with 100% Official Shorekeeper Art */}
      <Sequence
        name="Act 1 - Tethys Boot-up & Shorekeeper Reveal"
        durationInFrames={SK_ACTS[0].durationInFrames}
      >
        <Act1ShorekeeperReveal {...actProps} />
      </Sequence>

      <Sequence
        name="Act 2 - Remnant Energy & Tethys Network 2D"
        from={SK_ACTS[1].startFrame}
        durationInFrames={SK_ACTS[1].durationInFrames}
      >
        <Act2TethysLore {...actProps} />
      </Sequence>

      <Sequence
        name="Act 3 - Piano 2D, Dual Waveforms & Rover Sunrise"
        from={SK_ACTS[2].startFrame}
        durationInFrames={SK_ACTS[2].durationInFrames}
      >
        <Act3PianoAndRover {...actProps} />
      </Sequence>

      <Sequence
        name="Act 4 - 3-Stage Stellarealm & Binary Butterfly 2D"
        from={SK_ACTS[3].startFrame}
        durationInFrames={SK_ACTS[3].durationInFrames}
      >
        <Act4KitMotion2D {...actProps} />
      </Sequence>

      <Sequence
        name="Act 5 - 250% ER Gauge & Official Build HUD"
        from={SK_ACTS[4].startFrame}
        durationInFrames={SK_ACTS[4].durationInFrames}
      >
        <Act5BuildGuide2D {...actProps} />
      </Sequence>

      <Sequence
        name="Act 6 - Butterfly Constellation & SobatWibu CTA"
        from={SK_ACTS[5].startFrame}
        durationInFrames={SK_ACTS[5].durationInFrames}
      >
        <Act6ShorekeeperOutro {...actProps} />
      </Sequence>

      {/* Word-by-Word Karaoke Subtitles (100% accurate English/Indonesian spelling!) */}
      <ShorekeeperCaptions2D fontFamily={sansFont} />

      {/* Minimal Top HUD */}
      <ShorekeeperHud tagline={tagline} />

      {/* CLEAN AUDIO: Astral Piano BGM + Ardi Full-Indonesian Tongkrongan Voiceover */}
      <Track key="sk-bgm" name="BGM Astral Piano">
        <DuckedShorekeeperBgm />
      </Track>

      <Track key="sk-vo" name="Narasi Ardi (Full Indonesia)">
        {SK_VOICE_CLIPS.map((clip) => (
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
