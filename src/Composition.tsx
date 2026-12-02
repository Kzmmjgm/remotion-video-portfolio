import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type DemoProps = {
  readonly badgeText: string;
  readonly headline: string;
  readonly subtitle: string;
  readonly accentColor: string;
};

// 1. Latar cahaya lembut yang bergerak halus mengikuti frame
const BackgroundGlow: React.FC<{ readonly accentColor: string }> = ({
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <Interactive.Div
      name="Background Glow"
      style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: "50%",
        left: 510,
        top: 90,
        backgroundColor: accentColor,
        filter: "blur(180px)",
        opacity: interpolate(
          frame,
          [0, 30, durationInFrames - 20, durationInFrames],
          [0, 0.28, 0.28, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
        scale: interpolate(frame, [0, durationInFrames], [0.85, 1.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          output: "perceptual-scale",
        }),
      }}
    />
  );
};

// 2. Badge kecil di atas judul (muncul membal pakai Easing.spring)
const TopBadge: React.FC<{
  readonly text: string;
  readonly accentColor: string;
}> = ({ text, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Badge"
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "14px 32px",
        borderRadius: 999,
        backgroundColor: accentColor,
        color: "#ffffff",
        fontSize: 32,
        fontWeight: 700,
        letterSpacing: 3,
        textTransform: "uppercase",
        fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
        opacity: interpolate(frame, [0, 0.4 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 0.8 * fps], [0.6, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

// 3. Judul utama (masuk dari bawah + fade in halus)
const HeroHeadline: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Hero Headline"
      style={{
        color: "#f8fafc",
        fontSize: 128,
        fontWeight: 800,
        lineHeight: 1.08,
        textAlign: "center",
        letterSpacing: -2,
        fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
        opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [0, 0.7 * fps], ["0px 60px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

// 4. Subjudul (muncul sedikit belakangan dengan <Sequence>)
const SubtitleText: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Subtitle"
      style={{
        color: "#cbd5e1",
        fontSize: 50,
        fontWeight: 400,
        lineHeight: 1.4,
        textAlign: "center",
        maxWidth: 1300,
        fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
        opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(frame, [0, 0.6 * fps], ["0px 36px", "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

// 5. Garis aksen animasi di bagian bawah
const AccentBar: React.FC<{ readonly accentColor: string }> = ({
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Accent Bar"
      style={{
        width: 280,
        height: 10,
        borderRadius: 999,
        backgroundColor: accentColor,
        scale: interpolate(frame, [0, 0.8 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
      }}
    />
  );
};

// Wrapper keluar halus di akhir video
const SceneFadeOut: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        width: "100%",
        height: "100%",
        padding: "120px 140px",
        boxSizing: "border-box",
        opacity: interpolate(
          frame,
          [durationInFrames - 20, durationInFrames],
          [1, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
      }}
    >
      {children}
    </div>
  );
};

export const DemoAnimasi: React.FC<DemoProps> = ({
  badgeText,
  headline,
  subtitle,
  accentColor,
}) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0b1120",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <BackgroundGlow accentColor={accentColor} />

      <SceneFadeOut>
        {/* Detik 0.0: Badge muncul */}
        <TopBadge text={badgeText} accentColor={accentColor} />

        {/* Detik 0.3: Judul utama naik dan muncul */}
        <Sequence from={0.3 * fps} layout="none">
          <HeroHeadline text={headline} />
        </Sequence>

        {/* Detik 0.9: Subjudul menyusul */}
        <Sequence from={0.9 * fps} layout="none">
          <SubtitleText text={subtitle} />
        </Sequence>

        {/* Detik 1.4: Garis aksen muncul */}
        <Sequence from={1.4 * fps} layout="none">
          <AccentBar accentColor={accentColor} />
        </Sequence>
      </SceneFadeOut>
    </AbsoluteFill>
  );
};
