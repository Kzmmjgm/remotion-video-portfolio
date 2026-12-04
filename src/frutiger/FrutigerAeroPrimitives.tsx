import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

// Helper for 100% SEAMLESS LOOPING animations (frame 0 === durationInFrames!)
export const useLoopAngle = (): { progress: number; tau: number } => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = (frame % durationInFrames) / durationInFrames;
  return { progress, tau: progress * Math.PI * 2 };
};

// ============================================================================
// CRYSTAL FRUTIGER AERO WATER / SOAP BUBBLE (SVG Gloss + Specular Crescent)
// ============================================================================
export const AeroBubble: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly opacity?: number;
  readonly idSuffix: string;
}> = ({ cx, cy, r, opacity = 0.88, idSuffix }) => {
  const gradId = `bub-${idSuffix}`;
  return (
    <g opacity={opacity} transform={`translate(${cx}, ${cy})`}>
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="28%" stopColor="#e0f7ff" stopOpacity="0.45" />
          <stop offset="72%" stopColor="#38bdf8" stopOpacity="0.22" />
          <stop offset="92%" stopColor="#bae6fd" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <circle
        cx="0"
        cy="0"
        r={r}
        fill={`url(#${gradId})`}
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.2"
      />
      {/* Top-left curved glossy specular crescent */}
      <ellipse
        cx={-r * 0.3}
        cy={-r * 0.34}
        rx={r * 0.34}
        ry={r * 0.18}
        transform={`rotate(-32 ${-r * 0.3} ${-r * 0.34})`}
        fill="rgba(255,255,255,0.88)"
      />
      {/* Subtle bottom-right aqua bounce reflection */}
      <ellipse
        cx={r * 0.28}
        cy={r * 0.38}
        rx={r * 0.22}
        ry={r * 0.09}
        transform={`rotate(-25 ${r * 0.28} ${r * 0.38})`}
        fill="rgba(125,211,252,0.75)"
      />
    </g>
  );
};

// ============================================================================
// ICONIC FRUTIGER AERO TRANSLUCENT AQUATIC GLASS FISH (Seamless Swim!)
// ============================================================================
export const AeroGlassFish: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly flip?: boolean;
  readonly tailWag: number;
  readonly idSuffix: string;
}> = ({ x, y, scale = 1, flip = false, tailWag, idSuffix }) => {
  const fGrad = `fish-${idSuffix}`;
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
      opacity={0.78}
    >
      <defs>
        <linearGradient id={fGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.72" />
        </linearGradient>
      </defs>
      {/* Flowing translucent tail fin */}
      <path
        d={`M -34 0 C -58 ${-24 + tailWag}, -76 ${-18 + tailWag}, -84 ${-34 + tailWag * 1.3} C -68 ${-4 + tailWag * 0.4}, -68 ${4 + tailWag * 0.4}, -84 ${32 + tailWag * 1.3} C -74 ${16 + tailWag}, -56 ${22 + tailWag}, -34 0 Z`}
        fill={`url(#${fGrad})`}
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.2"
      />
      {/* Dorsal & ventral glass fins */}
      <path
        d="M -18 -14 C -4 -36, 18 -34, 24 -12 Z"
        fill="rgba(186, 230, 253, 0.65)"
      />
      <path
        d="M -14 14 C -2 30, 14 28, 20 12 Z"
        fill="rgba(56, 189, 248, 0.55)"
      />
      {/* Sleek fish body */}
      <path
        d="M -38 0 C -20 -24, 22 -24, 46 0 C 22 24, -20 24, -38 0 Z"
        fill={`url(#${fGrad})`}
        stroke="rgba(255,255,255,0.88)"
        strokeWidth="1.5"
      />
      {/* Glossy top-half Aero glass highlight */}
      <path
        d="M -26 -4 C -10 -18, 18 -18, 34 -4 C 16 -9, -10 -9, -26 -4 Z"
        fill="rgba(255,255,255,0.78)"
      />
      {/* Bright crystal eye */}
      <circle cx="27" cy="-3" r="4.2" fill="#0369a1" stroke="#ffffff" strokeWidth="1.6" />
      <circle cx="28.3" cy="-4.3" r="1.4" fill="#ffffff" />
    </g>
  );
};

