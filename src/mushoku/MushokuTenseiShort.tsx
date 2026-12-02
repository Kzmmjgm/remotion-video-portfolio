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
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadNotoJP } from "@remotion/google-fonts/NotoSansJP";
import { SobatWibuHud } from "./AnimeOverlayEffects";
import {
  Scene1Hook,
  Scene2Premise,
  Scene3Magic,
  Scene4Characters,
  Scene5Production,
  Scene6Outro,
} from "./scenes";

const { fontFamily: headingFont } = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: jpFont } = loadNotoJP("normal", {
  weights: ["700"],
  subsets: ["japanese"],
  ignoreTooManyRequestsWarning: true,
});

export type MushokuShortProps = {
  readonly tagline: string;
};

// Komponen BGM terpisah agar hanya audio ini yang berlangganan useCurrentFrame() untuk kurva volume
const FantasyBgmTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <Audio
      name="BGM Fantasi Anime"
      src={staticFile("mushoku/audio/bgm-fantasy.wav")}
      volume={interpolate(
        frame,
        [0, 1.5 * fps, durationInFrames - 10 * fps, durationInFrames - 2 * fps, durationInFrames],
        [0, 0.25, 0.25, 0.3, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )}
    />
  );
};

// Total durasi tepat 60 detik (1800 frame @ 30fps):
// 320 + 305 + 315 + 315 + 300 + 320 = 1875 frame
// Dikurangi 5 transisi x 15 frame (75 frame) = 1800 frame!
export const MushokuTenseiShort: React.FC<MushokuShortProps> = ({
  tagline,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#070b14" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="Scene 1 - Hook" durationInFrames={320}>
          <Scene1Hook
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="Scene 2 - Premis"
          durationInFrames={305}
        >
          <Scene2Premise
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="Scene 3 - Sihir & Dunia"
          durationInFrames={315}
        >
          <Scene3Magic
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="Scene 4 - Karakter"
          durationInFrames={315}
        >
          <Scene4Characters
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="Scene 5 - Produksi & Studio Bind"
          durationInFrames={300}
        >
          <Scene5Production
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="Scene 6 - Closing SobatWibu"
          durationInFrames={320}
        >
          <Scene6Outro
            headingFont={headingFont}
            jpFont={jpFont}
            tagline={tagline}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SobatWibuHud tagline={tagline} fontFamily={headingFont} />

      {/* Track 1: Musik latar fantasi anime 60 detik */}
      <Track name="Musik Latar (BGM)">
        <FantasyBgmTrack />
      </Track>

      {/* Track 2: Voiceover narasi Bahasa Indonesia sinkron tiap scene */}
      <Track name="Narasi Voiceover">
        <Audio
          name="VO Scene 1 - Hook"
          src={staticFile("mushoku/audio/vo-s1.mp3")}
          from={5}
          volume={1}
        />
        <Audio
          name="VO Scene 2 - Premis"
          src={staticFile("mushoku/audio/vo-s2.mp3")}
          from={315}
          volume={1}
        />
        <Audio
          name="VO Scene 3 - Sihir"
          src={staticFile("mushoku/audio/vo-s3.mp3")}
          from={605}
          volume={1}
        />
        <Audio
          name="VO Scene 4 - Karakter"
          src={staticFile("mushoku/audio/vo-s4.mp3")}
          from={903}
          volume={1}
        />
        <Audio
          name="VO Scene 5 - Studio Bind"
          src={staticFile("mushoku/audio/vo-s5.mp3")}
          from={1205}
          volume={1}
        />
        <Audio
          name="VO Scene 6 - Closing SobatWibu"
          src={staticFile("mushoku/audio/vo-s6.mp3")}
          from={1490}
          volume={1}
        />
      </Track>

      {/* Track 3: Efek suara transisi & aksen SobatWibu */}
      <Track name="SFX Transisi">
        <Audio
          name="SFX Transisi 1"
          src={staticFile("mushoku/audio/whoosh.wav")}
          from={302}
          volume={0.34}
        />
        <Audio
          name="SFX Transisi 2"
          src={staticFile("mushoku/audio/whip.wav")}
          from={592}
          volume={0.28}
        />
        <Audio
          name="SFX Transisi 3"
          src={staticFile("mushoku/audio/whoosh.wav")}
          from={892}
          volume={0.34}
        />
        <Audio
          name="SFX Transisi 4"
          src={staticFile("mushoku/audio/whip.wav")}
          from={1192}
          volume={0.28}
        />
        <Audio
          name="SFX Transisi 5"
          src={staticFile("mushoku/audio/whoosh.wav")}
          from={1477}
          volume={0.34}
        />
        <Audio
          name="SFX Tagline SobatWibu"
          src={staticFile("mushoku/audio/ding.wav")}
          from={1534}
          volume={0.28}
        />
      </Track>
    </AbsoluteFill>
  );
};
