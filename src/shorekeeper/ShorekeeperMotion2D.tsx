import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// ============================================================================
// 1. PURE 2D SVG ANIMATED LUMINOUS BUTTERFLY SWARM (Signature Shorekeeper Motif!)
// ============================================================================
const BUTTERFLIES = [
  { x0: 120, y0: 1680, speedY: 4.2, ampX: 65, freq: 0.04, size: 54, phase: 0, gold: false },
  { x0: 880, y0: 1520, speedY: 3.6, ampX: -55, freq: 0.035, size: 46, phase: 1.4, gold: true },
  { x0: 310, y0: 1240, speedY: 3.1, ampX: 50, freq: 0.045, size: 38, phase: 2.6, gold: false },
  { x0: 760, y0: 1820, speedY: 4.6, ampX: -70, freq: 0.038, size: 60, phase: 0.8, gold: false },
  { x0: 540, y0: 1050, speedY: 2.8, ampX: 48, freq: 0.05, size: 34, phase: 3.7, gold: true },
  { x0: 190, y0: 780, speedY: 3.4, ampX: -45, freq: 0.042, size: 42, phase: 5.1, gold: false },
  { x0: 920, y0: 860, speedY: 3.9, ampX: 52, freq: 0.048, size: 48, phase: 2.1, gold: false },
  { x0: 450, y0: 1900, speedY: 4.0, ampX: -60, freq: 0.036, size: 44, phase: 4.3, gold: true },
];

export const SvgButterfly: React.FC<{
  readonly size: number;
  readonly flap: number;
  readonly color?: string;
  readonly accent?: string;
}> = ({ size, flap, color = "#38bdf8", accent = "#e0f2fe" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    style={{
      overflow: "visible",
      filter: `drop-shadow(0 0 10px ${color})`,
    }}
  >
    {/* Left Wings (flapping smoothly in 2D!) */}
    <g transform={`translate(50,50) scale(${flap}, 1) translate(-50,-50)`}>
      <path
        d="M50 48 C34 16, 4 14, 10 44 C14 58, 34 58, 50 52 Z"
        fill={color}
        fillOpacity="0.88"
      />
      <path
        d="M50 52 C32 58, 16 74, 26 86 C36 92, 46 76, 50 58 Z"
        fill={accent}
        fillOpacity="0.8"
      />
    </g>
    {/* Right Wings */}
    <g transform={`translate(50,50) scale(${flap}, 1) translate(-50,-50)`}>
      <path
        d="M50 48 C66 16, 96 14, 90 44 C86 58, 66 58, 50 52 Z"
        fill={color}
        fillOpacity="0.88"
      />
      <path
        d="M50 52 C68 58, 84 74, 74 86 C64 92, 54 76, 50 58 Z"
        fill={accent}
        fillOpacity="0.8"
      />
    </g>
    {/* Glowing Body Core */}
    <ellipse cx="50" cy="54" rx="2.8" ry="12" fill="#ffffff" />
  </svg>
);

export const ButterflySwarm2D: React.FC<{ readonly count?: number }> = ({
  count = 8,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {BUTTERFLIES.slice(0, count).map((b, i) => {
        const y = ((((b.y0 - frame * b.speedY) % 2100) + 2100) % 2100) - 90;
        const x = b.x0 + Math.sin(frame * b.freq + b.phase) * b.ampX;
        const flap = 0.32 + 0.68 * Math.abs(Math.sin(frame * 0.28 + b.phase));
        const tilt = Math.cos(frame * b.freq + b.phase) * 18;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              rotate: `${tilt}deg`,
              opacity: 0.85,
            }}
          >
            <SvgButterfly
              size={b.size}
              flap={flap}
              color={b.gold ? "#fde047" : "#38bdf8"}
              accent={b.gold ? "#fef9c3" : "#bae6fd"}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. ULTRA-GRAFIS 2D TETHYS SYSTEM BLUEPRINT GRID + LASER SCAN HUD
// ============================================================================
const STAR_POINTS = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 197 + 60) % 980 + 50,
  y: (i * 263 + 120) % 1700 + 100,
  size: 10 + (i % 4) * 5,
  phase: i * 0.9,
}));

