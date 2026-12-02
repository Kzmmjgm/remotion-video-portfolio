import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const AnimeBackground: React.FC<{
  readonly imagePath: string;
  readonly name: string;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly panYFrom?: number;
  readonly panYTo?: number;
  readonly panXFrom?: number;
  readonly panXTo?: number;
}> = ({
  imagePath,
  name,
  zoomFrom = 1.04,
  zoomTo = 1.14,
  panYFrom = 0,
  panYTo = -24,
  panXFrom = 0,
  panXTo = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scaleVal = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateX = interpolate(
    frame,
    [0, durationInFrames],
    [panXFrom, panXTo],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const translateY = interpolate(
    frame,
    [0, durationInFrames],
    [panYFrom, panYTo],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#070b14" }}>
      <Img
        name={name}
        src={staticFile(imagePath)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${scaleVal}`,
          translate: `${translateX}px ${translateY}px`,
        }}
      />
      {/* Vignette atas & bawah supaya teks anime selalu tajam terbaca tanpa menutup ilustrasi utama */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(6,10,22,0.82) 0%, rgba(6,10,22,0.34) 24%, rgba(6,10,22,0.06) 46%, rgba(6,10,22,0.18) 62%, rgba(6,10,22,0.88) 85%, rgba(6,10,22,0.96) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

// Lingkaran sihir SVG berputar khas anime fantasi
export const MagicCircleOverlay: React.FC<{
  readonly color?: string;
  readonly size?: number;
  readonly top?: number;
  readonly opacity?: number;
}> = ({ color = "#fbbf24", size = 760, top = 210, opacity = 0.24 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          top,
          width: size,
          height: size,
          opacity: interpolate(
            frame,
            [0, 20, durationInFrames - 15, durationInFrames],
            [0, opacity, opacity, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          ),
          rotate: interpolate(frame, [0, durationInFrames], ["0deg", "90deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 30], [0.75, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <svg viewBox="0 0 400 400" width={size} height={size}>
          <circle
            cx="200"
            cy="200"
            r="186"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="10 8"
          />
          <circle
            cx="200"
            cy="200"
            r="164"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
          />
          <circle
            cx="200"
            cy="200"
            r="116"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <polygon
            points="200,36 342,282 58,282"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
          />
          <polygon
            points="200,364 58,118 342,118"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
          />
          <polygon
            points="200,84 316,200 200,316 84,200"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const PARTICLES = [
  { x: 90, baseY: 1750, size: 10, speed: 3.2, drift: 26, delay: 0, cyan: false },
  { x: 210, baseY: 1620, size: 7, speed: 2.6, drift: -22, delay: 14, cyan: true },
  { x: 340, baseY: 1840, size: 12, speed: 3.8, drift: 30, delay: 8, cyan: false },
  { x: 470, baseY: 1580, size: 8, speed: 2.9, drift: -18, delay: 22, cyan: true },
  { x: 610, baseY: 1790, size: 11, speed: 3.5, drift: 24, delay: 4, cyan: false },
  { x: 740, baseY: 1660, size: 7, speed: 2.4, drift: -28, delay: 19, cyan: true },
  { x: 860, baseY: 1820, size: 10, speed: 3.1, drift: 20, delay: 11, cyan: false },
  { x: 970, baseY: 1690, size: 9, speed: 2.8, drift: -24, delay: 27, cyan: true },
  { x: 150, baseY: 1280, size: 6, speed: 2.2, drift: 18, delay: 33, cyan: false },
  { x: 520, baseY: 1220, size: 9, speed: 2.7, drift: -20, delay: 17, cyan: false },
  { x: 820, baseY: 1320, size: 8, speed: 3.0, drift: 16, delay: 25, cyan: true },
  { x: 940, baseY: 1190, size: 6, speed: 2.3, drift: -15, delay: 6, cyan: false },
];

// Partikel mana bercahaya yang melayang ke atas (deterministik berbasis frame)
export const FloatingManaParticles: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {PARTICLES.map((p, idx) => {
        const t = frame + p.delay * 5;
        const y = ((p.baseY - t * p.speed) % 1920 + 1920) % 1920;
        const x = p.x + Math.sin(t / 24 + idx) * p.drift;
        const pulse = 0.45 + 0.45 * Math.sin(t / 12 + idx * 1.7);
        const color = p.cyan ? "#38bdf8" : "#fcd34d";

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: color,
              opacity: pulse,
              boxShadow: `0 0 ${p.size * 2.5}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Kilatan impact pembuka khas transisi anime
export const AnimeOpeningFlash: React.FC<{ readonly color?: string }> = ({
  color = "#fef3c7",
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        backgroundColor: color,
        opacity: interpolate(frame, [0, 3, 14], [0, 0.42, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

// HUD permanen SobatWibu + progress bar 60 detik di bagian atas
export const SobatWibuHud: React.FC<{
  readonly tagline: string;
  readonly fontFamily: string;
}> = ({ tagline, fontFamily }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPercent = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Sembunyikan watermark kecil bawah saat Scene 6 Outro besar muncul
  const bottomBadgeOpacity = interpolate(
    frame,
    [durationInFrames - 300, durationInFrames - 275],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Progress bar 1 menit di paling atas */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 80,
          right: 80,
          height: 8,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progressPercent}%`,
            height: "100%",
            borderRadius: 999,
            background: "linear-gradient(90deg, #38bdf8 0%, #fbbf24 100%)",
            boxShadow: "0 0 18px rgba(251, 191, 36, 0.8)",
          }}
        />
      </div>

      {/* Badge SobatWibu di kanan atas */}
      <Interactive.Div
        name="SobatWibu Top Badge"
        style={{
          position: "absolute",
          top: 76,
          right: 80,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 26px",
          borderRadius: 999,
          backgroundColor: "rgba(9, 14, 28, 0.72)",
          border: "2px solid rgba(251, 191, 36, 0.65)",
          fontFamily,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: 1.5,
          color: "#fef08a",
          textTransform: "uppercase",
          boxShadow: "0 8px 28px rgba(0, 0, 0, 0.45)",
        }}
      >
        ✦ {tagline}
      </Interactive.Div>

      {/* Tagline halus di bagian bawah untuk scene 1-5 */}
      <div
        style={{
          position: "absolute",
          bottom: 54,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          opacity: bottomBadgeOpacity,
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 2,
            color: "rgba(248, 250, 252, 0.78)",
            textShadow: "0 2px 12px rgba(0, 0, 0, 0.85)",
          }}
        >
          #{tagline} • MUSHOKU TENSEI IN 60S
        </div>
      </div>
    </AbsoluteFill>
  );
};
