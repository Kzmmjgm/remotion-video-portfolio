import React from "react";
import { AbsoluteFill, staticFile, Track, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import {
  AMV86_DEFAULT_AUDIO,
  AMV86_FPS,
  AMV86_SHOTS,
} from "./amv86Timeline";
import { HeavyTransitionShot, RawAtmosphereAndHud } from "./Amv86RawEngine";
import { Amv86InstagramShell } from "./Amv86InstagramUI";
import { Amv86KineticLyrics } from "./Amv86Lyrics";

const { fontFamily: sansFont } = loadMontserrat("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const { fontFamily: serifFont } = loadCinzel("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

export type Amv86Props = {
  readonly audioSrc: string;
  readonly audioStartFromSec: number;
  readonly username: string;
  readonly tagline: string;
};

export const Amv86LilasRaw: React.FC<Amv86Props> = ({
  audioSrc,
  audioStartFromSec,
  username,
  tagline,
}) => {
  const frame = useCurrentFrame();

  // Find active beat-synced RAW shot
  let shotIndex = AMV86_SHOTS.findIndex(
    (s) => frame >= s.fromFrame && frame < s.toFrame,
  );
  if (shotIndex === -1) {
    shotIndex = AMV86_SHOTS.length - 1;
  }
  const activeShot = AMV86_SHOTS[shotIndex];

  const isIgMode =
    activeShot.phase === "ig_feed" ||
    activeShot.phase === "ig_flip" ||
    activeShot.phase === "ig_outro";

  const isDropMode =
    activeShot.phase === "raw_drop" || activeShot.phase === "finale";

  return (
    <AbsoluteFill style={{ backgroundColor: "#050507" }}>
      {/* VISUAL LAYER: Switches dynamically between Alive Instagram UI & Full-Screen RAW Daddy Mode! */}
      {isIgMode ? (
        <Amv86InstagramShell
          shot={activeShot}
          shotIndex={shotIndex}
          username={username}
          sansFont={sansFont}
          serifFont={serifFont}
        />
      ) : (
        <AbsoluteFill>
          <HeavyTransitionShot
            shot={activeShot}
            globalFrame={frame}
            isFullScreen
          />
          {/* Moody Crimson/Dark Editorial Vignette for crisp kinetic typography */}
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(5,5,9,0.72) 0%, rgba(5,5,9,0.08) 26%, rgba(5,5,9,0.12) 60%, rgba(5,5,9,0.88) 92%)",
              pointerEvents: "none",
            }}
          />
        </AbsoluteFill>
      )}

      {/* ATMOSPHERE: Lilac & Red Spider Lily Petals + RAW Drop Cinemascope HUD & Beat Visualizer */}
      <RawAtmosphereAndHud
        sansFont={sansFont}
        isDrop={isDropMode}
        shotLabel={activeShot.label}
        shotSublabel={activeShot.sublabel}
        tagline={tagline}
      />

      {/* KINETIC AMV LYRICS LAYER (Romaji + Kanji + Indonesian Translation) */}
      <Amv86KineticLyrics
        sansFont={sansFont}
        serifFont={serifFont}
        isIgMode={isIgMode}
      />

      {/* AUDIO TRACK: Real LilaS (SawanoHiroyuki[nZk]:Honoka Takahashi) beat-synced! */}
      <Track key="amv86-music" name="LilaS — SawanoHiroyuki[nZk]">
        <Audio
          name="LilaS (Pre-Chorus -> Chorus Drop)"
          src={staticFile(audioSrc || AMV86_DEFAULT_AUDIO)}
          trimBefore={
            audioStartFromSec > 0
              ? Math.round(audioStartFromSec * AMV86_FPS)
              : undefined
          }
          volume={1}
        />
      </Track>
    </AbsoluteFill>
  );
};
