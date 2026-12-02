import React from "react";
import { Composition } from "remotion";
import { DemoAnimasi } from "./Composition";
import { KyotoAnimation3D } from "./kyoani/KyotoAnimation3D";
import { KYOANI_FPS, KYOANI_TOTAL_FRAMES } from "./kyoani/kyoaniTimeline";
import { MushokuTenseiShort } from "./mushoku/MushokuTenseiShort";
import { MushokuTenseiV2 } from "./mushoku/v2/MushokuTenseiV2";
import { V2_FPS, V2_TOTAL_FRAMES } from "./mushoku/v2/timelineData";

export const RemotionRoot: React.FC = () => {
  return (
    <>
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
