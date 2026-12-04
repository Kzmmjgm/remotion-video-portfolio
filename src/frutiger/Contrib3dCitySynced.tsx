import React, { useEffect, useState } from "react";
import {
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Renders Kzmmjgm's real 3D Contribution City SVG with all internal CSS animations
 * (cars, shooting stars, moon bob, twinkling stars, status pulse) deterministically
 * paused and scrubbed by Remotion's `useCurrentFrame()` at exact 1.0x real-time speed
 * and seamless 10.0s loop cycles — ZERO render-worker wall-clock speed-up!
 */
export const Contrib3dCitySynced: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [handle] = useState(() => delayRender("Load contrib-3d.svg"));

  useEffect(() => {
    let cancelled = false;
    fetch(staticFile("frutiger/contrib-3d.svg"))
      .then((res) => res.text())
      .then((raw) => {
        if (cancelled) return;
        // Strip XML declaration and make root <svg> fill its container cleanly
        const cleaned = raw
          .replace(/<\?xml[\s\S]*?\?>/i, "")
          .replace("* {", ".kz-city-sync * {")
          .replace(
            'style="background: transparent;"',
            'style="width:106%;height:106%;display:block;background:transparent;"',
          );
        setSvgMarkup(cleaned);
        continueRender(handle);
      })
      .catch(() => {
        continueRender(handle);
      });
    return () => {
      cancelled = true;
    };
  }, [handle]);

  // Exact current time in seconds (0.000s -> 10.000s at 1.0x normal speed!)
  const t = frame / fps;

  // Deterministic frame-scrubbed CSS overrides (every period divides cleanly into 10.0s!)
  const syncStyle = `
    .kz-city-sync .twA { animation: twinkleA 2.5s ease-in-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .twB { animation: twinkleB 5.0s ease-in-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .pulse { animation: pulseDot 2.0s ease-in-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .moon-bob { animation: moonFloat 5.0s ease-in-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .moon-glow { animation: moonHalo 5.0s ease-in-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .shoot-1 { animation: shootA 5.0s ease-out -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .shoot-2 { animation: shootB 10.0s ease-out -${(t + 2.5).toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .car-1 { animation: driveCar1 10.0s linear -${t.toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .car-2 { animation: driveCar2 10.0s linear -${(t + 5.0).toFixed(4)}s infinite !important; animation-play-state: paused !important; }
    .kz-city-sync .car-3 { animation: driveCar3 5.0s linear -${(t + 2.0).toFixed(4)}s infinite !important; animation-play-state: paused !important; }
  `;

  return (
    <div
      className="kz-city-sync"
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <style>{syncStyle}</style>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        dangerouslySetInnerHTML={{ __html: svgMarkup }}
      />
    </div>
  );
};
