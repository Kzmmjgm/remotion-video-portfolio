import React from "react";
import { Composition } from "remotion";
import { DemoAnimasi } from "./Composition";
import { KyotoAnimation3D } from "./kyoani/KyotoAnimation3D";
import { KYOANI_FPS, KYOANI_TOTAL_FRAMES } from "./kyoani/kyoaniTimeline";
import { MushokuTenseiShort } from "./mushoku/MushokuTenseiShort";
import { MushokuTenseiV2 } from "./mushoku/v2/MushokuTenseiV2";
import { V2_FPS, V2_TOTAL_FRAMES } from "./mushoku/v2/timelineData";
import { Amv86LilasRaw } from "./amv86/Amv86LilasRaw";
import {
  AMV86_DEFAULT_AUDIO,
  AMV86_FPS,
  AMV86_TOTAL_FRAMES,
} from "./amv86/amv86Timeline";
import { Shorekeeper2D } from "./shorekeeper/Shorekeeper2D";
import { SK_FPS, SK_TOTAL_FRAMES } from "./shorekeeper/shorekeeperTimeline";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Amv86LilasRaw"
        component={Amv86LilasRaw}
        durationInFrames={AMV86_TOTAL_FRAMES}
        fps={AMV86_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          audioSrc: AMV86_DEFAULT_AUDIO,
          audioStartFromSec: 0,
          username: "spearhead.86",
          tagline: "SobatWibu",
        }}
      />
      <Composition
        id="Shorekeeper2D"
        component={Shorekeeper2D}
        durationInFrames={SK_TOTAL_FRAMES}
        fps={SK_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          tagline: "SobatWibu",
        }}
      />
      <Composition
        id="KyotoAnimation3D"
        component={KyotoAnimation3D}
        durationInFrames={KYOANI_TOTAL_FRAMES}
        fps={KYOANI_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          tagline: "SobatWibu",
        }}
      />
      <Composition
        id="MushokuTenseiV2"
        component={MushokuTenseiV2}
        durationInFrames={V2_TOTAL_FRAMES}
        fps={V2_FPS}
        width={1080}
        height={1920}
        defaultProps={{
          tagline: "SobatWibu",
        }}
      />
      <Composition
        id="MushokuTenseiShort"
        component={MushokuTenseiShort}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          tagline: "SobatWibu",
        }}
      />
      <Composition
        id="DemoAnimasi"
        component={DemoAnimasi}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          badgeText: "Remotion Demo",
          headline: "Halo, Remotion!",
          subtitle: "Bikin animasi video pakai React & kode",
          accentColor: "#3b82f6",
        }}
      />
    </>
  );
};