export const TethysGridBackdrop2D: React.FC<{
  readonly accent?: string;
  readonly showScanline?: boolean;
}> = ({ accent = "#38bdf8", showScanline = true }) => {
  const frame = useCurrentFrame();
  const scanY = (frame * 12) % 1920;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 32%, #0c1d3d 0%, #050b1c 62%, #02050e 100%)",
        overflow: "hidden",
      }}
    >
      {/* Crisp 2D Architectural Vector Grid */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.22 }}
      >
        <defs>
          <pattern
            id="tethys-grid"
            width="90"
            height="90"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 90 0 L 0 0 0 90"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
            />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#tethys-grid)" />
        {/* Large Diagonal Graphic Accent Stripes */}
        <line
          x1="-100"
          y1="420"
          x2="1180"
          y2="140"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="12 10"
        />
        <line
          x1="-100"
          y1="1580"
          x2="1180"
          y2="1320"
          stroke="#fde047"
          strokeWidth="1.8"
          strokeDasharray="8 12"
        />
      </svg>

      {/* Twinkling 4-Point Astral Star Sparkles */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        {STAR_POINTS.map((s, idx) => {
          const op = 0.25 + 0.75 * Math.abs(Math.sin(frame * 0.06 + s.phase));
          const r = s.size;
          return (
            <path
              key={idx}
              d={`M ${s.x} ${s.y - r} Q ${s.x} ${s.y} ${s.x + r} ${s.y} Q ${s.x} ${s.y} ${s.x} ${s.y + r} Q ${s.x} ${s.y} ${s.x - r} ${s.y} Q ${s.x} ${s.y} ${s.x} ${s.y - r} Z`}
              fill={idx % 3 === 0 ? "#fde047" : "#bae6fd"}
              opacity={op}
            />
          );
        })}
      </svg>

      {/* Moving Cyan Tethys Laser Scanline */}
      {showScanline ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanY,
            height: 3,
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            boxShadow: `0 0 22px ${accent}`,
            opacity: 0.45,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

// ============================================================================
// 3. ACT 2: LITERAL 2D ANIMATED TETHYS SYSTEM NETWORK DIAGRAM (SVG STROKE DRAW!)
// ============================================================================
export const TethysNetworkDiagram2D: React.FC<{
  readonly localFrame: number;
  readonly fontFamily: string;
}> = ({ localFrame, fontFamily }) => {
  const draw1 = interpolate(localFrame, [0, 24], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const draw2 = interpolate(localFrame, [18, 42], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const radarAngle = (localFrame * 6) % 360;
  const pulse = 1 + 0.08 * Math.sin(localFrame * 0.22);

  return (
    <div style={{ width: 920, height: 500, position: "relative" }}>
      <svg width="920" height="500" viewBox="0 0 920 500">
        {/* Animated self-drawing connecting lines */}
        <line
          x1="180"
          y1="250"
          x2="460"
          y2="140"
          stroke="#38bdf8"
          strokeWidth="5"
          strokeDasharray="420"
          strokeDashoffset={draw1}
        />
        <line
          x1="460"
          y1="140"
          x2="740"
          y2="250"
          stroke="#f87171"
          strokeWidth="5"
          strokeDasharray="420"
          strokeDashoffset={draw2}
        />
        <line
          x1="180"
          y1="250"
          x2="740"
          y2="250"
          stroke="#fde047"
          strokeWidth="2.5"
          strokeDasharray="10 10"
          opacity="0.65"
        />

        {/* Node 1: BLACK SHORES */}
        <g transform="translate(180,250)">
          <polygon
            points="0,-68 59,-34 59,34 0,68 -59,34 -59,-34"
            fill="rgba(8,22,48,0.92)"
            stroke="#38bdf8"
            strokeWidth="4"
          />
          <circle r="18" fill="#38bdf8" />
        </g>

        {/* Node 2: TETHYS SYSTEM (Center Core) */}
        <g transform={`translate(460,140) scale(${pulse})`}>
          <circle
            r="84"
            fill="rgba(8,25,58,0.94)"
            stroke="#fde047"
            strokeWidth="4"
          />
          <circle
            r="64"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.5"
            strokeDasharray="8 6"
          />
          <polygon points="0,-32 28,0 0,32 -28,0" fill="#fde047" />
        </g>

        {/* Node 3: LAMENT RADAR ALERT */}
        <g transform="translate(740,250)">
          <circle
            r="72"
            fill="rgba(45,10,20,0.9)"
            stroke="#f87171"
            strokeWidth="4"
          />
          <circle
            r="44"
            fill="none"
            stroke="#f87171"
            strokeWidth="2"
            opacity="0.6"
          />
          <line
            x1="0"
            y1="0"
            x2={Math.cos((radarAngle * Math.PI) / 180) * 68}
            y2={Math.sin((radarAngle * Math.PI) / 180) * 68}
            stroke="#fca5a5"
            strokeWidth="4"
          />
          <circle r="10" fill="#ef4444" />
        </g>
      </svg>

      {/* Crisp Node Labels */}
      <div
        style={{
          position: "absolute",
          left: 55,
          top: 334,
          width: 250,
          textAlign: "center",
          fontFamily,
          fontSize: 30,
          fontWeight: 900,
          color: "#7dd3fc",
        }}
      >
        BLACK SHORES
      </div>
      <div
        style={{
          position: "absolute",
          left: 310,
          top: 238,
          width: 300,
          textAlign: "center",
          fontFamily,
          fontSize: 32,
          fontWeight: 900,
          color: "#fde047",
        }}
      >
        TETHYS SYSTEM
      </div>
      <div
        style={{
          position: "absolute",
          left: 615,
          top: 334,
          width: 250,
          textAlign: "center",
          fontFamily,
          fontSize: 30,
          fontWeight: 900,
          color: "#fca5a5",
        }}
      >
        LAMENT RADAR
      </div>
    </div>
  );
};

// ============================================================================
// 4. ACT 3: ANIMATED 2D GRAND PIANO KEYS + DUAL CONVERGING FREQUENCY WAVES!
// ============================================================================
const MELODY_SEQ = [0, 2, 4, 7, 5, 4, 2, 3, 6, 8, 10, 7, 9, 11];

export const AnimatedPianoKeys2D: React.FC = () => {
  const frame = useCurrentFrame();
  const activeKey = MELODY_SEQ[Math.floor(frame / 7) % MELODY_SEQ.length];
  const prevKey = MELODY_SEQ[(Math.floor(frame / 7) + MELODY_SEQ.length - 1) % MELODY_SEQ.length];
  const whiteKeys = Array.from({ length: 12 }, (_, i) => i);
  const blackPositions = [0, 1, 3, 4, 5, 7, 8, 10];

  return (
    <div
      style={{
        position: "relative",
        width: 900,
        height: 155,
        display: "flex",
        gap: 6,
        padding: 10,
        borderRadius: 16,
        backgroundColor: "rgba(4, 10, 26, 0.85)",
        border: "2px solid rgba(56, 189, 248, 0.55)",
        boxShadow: "0 18px 45px rgba(0,0,0,0.7)",
      }}
    >
      {whiteKeys.map((k) => {
        const isLit = k === activeKey;
        const isTail = k === prevKey;
        return (
          <div
            key={k}
            style={{
              flex: 1,
              height: "100%",
              borderRadius: "4px 4px 10px 10px",
              background: isLit
                ? "linear-gradient(180deg, #38bdf8, #fde047)"
                : isTail
                  ? "linear-gradient(180deg, #bae6fd, #e0f2fe)"
                  : "linear-gradient(180deg, #f8fafc, #cbd5e1)",
              boxShadow: isLit ? "0 0 28px #38bdf8" : "none",
              translate: isLit ? "0px 6px" : "0px 0px",
            }}
          />
        );
      })}
      {/* Black Piano Keys Overlay */}
      {blackPositions.map((idx) => (
        <div
          key={`b-${idx}`}
          style={{
            position: "absolute",
            top: 10,
            left: 10 + (idx + 1) * 74 - 22,
            width: 40,
            height: 86,
            borderRadius: "0 0 8px 8px",
            backgroundColor: "#070c1a",
            border: "1px solid rgba(56,189,248,0.35)",
          }}
        />
      ))}
    </div>
  );
};

export const DualFrequencyWaves2D: React.FC<{
  readonly mergeProgress: number;
}> = ({ mergeProgress }) => {
  const frame = useCurrentFrame();
  const buildWave = (yCenter: number, phaseShift: number, amp: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 920; x += 16) {
      const y =
        yCenter +
        Math.sin(x * 0.022 - frame * 0.16 + phaseShift) * amp * Math.sin((x / 920) * Math.PI);
      pts.push(`${x === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const sep = (1 - mergeProgress) * 46;
  const shorePath = buildWave(100 - sep, 0, 34);
  const roverPath = buildWave(100 + sep, 1.4 * (1 - mergeProgress), 34);

  return (
    <svg width="920" height="200" viewBox="0 0 920 200">
      <path
        d={shorePath}
        fill="none"
        stroke="#38bdf8"
        strokeWidth="6"
        style={{ filter: "drop-shadow(0 0 14px #38bdf8)" }}
      />
      <path
        d={roverPath}
        fill="none"
        stroke="#fde047"
        strokeWidth="6"
        style={{ filter: "drop-shadow(0 0 14px #fde047)" }}
      />
    </svg>
  );
};

// ============================================================================
// 5. ACT 4: LITERAL 2D 3-STAGE STELLAREALM EVOLUTION DIAGRAM
// ============================================================================
export const StellarealmDiagram2D: React.FC<{
  readonly stage: 1 | 2 | 3;
  readonly stageFrame: number;
  readonly fontFamily: string;
}> = ({ stage, stageFrame, fontFamily }) => {
  const frame = useCurrentFrame();
  const pop = interpolate(stageFrame, [0, 12], [0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 160 }),
  });

  const critRateVal =
    stage >= 2
      ? interpolate(stage === 2 ? stageFrame : 20, [0, 18], [0, 12.5], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }).toFixed(1)
      : "0.0";

  const critDmgVal =
    stage === 3
      ? Math.round(
          interpolate(stageFrame, [0, 18], [0, 25], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        )
      : 0;

  return (
    <div
      style={{
        position: "relative",
        width: 780,
        height: 780,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        scale: `${pop}`,
      }}
    >
      <svg width="780" height="780" viewBox="0 0 780 780">
        {/* Stage 1: Outer Stellarealm Ring (Heal) */}
        <circle
          cx="390"
          cy="390"
          r="155"
          fill="rgba(16, 185, 129, 0.14)"
          stroke="#34d399"
          strokeWidth="6"
          strokeDasharray="16 8"
          transform={`rotate(${frame * 0.9} 390 390)`}
        />

        {/* Stage 2: Inner Stellarealm Ring (Crit Rate) */}
        {stage >= 2 ? (
          <g transform={`rotate(${-frame * 1.1} 390 390)`}>
            <circle
              cx="390"
              cy="390"
              r="255"
              fill="rgba(56, 189, 248, 0.12)"
              stroke="#38bdf8"
              strokeWidth="6"
            />
            <polygon
              points="390,135 645,390 390,645 135,390"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="3"
              strokeDasharray="10 8"
            />
          </g>
        ) : null}

        {/* Stage 3: Supernal Stellarealm Full Astral Galaxy Ring (Crit DMG) */}
        {stage >= 3 ? (
          <g transform={`rotate(${frame * 0.7} 390 390)`}>
            <circle
              cx="390"
              cy="390"
              r="355"
              fill="rgba(253, 224, 71, 0.1)"
              stroke="#fde047"
              strokeWidth="7"
              strokeDasharray="24 10"
            />
            <polygon
              points="390,35 698,568 82,568"
              fill="none"
              stroke="#fde047"
              strokeWidth="3"
              opacity="0.7"
            />
            <polygon
              points="390,745 82,212 698,212"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
              opacity="0.7"
            />
          </g>
        ) : null}
      </svg>

      {/* Center Readout Badge */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 4,
            color:
              stage === 1 ? "#34d399" : stage === 2 ? "#38bdf8" : "#fde047",
          }}
        >
          STAGE {stage} •{" "}
          {stage === 1 ? "OUTER" : stage === 2 ? "INNER" : "SUPERNAL"}
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 82,
            fontWeight: 900,
            color: "#ffffff",
            lineHeight: 1.04,
            marginTop: 6,
            WebkitTextStroke: "8px #040916",
            paintOrder: "stroke fill",
          }}
        >
          {stage === 1
            ? "+HEAL"
            : stage === 2
              ? `+${critRateVal}%`
              : `+${critDmgVal}%`}
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 36,
            fontWeight: 900,
            color:
              stage === 1 ? "#a7f3d0" : stage === 2 ? "#bae6fd" : "#fef08a",
            marginTop: 4,
          }}
        >
          {stage === 1
            ? "CONTINUOUS HP"
            : stage === 2
              ? "TEAM CRIT RATE"
              : "TEAM CRIT DMG"}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. ACT 5: 2D SVG ANIMATED CIRCULAR ENERGY REGEN GAUGE (0% -> 250% MAX!)
// ============================================================================
export const EnergyRegenGauge2D: React.FC<{
  readonly localFrame: number;
  readonly fontFamily: string;
}> = ({ localFrame, fontFamily }) => {
  const progress = interpolate(localFrame, [4, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const erValue = Math.round(progress * 250);
  const circumference = 2 * Math.PI * 165;
  const dashOffset = circumference * (1 - progress * 0.85);

  return (
    <div
      style={{
        position: "relative",
        width: 400,
        height: 400,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="400" height="400" viewBox="0 0 400 400">
        <circle
          cx="200"
          cy="200"
          r="165"
          fill="rgba(6, 14, 34, 0.88)"
          stroke="rgba(56, 189, 248, 0.25)"
          strokeWidth="22"
        />
        <circle
          cx="200"
          cy="200"
          r="165"
          fill="none"
          stroke={erValue >= 250 ? "#fde047" : "#38bdf8"}
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 200 200)"
          style={{
            filter: `drop-shadow(0 0 18px ${erValue >= 250 ? "#fde047" : "#38bdf8"})`,
          }}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 4,
            color: "#7dd3fc",
          }}
        >
          TARGET ER
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 94,
            fontWeight: 900,
            color: erValue >= 250 ? "#fde047" : "#ffffff",
            lineHeight: 1.0,
          }}
        >
          {erValue}%
        </div>
        <div
          style={{
            fontFamily,
            fontSize: 26,
            fontWeight: 800,
            color: "#34d399",
            marginTop: 6,
            letterSpacing: 2,
          }}
        >
          MAX CRIT BUFFS
        </div>
      </div>
    </div>
  );
};