// ============================================================================
// BLISSFUL BLUE FRUTIGER AERO SKY (LIGHT DAYTIME XP / DARK MIDNIGHT VISTA AURORA!)
// ============================================================================
export const FrutigerBlissBackdrop: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly showHills?: boolean;
  readonly showFish?: boolean;
  readonly bubbleCount?: number;
  readonly theme?: "light" | "dark";
}> = ({
  width,
  height,
  showHills = true,
  showFish = true,
  bubbleCount = 16,
  theme = "light",
}) => {
  const { progress, tau } = useLoopAngle();
  const isDark = theme === "dark";

  // Deterministic seamless looping bubbles
  const bubbles = Array.from({ length: bubbleCount }, (_, i) => {
    const baseX = ((i * 173 + 65) % (width - 80)) + 40;
    const sway = Math.sin(tau + i * 1.4) * (10 + (i % 4) * 5);
    const startY = (i * 97) % (height + 100);
    const y = ((startY - progress * (height + 120)) % (height + 120) + (height + 120)) % (height + 120) - 60;
    const r = 10 + (i % 5) * 7;
    return { cx: baseX + sway, cy: y, r, id: `b-${i}` };
  });

  // Twinkling stars for Midnight Dark Aero mode
  const stars = isDark
    ? Array.from({ length: 42 }, (_, i) => ({
        x: ((i * 211 + 37) % (width - 40)) + 20,
        y: ((i * 157 + 23) % (height - 260)) + 20,
        r: 1.2 + (i % 3) * 0.9,
        o: 0.35 + 0.55 * Math.abs(Math.sin(tau * 2 + i * 0.9)),
      }))
    : [];

  // Seamless looping aurora wave shift
  const waveShift = Math.sin(tau) * 32;
  const sunGlow = 0.85 + 0.15 * Math.sin(tau);

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? "linear-gradient(180deg, #020817 0%, #061b3d 28%, #0a3463 60%, #0d5073 86%, #0b3c54 100%)"
          : "linear-gradient(180deg, #0058c4 0%, #0d82eb 30%, #38bdf8 62%, #a5ecff 88%, #e0f9ff 100%)",
        overflow: "hidden",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          {/* Radiant Sunlit / Moonlit Aura Glow */}
          <radialGradient id="aero-sun" cx="18%" cy="12%" r="55%">
            <stop
              offset="0%"
              stopColor={isDark ? "#38bdf8" : "#ffffff"}
              stopOpacity={(isDark ? 0.42 : 0.92) * sunGlow}
            />
            <stop
              offset="28%"
              stopColor={isDark ? "#2dd4bf" : "#bae6fd"}
              stopOpacity={(isDark ? 0.22 : 0.48) * sunGlow}
            />
            <stop offset="68%" stopColor="#38bdf8" stopOpacity={isDark ? 0.06 : 0.12} />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>

          {/* Glossy Frutiger Aurora Ribbon */}
          <linearGradient id="aero-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isDark ? "#38bdf8" : "#ffffff"} stopOpacity="0.04" />
            <stop
              offset="35%"
              stopColor={isDark ? "#2dd4bf" : "#e0f7ff"}
              stopOpacity={isDark ? 0.32 : 0.52}
            />
            <stop
              offset="65%"
              stopColor={isDark ? "#38bdf8" : "#67e8f9"}
              stopOpacity={isDark ? 0.28 : 0.44}
            />
            <stop offset="100%" stopColor={isDark ? "#34d399" : "#ffffff"} stopOpacity="0.04" />
          </linearGradient>

          {/* Rolling Bliss Hills (Sunlit Emerald vs Moonlit Deep Teal-Aurora) */}
          <linearGradient id="bliss-hill-back" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? "#0d9488" : "#34d399"} />
            <stop offset="55%" stopColor={isDark ? "#065f46" : "#059669"} />
            <stop offset="100%" stopColor={isDark ? "#022c22" : "#047857"} />
          </linearGradient>
          <linearGradient id="bliss-hill-front" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isDark ? "#14b8a6" : "#86efac"} />
            <stop offset="32%" stopColor={isDark ? "#047857" : "#22c55e"} />
            <stop offset="100%" stopColor={isDark ? "#042f2e" : "#0d9488"} />
          </linearGradient>
        </defs>

        {/* Sunlit / Moonlit Lens Flare Aura */}
        <rect width={width} height={height} fill="url(#aero-sun)" />

        {/* Midnight Twinkling Stars (Dark Aero Mode) */}
        {stars.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={idx % 3 === 0 ? "#7dd3fc" : "#ffffff"}
            opacity={s.o}
          />
        ))}

        {/* Subtle Luminous Bokeh Orbs */}
        {[
          { x: width * 0.14, y: height * 0.24, r: 58, o: isDark ? 0.1 : 0.24 },
          { x: width * 0.27, y: height * 0.36, r: 34, o: isDark ? 0.1 : 0.2 },
          { x: width * 0.82, y: height * 0.22, r: 74, o: isDark ? 0.1 : 0.2 },
          { x: width * 0.91, y: height * 0.42, r: 40, o: isDark ? 0.08 : 0.18 },
        ].map((orb, idx) => (
          <circle
            key={idx}
            cx={orb.x + Math.cos(tau + idx) * 14}
            cy={orb.y + Math.sin(tau + idx) * 10}
            r={orb.r}
            fill={isDark ? "#38bdf8" : "#ffffff"}
            opacity={orb.o}
          />
        ))}

        {/* Soft Billowing Bliss Clouds (Daytime) */}
        {!isDark ? (
          <g opacity="0.55" transform={`translate(${Math.sin(tau) * 18}, 0)`}>
            <ellipse cx={width * 0.78} cy={height * 0.18} rx="150" ry="38" fill="#ffffff" />
            <ellipse cx={width * 0.73} cy={height * 0.15} rx="92" ry="34" fill="#ffffff" />
            <ellipse cx={width * 0.84} cy={height * 0.2} rx="100" ry="30" fill="#e0f2fe" />
            <ellipse cx={width * 0.22} cy={height * 0.22} rx="120" ry="28" fill="#ffffff" opacity="0.7" />
          </g>
        ) : null}

        {/* Flowing Frutiger Aero Luminous Aurora Wave Ribbons */}
        <path
          d={`M -60 ${height * 0.62 + waveShift} C ${width * 0.28} ${height * 0.26 - waveShift}, ${width * 0.64} ${height * 0.82 + waveShift}, ${width + 60} ${height * 0.38 - waveShift} L ${width + 60} ${height * 0.56 - waveShift} C ${width * 0.64} ${height * 0.96 + waveShift}, ${width * 0.28} ${height * 0.44 - waveShift}, -60 ${height * 0.76 + waveShift} Z`}
          fill="url(#aero-ribbon)"
        />
        <path
          d={`M -60 ${height * 0.45 - waveShift * 0.6} C ${width * 0.35} ${height * 0.72 + waveShift * 0.6}, ${width * 0.7} ${height * 0.18 - waveShift * 0.6}, ${width + 60} ${height * 0.54 + waveShift * 0.6}`}
          fill="none"
          stroke={isDark ? "rgba(56,189,248,0.45)" : "rgba(255,255,255,0.55)"}
          strokeWidth="2.5"
        />

        {/* Optional Translucent Aquatic Glass Fish */}
        {showFish ? (
          <>
            <AeroGlassFish
              x={((progress * (width + 260) + 120) % (width + 260)) - 130}
              y={height * 0.3 + Math.sin(tau * 2) * 14}
              scale={0.85}
              tailWag={Math.sin(tau * 4) * 9}
              idSuffix="f1"
            />
            <AeroGlassFish
              x={width + 130 - ((progress * (width + 260) + 520) % (width + 260))}
              y={height * 0.62 + Math.cos(tau * 2) * 12}
              scale={0.62}
              flip
              tailWag={Math.cos(tau * 4) * 8}
              idSuffix="f2"
            />
          </>
        ) : null}

        {/* Rolling Windows XP Bliss Hills */}
        {showHills ? (
          <>
            <path
              d={`M -40 ${height} L -40 ${height * 0.78} Q ${width * 0.28} ${height * 0.58}, ${width * 0.62} ${height * 0.76} T ${width + 40} ${height * 0.68} L ${width + 40} ${height} Z`}
              fill="url(#bliss-hill-back)"
              opacity="0.88"
            />
            <path
              d={`M -40 ${height} L -40 ${height * 0.86} Q ${width * 0.34} ${height * 0.7}, ${width * 0.72} ${height * 0.84} T ${width + 40} ${height * 0.78} L ${width + 40} ${height} Z`}
              fill="url(#bliss-hill-front)"
              opacity="0.92"
            />
            {/* Glossy sunlit / bioluminescent rim highlight along hill crest */}
            <path
              d={`M -40 ${height * 0.86} Q ${width * 0.34} ${height * 0.7}, ${width * 0.72} ${height * 0.84} T ${width + 40} ${height * 0.78}`}
              fill="none"
              stroke={isDark ? "rgba(94,234,212,0.55)" : "rgba(255,255,255,0.58)"}
              strokeWidth="2.5"
            />
          </>
        ) : null}

        {/* Rising Translucent Crystal Water Bubbles */}
        {bubbles.map((b) => (
          <AeroBubble
            key={b.id}
            cx={b.cx}
            cy={b.cy}
            r={b.r}
            idSuffix={b.id}
            opacity={isDark ? 0.68 : 0.82}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// AUTHENTIC WINDOWS XP LUNA (LIGHT) / WINDOWS VISTA SMOKED AERO GLASS (DARK)
// ============================================================================
export const XpLunaWindow: React.FC<{
  readonly title: string;
  readonly iconLabel?: string;
  readonly width: number;
  readonly height?: number;
  readonly fontFamily: string;
  readonly theme?: "light" | "dark";
  readonly children: React.ReactNode;
}> = ({ title, iconLabel = "✦", width, height, fontFamily, theme = "light", children }) => {
  const isDark = theme === "dark";
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 14,
        overflow: "hidden",
        backgroundColor: isDark ? "rgba(7, 17, 36, 0.86)" : "rgba(240, 250, 255, 0.84)",
        border: isDark ? "2px solid rgba(56, 189, 248, 0.62)" : "2.5px solid #0b57c4",
        boxShadow: isDark
          ? "0 20px 54px rgba(0, 0, 0, 0.68), 0 0 24px rgba(56, 189, 248, 0.16), 0 0 0 1.5px rgba(186,230,253,0.22) inset"
          : "0 18px 48px rgba(0, 42, 110, 0.42), 0 0 0 2px rgba(255,255,255,0.72) inset",
        display: "flex",
        flexDirection: "column",
        fontFamily,
      }}
    >
      {/* Glossy Titlebar: Royal Blue XP (Light) vs Smoked Sapphire Vista Glass (Dark) */}
      <div
        style={{
          height: 40,
          padding: "0 12px 0 14px",
          background: isDark
            ? "linear-gradient(180deg, rgba(56,189,248,0.46) 0%, rgba(14,52,102,0.92) 38%, rgba(6,24,56,0.96) 54%, rgba(12,68,128,0.9) 100%)"
            : "linear-gradient(180deg, #5daeff 0%, #2478f0 22%, #0a57cf 52%, #0046b8 62%, #2b82f2 100%)",
          borderBottom: isDark ? "1.5px solid rgba(56,189,248,0.45)" : "1.5px solid #003899",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        {/* Top white Aero gloss sheen */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 8,
            right: 8,
            height: 12,
            borderRadius: 8,
            background: isDark
              ? "linear-gradient(180deg, rgba(224,242,254,0.34), rgba(255,255,255,0.02))"
              : "linear-gradient(180deg, rgba(255,255,255,0.52), rgba(255,255,255,0.02))",
            pointerEvents: "none",
          }}
        />

        {/* Window Icon + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, zIndex: 1 }}>
          <div
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              background: isDark
                ? "linear-gradient(180deg, #38bdf8, #0369a1)"
                : "linear-gradient(180deg, #93e8ff, #0284c7)",
              border: "1.5px solid rgba(255,255,255,0.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 900,
              color: "#ffffff",
              boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
            }}
          >
            {iconLabel}
          </div>
          <span
            style={{
              color: isDark ? "#e0f2fe" : "#ffffff",
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: 0.4,
              textShadow: "0 1px 4px rgba(0, 14, 42, 0.95)",
            }}
          >
            {title}
          </span>
        </div>

        {/* Glossy Minimize / Maximize / Red Close Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, zIndex: 1 }}>
          {["—", "□"].map((sym, idx) => (
            <div
              key={idx}
              style={{
                width: 25,
                height: 24,
                borderRadius: 5,
                background: isDark
                  ? "linear-gradient(180deg, rgba(125,211,252,0.45) 0%, rgba(14,74,132,0.85) 50%, rgba(8,47,94,0.95) 100%)"
                  : "linear-gradient(180deg, #7cc4ff 0%, #2478f0 48%, #0e59cc 55%, #4095ff 100%)",
                border: "1.5px solid rgba(255,255,255,0.75)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: 13,
                fontWeight: 900,
                boxShadow: "0 1px 3px rgba(0,0,0,0.4)",
              }}
            >
              {sym}
            </div>
          ))}
          <div
            style={{
              width: 25,
              height: 24,
              borderRadius: 5,
              background:
                "linear-gradient(180deg, #ffa894 0%, #ea472b 48%, #c4230e 55%, #ec5b42 100%)",
              border: "1.5px solid rgba(255,255,255,0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 15,
              fontWeight: 900,
              boxShadow: "0 1px 3px rgba(0,0,0,0.45)",
            }}
          >
            ×
          </div>
        </div>
      </div>

      {/* Frosted Aero Window Content Area */}
      <div
        style={{
          flex: 1,
          position: "relative",
          background: isDark
            ? "linear-gradient(180deg, rgba(10,24,50,0.9) 0%, rgba(6,16,36,0.94) 100%)"
            : "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(224,244,255,0.86) 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

// ============================================================================
// WINDOWS XP TASKBAR (LIGHT) / WINDOWS VISTA DARK GLASS TASKBAR (DARK)
// ============================================================================
export const XpTaskbar: React.FC<{
  readonly activeTab: string;
  readonly clockText?: string;
  readonly fontFamily: string;
  readonly theme?: "light" | "dark";
}> = ({ activeTab, clockText = "10:46 AM", fontFamily, theme = "light" }) => {
  const isDark = theme === "dark";
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 44,
        background: isDark
          ? "linear-gradient(180deg, rgba(56,189,248,0.34) 0%, rgba(10,28,58,0.94) 24%, rgba(4,12,28,0.98) 54%, rgba(8,26,56,0.96) 100%)"
          : "linear-gradient(180deg, #4b96f7 0%, #246ce0 16%, #195cd4 50%, #1651bf 85%, #2d77eb 100%)",
        borderTop: isDark ? "2px solid rgba(56,189,248,0.7)" : "2px solid #75baff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily,
        boxShadow: "0 -6px 20px rgba(0, 12, 36, 0.5)",
      }}
    >
      {/* Left: Green Start Button (XP Light) / Glowing Aurora Start Button (Dark) + Active Tab */}
      <div style={{ display: "flex", alignItems: "center", height: "100%", gap: 14 }}>
        <div
          style={{
            height: "100%",
            padding: "0 24px 0 16px",
            borderTopRightRadius: 18,
            borderBottomRightRadius: 18,
            background: isDark
              ? "linear-gradient(180deg, #34d399 0%, #0d9488 34%, #065f46 65%, #0ea5e9 100%)"
              : "linear-gradient(180deg, #8ee86c 0%, #44b932 22%, #2f9c1f 55%, #278a18 85%, #46b835 100%)",
            borderRight: isDark ? "2px solid rgba(94,234,212,0.8)" : "2px solid #1e6b12",
            boxShadow: isDark
              ? "2px 0 16px rgba(45,212,191,0.45), inset 0 2px 3px rgba(255,255,255,0.55)"
              : "2px 0 10px rgba(0,0,0,0.35), inset 0 2px 3px rgba(255,255,255,0.65)",
            display: "flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <rect x="2" y="3" width="9" height="8" rx="1.5" fill="#ff5722" transform="skewY(-6)" />
            <rect x="13" y="4" width="9" height="8" rx="1.5" fill="#8bc34a" transform="skewY(6)" />
            <rect x="2" y="13" width="9" height="8" rx="1.5" fill="#29b6f6" transform="skewY(-6)" />
            <rect x="13" y="14" width="9" height="8" rx="1.5" fill="#ffca28" transform="skewY(6)" />
          </svg>
          <span
            style={{
              color: "#ffffff",
              fontSize: 21,
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: 0.5,
              textShadow: "0 1px 4px rgba(0, 32, 24, 0.85)",
            }}
          >
            start
          </span>
        </div>

        {/* Active Taskbar Window Tab */}
        <div
          style={{
            height: 32,
            padding: "0 16px",
            borderRadius: 6,
            background: isDark
              ? "linear-gradient(180deg, rgba(56,189,248,0.35) 0%, rgba(12,52,102,0.88) 55%, rgba(14,74,132,0.92) 100%)"
              : "linear-gradient(180deg, #1b54b8 0%, #2a6fe0 50%, #3a82f2 100%)",
            border: isDark
              ? "1.5px solid rgba(125, 211, 252, 0.75)"
              : "1.5px solid rgba(147, 209, 255, 0.72)",
            boxShadow: "inset 0 2px 5px rgba(0, 24, 80, 0.5)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#ffffff",
            fontSize: 14,
            fontWeight: 700,
          }}
        >
          <span style={{ color: "#5eead4" }}>●</span>
          <span>{activeTab}</span>
        </div>

        <div
          style={{
            height: 32,
            padding: "0 14px",
            borderRadius: 6,
            background: isDark
              ? "rgba(15, 42, 82, 0.75)"
              : "linear-gradient(180deg, #5daeff 0%, #2c7cf0 50%, #1f68db 100%)",
            border: isDark
              ? "1px solid rgba(56,189,248,0.45)"
              : "1px solid rgba(255,255,255,0.45)",
            display: "flex",
            alignItems: "center",
            gap: 7,
            color: "#bae6fd",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          <span>♪</span>
          <span>Lamp - 1998.mp3</span>
        </div>
      </div>

      {/* Right: System Tray + Clock */}
      <div
        style={{
          height: "100%",
          padding: "0 18px",
          background: isDark
            ? "linear-gradient(180deg, rgba(14,116,144,0.85) 0%, rgba(8,47,73,0.96) 100%)"
            : "linear-gradient(180deg, #32b4fa 0%, #1291e6 45%, #0c7fd1 100%)",
          borderLeft: isDark ? "2px solid rgba(56,189,248,0.5)" : "2px solid #0b5cb5",
          boxShadow: "inset 0 2px 3px rgba(255,255,255,0.3)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: "#e0f2fe",
          fontSize: 14,
          fontWeight: 800,
          textShadow: "0 1px 2px rgba(0,20,50,0.8)",
        }}
      >
        <span style={{ fontSize: 13, opacity: 0.92 }}>{isDark ? "ID • 🌙" : "ID • ✦"}</span>
        <span>{clockText}</span>
      </div>
    </div>
  );
};

// ============================================================================
// GLOSSY 2007 FRUTIGER AERO GEL PILL / BADGE
// ============================================================================
export const AeroGelPill: React.FC<{
  readonly label: string;
  readonly sub?: string;
  readonly colorTop?: string;
  readonly colorBottom?: string;
  readonly fontFamily: string;
}> = ({
  label,
  sub,
  colorTop = "#38bdf8",
  colorBottom = "#0268c4",
  fontFamily,
}) => {
  return (
    <div
      style={{
        position: "relative",
        padding: "9px 18px",
        borderRadius: 999,
        background: `linear-gradient(180deg, ${colorTop} 0%, ${colorBottom} 100%)`,
        border: "1.5px solid rgba(255,255,255,0.88)",
        boxShadow:
          "0 6px 16px rgba(2, 104, 196, 0.32), inset 0 1px 2px rgba(255,255,255,0.8)",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        overflow: "hidden",
        fontFamily,
      }}
    >
      {/* Top-half curved glass reflection */}
      <div
        style={{
          position: "absolute",
          top: 1,
          left: 4,
          right: 4,
          height: "48%",
          borderRadius: 999,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.68), rgba(255,255,255,0.08))",
          pointerEvents: "none",
        }}
      />
      <span
        style={{
          position: "relative",
          color: "#ffffff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: 0.3,
          textShadow: "0 1px 3px rgba(0,30,80,0.65)",
        }}
      >
        {label}
      </span>
      {sub ? (
        <span
          style={{
            position: "relative",
            color: "#e0f7ff",
            fontSize: 12,
            fontWeight: 700,
            opacity: 0.92,
          }}
        >
          {sub}
        </span>
      ) : null}
    </div>
  );
};
