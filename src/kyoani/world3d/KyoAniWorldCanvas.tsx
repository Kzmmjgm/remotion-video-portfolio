import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { Sequence, useVideoConfig } from "remotion";
import { KYOANI_ACTS } from "../kyoaniTimeline";
import { Act3VisualStory3D } from "./Act3VisualStory3D";
import {
  BridgeWorld3D,
  GalleryWorld3D,
  StudioWorld3D,
  ToriiSunriseWorld3D,
} from "./KyoAniWorldScenes";
import { usePreloadedPosters } from "./useRemotionTexture";

// Single persistent WebGL <ThreeCanvas> with preloaded poster textures (100% sharp on frame 0!)
export const KyoAniWorldCanvas: React.FC = () => {
  const { width, height } = useVideoConfig();
  const posters = usePreloadedPosters();

  if (!posters) {
    return null;
  }

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ position: [0, 2.2, 12], fov: 48, near: 0.1, far: 120 }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Act 1: 3D Uji River & Curved Japanese Wooden Bridge */}
      <Sequence layout="none" durationInFrames={KYOANI_ACTS[0].durationInFrames}>
        <BridgeWorld3D />
      </Sequence>

      {/* Act 2: 3D Kyoto Animation Wooden Studio Hall + 3D Haruhi & Clannad */}
      <Sequence
        layout="none"
        from={KYOANI_ACTS[1].startFrame}
        durationInFrames={KYOANI_ACTS[1].durationInFrames}
      >
        <StudioWorld3D mode="origin" posters={posters} />
      </Sequence>

      {/* Act 3: Literal 3D Visualizations — Water, Light, Hair, Pay-per-frame, Salary & School! */}
      <Sequence
        layout="none"
        from={KYOANI_ACTS[2].startFrame}
        durationInFrames={KYOANI_ACTS[2].durationInFrames}
      >
        <Act3VisualStory3D />
      </Sequence>

      {/* Act 4: 3D Grand Museum Gallery + Violet Evergarden Typewriter & Emerald */}
      <Sequence
        layout="none"
        from={KYOANI_ACTS[3].startFrame}
        durationInFrames={KYOANI_ACTS[3].durationInFrames}
      >
        <GalleryWorld3D posters={posters} />
      </Sequence>

      {/* Act 5: 3D Twilight Torii Lake + Wooden Lanterns -> Golden Sunrise */}
      <Sequence
        layout="none"
        from={KYOANI_ACTS[4].startFrame}
        durationInFrames={KYOANI_ACTS[4].durationInFrames}
      >
        <ToriiSunriseWorld3D posters={posters} />
      </Sequence>

      {/* Act 6: 3D Sunlit Torii Ascent + Emerald Brooch Finale */}
      <Sequence
        layout="none"
        from={KYOANI_ACTS[5].startFrame}
        durationInFrames={KYOANI_ACTS[5].durationInFrames}
      >
        <ToriiSunriseWorld3D posters={posters} isClosing />
      </Sequence>
    </ThreeCanvas>
  );
};
