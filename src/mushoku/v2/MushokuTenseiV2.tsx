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
import { loadFont as loadNotoJP } from "@remotion/google-fonts/NotoSansJP";
import { FloatingManaParticles } from "../AnimeOverlayEffects";
import {
  Act1HookV2,
  Act2RebirthV2,
  Act3Magic3DV2,
  Act4CharactersV2,
  Act5GrimoireV2,
  Act6OutroV2,
} from "./ActsV2";
import { AnimeKaraokeCaptions } from "./AnimeKaraokeCaptions";
import {
  V2_ACTS,
  V2_CUES,
  V2_VOICE_CLIPS,
} from "./timelineData";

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

export type MushokuV2Props = {
  readonly tagline: string;
};

// Dynamic Audio Ducking BGM: mengecil saat narator bicara dan naik sedikit di momen dramatis
const DuckedFantasyBgm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  let isSpeaking = false;
  for (const clip of V2_VOICE_CLIPS) {
    if (currentMs >= clip.startMs - 80 && currentMs <= clip.endMs + 60) {
      isSpeaking = true;
      break;
    }
  }

  // Dip BGM slightly during dark rainy past so rain + somber tone stand out
  const darkPastStart = V2_ACTS[1].startFrame;
  const slashFrame = V2_CUES.rebirth_slash;
  const isDarkPast = frame >= darkPastStart && frame < slashFrame;

  const baseEnvelope = interpolate(
    frame,
    [0, 1 * fps, durationInFrames - 2 * fps, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const duckTarget = isDarkPast ? 0.1 : isSpeaking ? 0.19 : 0.34;

  return (
    <Audio
      name="BGM Fantasi (Auto-Ducking)"
      src={staticFile("mushoku/audio/bgm-fantasy.wav")}
      loop
      volume={baseEnvelope * duckTarget}
    />
  );
};

// Minimalist top progress bar + SobatWibu watermark pill
const MinimalV2Hud: React.FC<{
  readonly tagline: string;
}> = ({ tagline }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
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
            width: `${progress}%`,
            height: "100%",
            background: "linear-gradient(90deg, #38bdf8, #fde047)",
            boxShadow: "0 0 18px rgba(253,224,71,0.85)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 72,
          right: 72,
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(5, 8, 20, 0.72)",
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

export const MushokuTenseiV2: React.FC<MushokuV2Props> = ({ tagline }) => {
  const actProps = { sansFont, serifFont, jpFont, tagline };

  return (
    <AbsoluteFill style={{ backgroundColor: "#050814" }}>
      {/* 6 Audio-Driven Visual Acts (Each with its own unique style!) */}
      <Sequence
        name="Act 1 - Viral Hook + 3D Rings"
        durationInFrames={V2_ACTS[0].durationInFrames}
      >
        <Act1HookV2 {...actProps} />
      </Sequence>

      <Sequence
        name="Act 2 - Dark Rain -> Reality Slash"
        from={V2_ACTS[1].startFrame}
        durationInFrames={V2_ACTS[1].durationInFrames}
      >
        <Act2RebirthV2 {...actProps} />
      </Sequence>

      <Sequence
        name="Act 3 - 3D Magic Core & HUD"
        from={V2_ACTS[2].startFrame}
        durationInFrames={V2_ACTS[2].durationInFrames}
      >
        <Act3Magic3DV2 {...actProps} />
      </Sequence>

      <Sequence
        name="Act 4 - Manga Cut-In Panels"
        from={V2_ACTS[3].startFrame}
        durationInFrames={V2_ACTS[3].durationInFrames}
      >
        <Act4CharactersV2 {...actProps} />
      </Sequence>

      <Sequence
        name="Act 5 - Ancient Grimoire Scroll"
        from={V2_ACTS[4].startFrame}
        durationInFrames={V2_ACTS[4].durationInFrames}
      >
        <Act5GrimoireV2 {...actProps} />
      </Sequence>

      <Sequence
        name="Act 6 - 3D Starry Emblem SobatWibu"
        from={V2_ACTS[5].startFrame}
        durationInFrames={V2_ACTS[5].durationInFrames}
      >
        <Act6OutroV2 {...actProps} />
      </Sequence>

      {/* Subtle anime mana particles drifting across the full short */}
      <FloatingManaParticles />

      {/* Word-by-Word Karaoke Anime Subtitles */}
      <AnimeKaraokeCaptions fontFamily={sansFont} />

      {/* Minimal Top HUD */}
      <MinimalV2Hud tagline={tagline} />

      {/* AUDIO TRACK 1: Dynamic Ducked Fantasy BGM */}
      <Track key="track-bgm" name="BGM Fantasi (Ducked)">
        <DuckedFantasyBgm />
      </Track>

      {/* AUDIO TRACK 2: 19 Multi-Prosody Expressive Voiceover Clips */}
      <Track key="track-vo" name="Voiceover Multi-Intonasi">
        {V2_VOICE_CLIPS.map((clip) => (
          <Audio
            key={clip.id}
            name={`VO ${clip.id} (${clip.tag})`}
            src={staticFile(clip.src)}
            from={clip.fromFrame}
            volume={1}
          />
        ))}
      </Track>

      {/* AUDIO TRACK 3: Ambience Hujan (berhenti tepat sebelum Reality Slash) */}
      <Audio
        key="audio-rain"
        name="SFX Hujan Masa Lalu"
        src={staticFile("mushoku/v2/sfx-rain.wav")}
        from={V2_ACTS[1].startFrame}
        durationInFrames={V2_CUES.rebirth_slash - V2_ACTS[1].startFrame - 3}
        volume={0.42}
      />

      {/* AUDIO TRACK 4: Contextual Anime SFX (Non-overlapping) */}
      <Track key="track-sfx" name="SFX Kontekstual Anime">
        {/* Opening hook boom */}
        <Audio
          name="SFX Hook Boom"
          src={staticFile("mushoku/v2/sfx-boom.wav")}
          volume={0.55}
        />
        {/* Title slam boom */}
        <Audio
          name="SFX Title Slam"
          src={staticFile("mushoku/v2/sfx-boom.wav")}
          from={V2_CUES.title_slam}
          volume={0.65}
        />
        {/* Sharp diagonal reality slash */}
        <Audio
          name="SFX Reality Slash"
          src={staticFile("mushoku/v2/sfx-slash.wav")}
          from={V2_CUES.rebirth_slash - 2}
          volume={0.7}
        />
        {/* Magic 3D cast shimmer */}
        <Audio
          name="SFX 3D Magic Cast"
          src={staticFile("mushoku/v2/sfx-magic.wav")}
          from={V2_ACTS[2].startFrame}
          volume={0.52}
        />
        {/* Cut-in slams for Roxy, Sylphie, Eris */}
        <Audio
          name="SFX Cut-in Roxy"
          src={staticFile("mushoku/v2/sfx-cutin.wav")}
          from={V2_CUES.cutin_roxy}
          volume={0.58}
        />
        <Audio
          name="SFX Cut-in Sylphie"
          src={staticFile("mushoku/v2/sfx-cutin.wav")}
          from={V2_CUES.cutin_sylphie}
          volume={0.58}
        />
        <Audio
          name="SFX Cut-in Eris"
          src={staticFile("mushoku/v2/sfx-cutin.wav")}
          from={V2_CUES.cutin_eris}
          volume={0.62}
        />
        {/* Grimoire unfurl whoosh + wax seal boom */}
        <Audio
          name="SFX Grimoire Unfurl"
          src={staticFile("mushoku/audio/whoosh.wav")}
          from={V2_ACTS[4].startFrame}
          volume={0.4}
        />
        <Audio
          name="SFX Studio Bind Seal"
          src={staticFile("mushoku/v2/sfx-boom.wav")}
          from={V2_CUES.grimoire_bind}
          volume={0.5}
        />
        {/* Starry Outro magic chime + ding */}
        <Audio
          name="SFX Outro Magic"
          src={staticFile("mushoku/v2/sfx-magic.wav")}
          from={V2_ACTS[5].startFrame}
          volume={0.48}
        />
        <Audio
          name="SFX SobatWibu CTA"
          src={staticFile("mushoku/audio/ding.wav")}
          from={V2_CUES.outro_cta}
          volume={0.34}
        />
      </Track>
    </AbsoluteFill>
  );
};
