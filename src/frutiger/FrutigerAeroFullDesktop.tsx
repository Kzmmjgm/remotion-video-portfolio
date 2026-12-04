import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadFiraCode } from "@remotion/google-fonts/FiraCode";
import {
  AeroGelPill,
  FrutigerBlissBackdrop,
  useLoopAngle,
  XpLunaWindow,
  XpTaskbar,
} from "./FrutigerAeroPrimitives";
import { KZ_STATS } from "./kzmmjgmStats";
import { Contrib3dCitySynced } from "./Contrib3dCitySynced";

const { fontFamily: uiFont } = loadPlusJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: monoFont } = loadFiraCode("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export type FrutigerDesktopProps = {
  readonly theme?: "light" | "dark";
};

// ============================================================================
// SINGLE FULL-HEIGHT CONTINUOUS FRUTIGER AERO x WINDOWS XP / VISTA PROFILE!
// 1120 x 1840 • 12fps • 120 frames (EXACT 10.0s 1.0x NATURAL CHILL LOOP!)
// Supports BOTH Light Mode (Daytime XP Bliss) & Dark Mode (Midnight Vista Aurora)!
// ============================================================================
export const FrutigerAeroFullDesktop: React.FC<FrutigerDesktopProps> = ({
  theme = "light",
}) => {
  const isDark = theme === "dark";
  const { progress, tau } = useLoopAngle();

  // Exact 1.0x native speed (120 frames over 10.0s = 12fps native!)
  const kazumiFrameNum = (Math.floor(progress * 120) % 120) + 1;
  const kazumiIdx = String(kazumiFrameNum).padStart(3, "0");
  const kazumiSrc = staticFile(`frutiger/kazumi-frames/f${kazumiIdx}.jpg`);

  // Relaxed, natural 10-second loop animations
  const shimmerCycle = (progress * 2) % 1;
  const shimmerX = -120 + shimmerCycle * 620;
  const caretOpacity = Math.sin(tau * 10) > 0 ? 1 : 0;
  const discRot = progress * 360;
  const playPulse = 1 + Math.sin(tau * 2) * 0.035;
  const streakPulse = 1 + Math.sin(tau * 2) * 0.025;

  const showSecondLine = progress >= 0.5;
  const lineText = showSecondLine
    ? "> Programmatic Video • Remotion, React & 3D"
    : "> Software Developer • Clean Web & Mobile Apps";

  const eqBars = Array.from({ length: 20 }, (_, i) => {
    const wave =
      0.28 +
      0.72 *
        Math.abs(Math.sin(tau * 3 + i * 0.52) * Math.cos(tau * 2 + i * 0.34));
    return 10 + wave * 34;
  });

  // Theme-aware color tokens (Daytime Bliss vs Midnight Dark Vista Aurora!)
  const c = isDark
    ? {
        heading: "#f0f9ff",
        accentBlue: "#38bdf8",
        accentGreen: "#4ade80",
        subText: "#7dd3fc",
        bodyText: "#e0f2fe",
        mutedText: "#94a3b8",
        surfaceBg: "rgba(12, 30, 62, 0.78)",
        surfaceGrad:
          "linear-gradient(180deg, rgba(16,38,76,0.88) 0%, rgba(9,24,52,0.92) 100%)",
        surfaceBorder: "rgba(56, 189, 248, 0.45)",
        greenBorder: "rgba(74, 222, 128, 0.55)",
        progressTrack: "#0c2344",
        progressBorder: "#0284c7",
        avatarFrame:
          "linear-gradient(180deg, #7dd3fc 0%, #0284c7 45%, #0c4a6e 100%)",
        headingShadow: "0 2px 14px rgba(56, 189, 248, 0.35)",
        pillBg:
          "linear-gradient(180deg, rgba(14,36,72,0.92) 0%, rgba(7,20,46,0.94) 100%)",
        pillBorder: "rgba(56, 189, 248, 0.72)",
        eqBg: "rgba(56, 189, 248, 0.14)",
      }
    : {
        heading: "#032d6b",
        accentBlue: "#0274db",
        accentGreen: "#15803d",
        subText: "#0284c7",
        bodyText: "#082f49",
        mutedText: "#64748b",
        surfaceBg: "rgba(255, 255, 255, 0.88)",
        surfaceGrad:
          "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(224,244,255,0.88) 100%)",
        surfaceBorder: "rgba(56, 189, 248, 0.65)",
        greenBorder: "#86efac",
        progressTrack: "#dbeafe",
        progressBorder: "#60a5fa",
        avatarFrame:
          "linear-gradient(180deg, #ffffff 0%, #bae6fd 45%, #38bdf8 100%)",
        headingShadow: "0 2px 0 rgba(255,255,255,0.92)",
        pillBg:
          "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(214,244,255,0.86) 100%)",
        pillBorder: "#ffffff",
        eqBg: "rgba(2, 104, 196, 0.1)",
      };

  const categories = [
    {
      title: "01 • Web & Interface",
      accent: isDark ? "#38bdf8" : "#0284c7",
      top: "#38bdf8",
      bot: "#0268c4",
      items: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5 & CSS3"],
    },
    {
      title: "02 • Backend & Core",
      accent: isDark ? "#34d399" : "#0d9488",
      top: "#34d399",
      bot: "#0f766e",
      items: ["Laravel", "PHP", "Python", "Java", "SQL"],
    },
    {
      title: "03 • Mobile & Motion",
      accent: isDark ? "#60a5fa" : "#2563eb",
      top: "#60a5fa",
      bot: "#1d4ed8",
      items: ["Flutter", "Dart", "Remotion", "Three.js", "UI / UX"],
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      handle: "linkedin.com/in/hugoogp",
      badge: "in",
      top: "#38bdf8",
      bot: "#0268c4",
    },
    {
      name: "Instagram",
      handle: "@entflohenes",
      badge: "IG",
      top: "#60a5fa",
      bot: "#1d4ed8",
    },
    {
      name: "Email",
      handle: "hugogario999@gmail.com",
      badge: "✉",
      top: "#4ade80",
      bot: "#0d9488",
    },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: uiFont }}>
      <FrutigerBlissBackdrop
        width={1120}
        height={1840}
        showHills
        showFish
        bubbleCount={24}
        theme={theme}
      />

      <div
        style={{
          position: "absolute",
          top: 26,
          left: 36,
          right: 36,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {/* WINDOW 1: HERO WELCOME.EXE WITH KAZUMI'S PIXEL-ART PROFILE PIC */}
        <XpLunaWindow
          title={
            isDark
              ? "C:\\Users\\Kazumi\\Welcome.exe — Dark Aero Aurora Edition"
              : "C:\\Users\\Kazumi\\Welcome.exe — Frutiger Aero Desktop"
          }
          iconLabel={isDark ? "🌙" : "✦"}
          width={1048}
          height={352}
          fontFamily={uiFont}
          theme={theme}
        >
          <div
            style={{
              height: "100%",
              padding: "22px 30px",
              display: "flex",
              alignItems: "center",
              gap: 32,
              boxSizing: "border-box",
            }}
          >
            {/* Left: Kazumi's Pixel-Art PP in Aero Glass Frame */}
            <div
              style={{
                width: 228,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 212,
                  height: 212,
                  borderRadius: 24,
                  padding: 7,
                  background: c.avatarFrame,
                  boxShadow: isDark
                    ? "0 12px 32px rgba(0, 0, 0, 0.55), 0 0 24px rgba(56,189,248,0.35)"
                    : "0 12px 30px rgba(0, 62, 148, 0.36), inset 0 2px 4px rgba(255,255,255,0.95)",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: 18,
                    overflow: "hidden",
                    border: "2px solid #ffffff",
                  }}
                >
                  <Img
                    src={staticFile("frutiger/kazumi-pp.jpg")}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      imageRendering: "pixelated",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: "42%",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0))",
                      pointerEvents: "none",
                    }}
                  />
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    right: 8,
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "linear-gradient(180deg, #bbf7d0, #16a34a)",
                    border: "3px solid #ffffff",
                    boxShadow: "0 0 14px rgba(34,197,94,0.85)",
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: c.subText,
                  whiteSpace: "nowrap",
                }}
              >
                ✦ @Kzmmjgm • Indonesia (UTC+7) ✦
              </div>
            </div>

            {/* Right: Hero Identity, Typing Status, Progress Bar & Gel Pills */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 3.5,
                  color: c.subText,
                }}
              >
                {isDark
                  ? "🌙 WELCOME TO MY MIDNIGHT DESKTOP"
                  : "✦ WELCOME TO MY DIGITAL DESKTOP"}
              </div>

              <div
                style={{
                  marginTop: 4,
                  fontSize: 48,
                  fontWeight: 800,
                  color: c.heading,
                  letterSpacing: -0.8,
                  lineHeight: 1.08,
                  textShadow: c.headingShadow,
                }}
              >
                Hi, I&apos;m{" "}
                <span style={{ color: c.accentBlue }}>Kazumi Majigami</span>
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: "9px 15px",
                  borderRadius: 10,
                  backgroundColor: c.surfaceBg,
                  border: `1.5px solid ${c.surfaceBorder}`,
                  fontFamily: monoFont,
                  fontSize: 16,
                  fontWeight: 700,
                  color: isDark ? "#bae6fd" : "#075985",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>
                  {lineText}
                  <span style={{ opacity: caretOpacity, color: c.accentBlue }}>
                    _
                  </span>
                </span>
                <span style={{ fontSize: 12, color: c.accentGreen }}>
                  ● ONLINE
                </span>
              </div>

              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    fontWeight: 800,
                    color: c.subText,
                    marginBottom: 5,
                  }}
                >
                  <span>Building simple, clean, and usable apps...</span>
                  <span>100% SYNCED</span>
                </div>
                <div
                  style={{
                    height: 17,
                    borderRadius: 999,
                    backgroundColor: c.progressTrack,
                    border: `1.5px solid ${c.progressBorder}`,
                    padding: 2,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(180deg, #86efac 0%, #22c55e 48%, #16a34a 52%, #38bdf8 100%)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: shimmerX,
                        width: 110,
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.78), transparent)",
                      }}
                    />
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                <AeroGelPill
                  label="✦ Web & Mobile"
                  colorTop="#38bdf8"
                  colorBottom="#0268c4"
                  fontFamily={uiFont}
                />
                <AeroGelPill
                  label="✦ UI / UX Craft"
                  colorTop="#4ade80"
                  colorBottom="#0d9488"
                  fontFamily={uiFont}
                />
                <AeroGelPill
                  label="✦ Remotion Video"
                  colorTop="#60a5fa"
                  colorBottom="#1d4ed8"
                  fontFamily={uiFont}
                />
              </div>
            </div>
          </div>
        </XpLunaWindow>

        {/* ROW 2: ABOUT ME (LEFT) + LIVE GITHUB STREAK WIDGET (RIGHT) */}
        <div style={{ display: "flex", gap: 22 }}>
          <XpLunaWindow
            title="About_Me.txt — Kazumi Notes"
            iconLabel="✎"
            width={526}
            height={322}
            fontFamily={uiFont}
            theme={theme}
          >
            <div
              style={{
                padding: "20px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 13,
                color: c.bodyText,
                fontSize: 15,
                fontWeight: 700,
                lineHeight: 1.42,
              }}
            >
              {[
                "Suka ngulik dan bikin berbagai macam aplikasi, dari web sampai mobile.",
                "Lagi terus belajar & eksplor teknologi baru — termasuk Programmatic Video pakai Remotion & 3D.",
                "Suka ngubah ide yang awalnya ribet jadi sesuatu yang simpel dan langsung bisa dipakai.",
                "Tertarik sama UI/UX dan estetika clean yang nyaman dilihat sekaligus dipakai.",
              ].map((line, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span
                    style={{
                      color: i % 2 === 0 ? c.accentBlue : c.accentGreen,
                      fontSize: 17,
                      fontWeight: 900,
                      lineHeight: 1.25,
                    }}
                  >
                    ▸
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </XpLunaWindow>

          <XpLunaWindow
            title="GitHub_Streak.exe — Live Stats"
            iconLabel="🔥"
            width={500}
            height={322}
            fontFamily={uiFont}
            theme={theme}
          >
            <div
              style={{
                height: "100%",
                padding: "18px 22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 22,
                }}
              >
                <div
                  style={{
                    width: 138,
                    height: 138,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle at 35% 30%, #dcfce7 0%, #4ade80 42%, #16a34a 82%, #0d9488 100%)",
                    border: "4px solid #ffffff",
                    boxShadow: isDark
                      ? "0 0 32px rgba(74, 222, 128, 0.55), inset 0 2px 6px rgba(255,255,255,0.85)"
                      : "0 10px 28px rgba(22, 163, 74, 0.45), inset 0 2px 6px rgba(255,255,255,0.85)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${streakPulse})`,
                    color: "#ffffff",
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 1.5 }}>
                    🔥 STREAK
                  </div>
                  <div
                    style={{
                      fontSize: 52,
                      fontWeight: 800,
                      lineHeight: 0.96,
                      textShadow: "0 2px 10px rgba(0,60,20,0.5)",
                    }}
                  >
                    {KZ_STATS.currentStreak}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 2 }}>
                    DAYS
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: 2,
                      color: c.accentGreen,
                    }}
                  >
                    CURRENT STREAK
                  </div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: c.heading,
                      marginTop: 2,
                    }}
                  >
                    On Fire! 🔥
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: isDark
                        ? "rgba(22, 163, 74, 0.24)"
                        : "rgba(22, 163, 74, 0.14)",
                      border: "1.5px solid #4ade80",
                      fontFamily: monoFont,
                      fontSize: 12,
                      fontWeight: 700,
                      color: isDark ? "#bbf7d0" : "#166534",
                    }}
                  >
                    {KZ_STATS.currentStreakRange}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 14 }}>
                <div
                  style={{
                    flex: 1,
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: c.surfaceBg,
                    border: `1.5px solid ${c.surfaceBorder}`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 800, color: c.subText, letterSpacing: 1.5 }}>
                    TOTAL CONTRIBUTIONS
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: c.heading, marginTop: 2 }}>
                    {KZ_STATS.totalContributions}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: c.mutedText }}>
                    Past 12 Months ({KZ_STATS.yearLabel})
                  </div>
                </div>

                <div
                  style={{
                    flex: 1,
                    padding: "12px 14px",
                    borderRadius: 12,
                    background: c.surfaceBg,
                    border: `1.5px solid ${c.greenBorder}`,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 800, color: c.accentGreen, letterSpacing: 1.5 }}>
                    LONGEST STREAK
                  </div>
                  <div style={{ fontSize: 30, fontWeight: 800, color: c.accentGreen, marginTop: 2 }}>
                    {KZ_STATS.longestStreak} Days
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: c.mutedText }}>
                    Personal Best Record
                  </div>
                </div>
              </div>
            </div>
          </XpLunaWindow>
        </div>

        {/* WINDOW 3: CONTRIBUTIONS.EXE — KAZUMI 1.0x GIF + CONNECT + 3D CITY */}
        <XpLunaWindow
          title="GitHub_Contributions.exe — Kazumi Live, Connect & 3D City"
          iconLabel="✦"
          width={1048}
          height={328}
          fontFamily={uiFont}
          theme={theme}
        >
          <div
            style={{
              height: "100%",
              padding: "18px 24px",
              display: "flex",
              alignItems: "center",
              gap: 22,
              boxSizing: "border-box",
            }}
          >
            {/* LEFT: Kazumi's Coding GIF at 1.0x Natural Speed */}
            <div
              style={{
                width: 340,
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 340,
                  height: 204,
                  borderRadius: 16,
                  overflow: "hidden",
                  border: isDark ? "2.5px solid #38bdf8" : "3px solid #ffffff",
                  boxShadow: isDark
                    ? "0 10px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(56,189,248,0.28)"
                    : "0 10px 24px rgba(0, 56, 138, 0.34), 0 0 0 2px #38bdf8",
                }}
              >
                <Img
                  src={kazumiSrc}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(155deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 42%)",
                    pointerEvents: "none",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    padding: "4px 12px",
                    borderRadius: 999,
                    background: "rgba(3, 45, 107, 0.86)",
                    border: "1.5px solid rgba(134, 239, 172, 0.9)",
                    color: "#86efac",
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: 1.2,
                  }}
                >
                  ● CODING SESSION
                </div>
              </div>
              <div
                style={{
                  textAlign: "center",
                  fontSize: 12,
                  fontWeight: 800,
                  color: c.subText,
                }}
              >
                ✦ Late-night code &amp; chill — Kazumi Desk ✦
              </div>
            </div>

            {/* MIDDLE: Glossy Connect Cards (LinkedIn, Instagram, Email) */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 11,
              }}
            >
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.2,
                  color: c.heading,
                  textTransform: "uppercase",
                }}
              >
                ✦ Let&apos;s Connect
              </div>

              {socialLinks.map((soc) => (
                <div
                  key={soc.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 14px",
                    borderRadius: 12,
                    background: c.surfaceGrad,
                    border: `1.5px solid ${c.surfaceBorder}`,
                    boxShadow: isDark
                      ? "0 4px 14px rgba(0, 0, 0, 0.35)"
                      : "0 4px 12px rgba(2, 104, 196, 0.14)",
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: `linear-gradient(180deg, ${soc.top} 0%, ${soc.bot} 100%)`,
                      border: "1.5px solid rgba(255,255,255,0.9)",
                      boxShadow: "0 3px 10px rgba(2,104,196,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ffffff",
                      fontSize: 15,
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {soc.badge}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: c.heading,
                        lineHeight: 1.15,
                      }}
                    >
                      {soc.name}
                    </div>
                    <div
                      style={{
                        fontFamily: monoFont,
                        fontSize: 12,
                        fontWeight: 700,
                        color: c.subText,
                        marginTop: 2,
                      }}
                    >
                      {soc.handle}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: Kazumi's Real 3D Contribution City (1.0x Frame-Synced!) */}
            <div
              style={{
                width: 318,
                height: 238,
                borderRadius: 14,
                overflow: "hidden",
                backgroundColor: "#061121",
                border: "2.5px solid #38bdf8",
                boxShadow: isDark
                  ? "0 10px 28px rgba(0, 0, 0, 0.6), 0 0 18px rgba(56,189,248,0.22)"
                  : "0 10px 24px rgba(0, 48, 118, 0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <Contrib3dCitySynced />
              <div
                style={{
                  position: "absolute",
                  bottom: 8,
                  left: 10,
                  right: 10,
                  textAlign: "center",
                  padding: "3px 10px",
                  borderRadius: 999,
                  backgroundColor: "rgba(3, 25, 58, 0.88)",
                  border: "1px solid rgba(74, 222, 128, 0.65)",
                  color: "#86efac",
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: 1,
                }}
              >
                3D CONTRIBUTION CITY • {KZ_STATS.totalContributions}
              </div>
            </div>
          </div>
        </XpLunaWindow>

        {/* WINDOW 4: CONTROL PANEL — KAZUMI'S TECH STACK */}
        <XpLunaWindow
          title="Control Panel — Installed Tech Stack & Creative Tools"
          iconLabel="⚙"
          width={1048}
          height={338}
          fontFamily={uiFont}
          theme={theme}
        >
          <div
            style={{
              height: "100%",
              padding: "18px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: `2px solid ${isDark ? "rgba(56,189,248,0.3)" : "rgba(56,189,248,0.45)"}`,
                paddingBottom: 10,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: c.heading }}>
                ✦ Installed Modules &amp; Frameworks
              </div>
              <AeroGelPill
                label="15 Active Skills"
                colorTop="#4ade80"
                colorBottom="#15803d"
                fontFamily={uiFont}
              />
            </div>

            <div style={{ display: "flex", gap: 18, flex: 1 }}>
              {categories.map((cat) => (
                <div
                  key={cat.title}
                  style={{
                    flex: 1,
                    borderRadius: 14,
                    padding: "16px 18px",
                    background: c.surfaceGrad,
                    border: `2px solid ${c.surfaceBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: 0.6,
                      color: cat.accent,
                      textTransform: "uppercase",
                    }}
                  >
                    {cat.title}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 9 }}>
                    {cat.items.map((tech) => (
                      <AeroGelPill
                        key={tech}
                        label={tech}
                        colorTop={cat.top}
                        colorBottom={cat.bot}
                        fontFamily={uiFont}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </XpLunaWindow>

        {/* WINDOW 5: WINDOWS MEDIA PLAYER 11 — LAMP (1998) */}
        <XpLunaWindow
          title="Windows Media Player — Now Playing ♪"
          iconLabel="♪"
          width={1048}
          height={196}
          fontFamily={uiFont}
          theme={theme}
        >
          <div
            style={{
              height: "100%",
              padding: "16px 26px",
              display: "flex",
              alignItems: "center",
              gap: 24,
              boxSizing: "border-box",
            }}
          >
            <div style={{ position: "relative", width: 150, height: 112, flexShrink: 0 }}>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 6,
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background:
                    "conic-gradient(#bae6fd, #38bdf8, #a7f3d0, #e0f2fe, #60a5fa, #bae6fd)",
                  border: "2.5px solid #ffffff",
                  transform: `rotate(${discRot}deg)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    backgroundColor: isDark ? "#082f49" : "#e0f2fe",
                    border: "3px solid #38bdf8",
                  }}
                />
              </div>

              <div
                style={{
                  position: "relative",
                  width: 108,
                  height: 108,
                  borderRadius: 10,
                  overflow: "hidden",
                  border: "2.5px solid #ffffff",
                  boxShadow: "0 6px 18px rgba(0, 20, 60, 0.45)",
                }}
              >
                <Img
                  src={staticFile("frutiger/lamp-cover.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 48%)",
                  }}
                />
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: c.heading, lineHeight: 1.1 }}>
                    Lamp — 1998
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: c.subText, marginTop: 2 }}>
                    Her Watch • Japanese City Pop &amp; Acoustic
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 4,
                    height: 48,
                    padding: "4px 10px",
                    borderRadius: 10,
                    backgroundColor: c.eqBg,
                    border: `1px solid ${c.surfaceBorder}`,
                  }}
                >
                  {eqBars.map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: 6,
                        height: h,
                        borderRadius: 3,
                        background:
                          idx % 3 === 0
                            ? "linear-gradient(180deg, #4ade80, #0d9488)"
                            : "linear-gradient(180deg, #38bdf8, #0268c4)",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: c.progressTrack,
                    border: `1.5px solid ${c.progressBorder}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${26 + progress * 58}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: "linear-gradient(90deg, #0284c7, #38bdf8, #4ade80)",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: monoFont,
                    fontSize: 12,
                    fontWeight: 700,
                    color: c.subText,
                    marginTop: 4,
                  }}
                >
                  <span>01:28</span>
                  <span>
                    {isDark
                      ? "STEREO • 192 KBPS • VISTA DARK AERO"
                      : "STEREO • 192 KBPS • WINDOWS MEDIA AERO"}
                  </span>
                  <span>04:12</span>
                </div>
              </div>
            </div>

            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: "50%",
                background:
                  "linear-gradient(180deg, #7dd3fc 0%, #0284c7 48%, #004ea8 55%, #38bdf8 100%)",
                border: "3px solid #ffffff",
                boxShadow:
                  "0 8px 24px rgba(56, 189, 248, 0.52), inset 0 2px 6px rgba(255,255,255,0.85)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${playPulse})`,
                position: "relative",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 4,
                  left: 10,
                  right: 10,
                  height: "42%",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.75), rgba(255,255,255,0.05))",
                }}
              />
              <svg width="30" height="30" viewBox="0 0 24 24" style={{ marginLeft: 4 }}>
                <path d="M 6 4 L 20 12 L 6 20 Z" fill="#ffffff" />
              </svg>
            </div>
          </div>
        </XpLunaWindow>

        {/* Bottom Glass Closing Pill above the Taskbar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 12,
          }}
        >
          <div
            style={{
              padding: "13px 38px",
              borderRadius: 999,
              background: c.pillBg,
              border: `2.5px solid ${c.pillBorder}`,
              boxShadow: isDark
                ? "0 10px 30px rgba(0, 0, 0, 0.55), 0 0 20px rgba(56,189,248,0.22)"
                : "0 10px 28px rgba(0, 58, 136, 0.32)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span style={{ fontSize: 20, color: c.accentBlue }}>✦</span>
            <span style={{ fontSize: 20, fontWeight: 800, color: c.heading }}>
              thanks for stopping by — Kazumi Majigami • github.com/Kzmmjgm
            </span>
            <span style={{ fontSize: 20, color: c.accentGreen }}>✦</span>
          </div>
        </div>
      </div>

      <XpTaskbar
        activeTab={`Kazumi_Majigami.exe • 🔥 ${KZ_STATS.currentStreak}d Streak`}
        clockText={isDark ? "VISTA DARK" : "WIN XP"}
        fontFamily={uiFont}
        theme={theme}
      />
    </AbsoluteFill>
  );
};
