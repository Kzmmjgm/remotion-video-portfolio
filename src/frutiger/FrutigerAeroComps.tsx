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

const { fontFamily: uiFont } = loadPlusJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

const { fontFamily: monoFont } = loadFiraCode("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

// ============================================================================
// 1. FRUTIGER AERO HERO BANNER (1200x460 • 20fps • 100f = 5.0s Seamless Loop)
// ============================================================================
export const FrutigerAeroHero: React.FC = () => {
  const { progress, tau } = useLoopAngle();

  // Gentle seamless hover on the XP Luna Glass Window
  const winFloatY = Math.sin(tau) * 5;
  // Moving glossy light reflection across the XP green/aqua progress bar
  const shimmerX = -120 + progress * 560;
  // Typing cursor blink (4 full cycles per 5s loop -> seamless!)
  const caretOpacity = Math.sin(tau * 4) > 0 ? 1 : 0;
  // Cycle between 2 clean status lines smoothly
  const showSecondLine = progress >= 0.5;
  const lineText = showSecondLine
    ? "> Programmatic Video • Remotion, React & 3D"
    : "> Software Developer • Clean Web & Mobile Apps";

  return (
    <AbsoluteFill style={{ fontFamily: uiFont }}>
      <FrutigerBlissBackdrop
        width={1200}
        height={460}
        showHills
        showFish
        bubbleCount={18}
      />

      {/* Left Authentic Windows XP Desktop Shortcut Icons */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 26,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {[
          { icon: "🌐", label: "Web Apps", bg: "linear-gradient(180deg, #67e8f9, #0284c7)" },
          { icon: "📱", label: "Flutter", bg: "linear-gradient(180deg, #93c5fd, #1d4ed8)" },
          { icon: "🎬", label: "Remotion", bg: "linear-gradient(180deg, #86efac, #16a34a)" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 5,
              width: 78,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: item.bg,
                border: "2px solid rgba(255,255,255,0.92)",
                boxShadow:
                  "0 6px 14px rgba(0,40,100,0.35), inset 0 2px 4px rgba(255,255,255,0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              {item.icon}
            </div>
            <span
              style={{
                color: "#ffffff",
                fontSize: 12,
                fontWeight: 800,
                textShadow: "0 1px 4px rgba(0, 32, 86, 0.95)",
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* CENTERPIECE: Floating Windows XP Luna / Aero Glass Window */}
      <div
        style={{
          position: "absolute",
          top: 34,
          left: 145,
          transform: `translateY(${winFloatY}px)`,
        }}
      >
        <XpLunaWindow
          title="C:\Users\Kazumi\Welcome.exe — Frutiger Aero Edition"
          iconLabel="✦"
          width={955}
          height={346}
          fontFamily={uiFont}
        >
          <div
            style={{
              padding: "24px 32px",
              display: "flex",
              alignItems: "center",
              gap: 32,
              height: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Left Glossy Frutiger Crystal Orb Badge */}
            <div
              style={{
                position: "relative",
                width: 176,
                height: 176,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="176"
                height="176"
                viewBox="0 0 176 176"
                style={{ position: "absolute", inset: 0 }}
              >
                <defs>
                  <radialGradient id="kazumi-orb" cx="35%" cy="28%" r="70%">
                    <stop offset="0%" stopColor="#e0f7ff" />
                    <stop offset="42%" stopColor="#38bdf8" />
                    <stop offset="82%" stopColor="#0268c4" />
                    <stop offset="100%" stopColor="#00449e" />
                  </radialGradient>
                </defs>
                <circle
                  cx="88"
                  cy="88"
                  r="82"
                  fill="url(#kazumi-orb)"
                  stroke="#ffffff"
                  strokeWidth="4"
                />
                {/* Glossy top-half Aero orb reflection */}
                <ellipse
                  cx="88"
                  cy="52"
                  rx="62"
                  ry="34"
                  fill="rgba(255,255,255,0.46)"
                />
                {/* Orbiting sparkle ring */}
                <circle
                  cx="88"
                  cy="88"
                  r="72"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="2"
                  strokeDasharray="10 8"
                  transform={`rotate(${progress * 360} 88 88)`}
                />
              </svg>
              <div
                style={{
                  position: "relative",
                  textAlign: "center",
                  color: "#ffffff",
                }}
              >
                <div
                  style={{
                    fontSize: 44,
                    fontWeight: 800,
                    letterSpacing: -1,
                    textShadow: "0 3px 12px rgba(0,36,96,0.75)",
                  }}
                >
                  KZM
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: 3,
                    color: "#e0f7ff",
                  }}
                >
                  XP // 2026
                </div>
              </div>
              {/* Pulsing XP Online Green Orb */}
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 12,
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "linear-gradient(180deg, #a7f3d0, #16a34a)",
                  border: "3px solid #ffffff",
                  boxShadow: "0 0 14px rgba(34,197,94,0.85)",
                }}
              />
            </div>

            {/* Right Identity & Interactive XP Progress Stack */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: 3.5,
                  color: "#0284c7",
                  textTransform: "uppercase",
                }}
              >
                ✦ WELCOME TO MY DIGITAL DESKTOP
              </div>

              <div
                style={{
                  marginTop: 4,
                  fontSize: 48,
                  fontWeight: 800,
                  color: "#032d6b",
                  letterSpacing: -0.8,
                  lineHeight: 1.08,
                  textShadow: "0 2px 0 rgba(255,255,255,0.9)",
                }}
              >
                Hi, I&apos;m{" "}
                <span style={{ color: "#0274db" }}>Kazumi Majigami</span>
              </div>

              {/* Monospace Terminal Status Line inside Frosted Aqua Strip */}
              <div
                style={{
                  marginTop: 12,
                  padding: "8px 16px",
                  borderRadius: 10,
                  backgroundColor: "rgba(255, 255, 255, 0.78)",
                  border: "1.5px solid #7dd3fc",
                  fontFamily: monoFont,
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#075985",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>
                  {lineText}
                  <span style={{ opacity: caretOpacity, color: "#0284c7" }}>
                    _
                  </span>
                </span>
                <span style={{ fontSize: 12, color: "#16a34a" }}>● READY</span>
              </div>

              {/* Authentic Glossy Windows XP Emerald-Aqua Progress Bar */}
              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#0369a1",
                    marginBottom: 5,
                  }}
                >
                  <span>Building simple, clean, and usable apps...</span>
                  <span>100% SYNCED</span>
                </div>
                <div
                  style={{
                    height: 18,
                    borderRadius: 999,
                    backgroundColor: "#dbeafe",
                    border: "1.5px solid #60a5fa",
                    padding: 2,
                    overflow: "hidden",
                    position: "relative",
                    boxShadow: "inset 0 2px 5px rgba(0,40,100,0.18)",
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
                    {/* Moving glossy Aero shimmer highlight */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        bottom: 0,
                        left: shimmerX,
                        width: 110,
                        background:
                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.75), transparent)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 3 Glossy Aero Gel Role Pills */}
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
      </div>

      {/* Iconic Windows XP Royal Blue Taskbar + Green Start Button */}
      <XpTaskbar
        activeTab="Kazumi_Majigami.exe"
        clockText="10:46 AM"
        fontFamily={uiFont}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. WINDOWS MEDIA PLAYER 11 / AERO NOW PLAYING (960x230 • 20fps • 80f Loop)
// ============================================================================
export const FrutigerAeroNowPlaying: React.FC = () => {
  const { progress, tau } = useLoopAngle();
  const discRot = progress * 360;
  const playPulse = 1 + Math.sin(tau * 2) * 0.05;

  // 18 smooth looping Aero Aqua equalizer bars
  const eqBars = Array.from({ length: 18 }, (_, i) => {
    const wave =
      0.28 +
      0.72 *
        Math.abs(
          Math.sin(tau * 2 + i * 0.55) * Math.cos(tau + i * 0.35),
        );
    return 10 + wave * 34;
  });

  return (
    <AbsoluteFill style={{ fontFamily: uiFont }}>
      <FrutigerBlissBackdrop
        width={960}
        height={230}
        showHills={false}
        showFish={false}
        bubbleCount={10}
      />

      {/* Centered Floating Windows Media Player 11 Glass Bar */}
      <div
        style={{
          position: "absolute",
          inset: "18px 24px",
        }}
      >
        <XpLunaWindow
          title="Windows Media Player — Now Playing ♪"
          iconLabel="♪"
          width={912}
          height={194}
          fontFamily={uiFont}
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
            {/* Left: CD Jewel Case with Kazumi's Lamp Cover + Spinning Aero CD */}
            <div
              style={{
                position: "relative",
                width: 148,
                height: 112,
                flexShrink: 0,
              }}
            >
              {/* Spinning Holographic CD peeking out on the right */}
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
                  boxShadow: "0 4px 14px rgba(0,50,120,0.3)",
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
                    backgroundColor: "#e0f2fe",
                    border: "3px solid #0284c7",
                  }}
                />
              </div>

              {/* Glossy CD Jewel Case Front Cover */}
              <div
                style={{
                  position: "relative",
                  width: 108,
                  height: 108,
                  borderRadius: 10,
                  overflow: "hidden",
                  border: "2.5px solid #ffffff",
                  boxShadow: "0 6px 18px rgba(0, 42, 110, 0.36)",
                }}
              >
                <Img
                  src={staticFile("frutiger/lamp-cover.jpg")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {/* Diagonal Frutiger glass sheen */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 48%)",
                  }}
                />
              </div>
            </div>

            {/* Middle: Song Metadata + Aqua Audio Spectrum + Scrubber */}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      color: "#032d6b",
                      lineHeight: 1.1,
                    }}
                  >
                    Lamp — 1998
                  </div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "#0284c7",
                      marginTop: 2,
                    }}
                  >
                    Her Watch • Japanese City Pop &amp; Acoustic
                  </div>
                </div>

                {/* Live Aqua-Emerald Audio Equalizer */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: 4,
                    height: 46,
                    padding: "4px 10px",
                    borderRadius: 10,
                    backgroundColor: "rgba(2, 104, 196, 0.1)",
                    border: "1px solid rgba(56,189,248,0.45)",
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

              {/* Glossy WMP11 Progress Scrubber */}
              <div style={{ marginTop: 14 }}>
                <div
                  style={{
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: "#dbeafe",
                    border: "1.5px solid #60a5fa",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${28 + progress * 54}%`,
                      height: "100%",
                      borderRadius: 999,
                      background:
                        "linear-gradient(90deg, #0284c7, #38bdf8, #4ade80)",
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
                    color: "#0369a1",
                    marginTop: 4,
                  }}
                >
                  <span>01:28</span>
                  <span>STEREO • 192 KBPS • FRUTIGER AUDIO</span>
                  <span>04:12</span>
                </div>
              </div>
            </div>

            {/* Right: Iconic Glowing Windows Media Player 11 Play Orb */}
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: "50%",
                background:
                  "linear-gradient(180deg, #7dd3fc 0%, #0284c7 48%, #004ea8 55%, #38bdf8 100%)",
                border: "3px solid #ffffff",
                boxShadow:
                  "0 8px 24px rgba(2, 132, 199, 0.52), inset 0 2px 6px rgba(255,255,255,0.85)",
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
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. FRUTIGER AERO CONTROL PANEL TOOLBOX (1200x430 • Crisp Still PNG!)
// ============================================================================
export const FrutigerAeroToolbox: React.FC = () => {
  const categories = [
    {
      title: "01 • Web & Interface",
      accent: "#0284c7",
      top: "#38bdf8",
      bot: "#0268c4",
      items: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5 & CSS3"],
    },
    {
      title: "02 • Backend & Core",
      accent: "#0d9488",
      top: "#34d399",
      bot: "#0f766e",
      items: ["Laravel", "PHP", "Python", "Java", "SQL"],
    },
    {
      title: "03 • Mobile & Motion",
      accent: "#2563eb",
      top: "#60a5fa",
      bot: "#1d4ed8",
      items: ["Flutter", "Dart", "Remotion", "Three.js", "UI / UX"],
    },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: uiFont }}>
      <FrutigerBlissBackdrop
        width={1200}
        height={430}
        showHills
        showFish={false}
        bubbleCount={12}
      />

      <div style={{ position: "absolute", inset: "26px 36px" }}>
        <XpLunaWindow
          title="Control Panel — Kazumi's Tech Stack & Creative Tools"
          iconLabel="⚙"
          width={1128}
          height={378}
          fontFamily={uiFont}
        >
          <div
            style={{
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              height: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Header Strip */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "2px solid rgba(56,189,248,0.45)",
                paddingBottom: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#032d6b" }}>
                  ✦ Installed Modules &amp; Frameworks
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0284c7" }}>
                  Turning complex ideas into simple, clean, and usable apps — plus programmatic video.
                </div>
              </div>
              <AeroGelPill
                label="15 Active Skills"
                colorTop="#4ade80"
                colorBottom="#15803d"
                fontFamily={uiFont}
              />
            </div>

            {/* 3 Aero Glass Category Cards */}
            <div style={{ display: "flex", gap: 20, flex: 1 }}>
              {categories.map((cat) => (
                <div
                  key={cat.title}
                  style={{
                    flex: 1,
                    borderRadius: 14,
                    padding: "18px 20px",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(219,244,255,0.82) 100%)",
                    border: "2px solid rgba(56,189,248,0.55)",
                    boxShadow: "0 8px 20px rgba(2, 104, 196, 0.14)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: 0.6,
                      color: cat.accent,
                      textTransform: "uppercase",
                    }}
                  >
                    {cat.title}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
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
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 4. FRUTIGER AERO HORIZON FOOTER (1200x180 • 20fps • 80f Seamless Loop)
// ============================================================================
export const FrutigerAeroFooter: React.FC = () => {
  const { tau } = useLoopAngle();
  const floatY = Math.sin(tau) * 4;

  return (
    <AbsoluteFill style={{ fontFamily: uiFont }}>
      <FrutigerBlissBackdrop
        width={1200}
        height={180}
        showHills
        showFish
        bubbleCount={14}
      />

      {/* Centered Frosted Glass Closing Pill */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${floatY}px)`,
        }}
      >
        <div
          style={{
            padding: "16px 42px",
            borderRadius: 999,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(214,244,255,0.85) 100%)",
            border: "2.5px solid #ffffff",
            boxShadow:
              "0 12px 32px rgba(0, 58, 136, 0.35), inset 0 2px 4px rgba(255,255,255,0.9)",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontSize: 22, color: "#0284c7" }}>✦</span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#032d6b",
              letterSpacing: 0.4,
            }}
          >
            thanks for stopping by — Kazumi Majigami
          </span>
          <span style={{ fontSize: 22, color: "#16a34a" }}>✦</span>
        </div>
      </div>

      <XpTaskbar
        activeTab="See you next time! — Kzmmjgm"
        clockText="WIN XP"
        fontFamily={uiFont}
      />
    </AbsoluteFill>
  );
};
