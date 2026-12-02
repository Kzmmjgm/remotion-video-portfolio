import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type KyoAni3DMode =
  | "uji-film"
  | "cel-sheets"
  | "violet-emerald"
  | "lanterns-sunrise";

// Deterministic 3D Sakura Petals
const SAKURA_PETALS = Array.from({ length: 34 }, (_, i) => ({
  x: ((i * 1.73) % 6.2) - 3.1,
  yStart: ((i * 2.11) % 9.0) - 4.5,
  z: ((i * 1.37) % 3.6) - 2.0,
  speedY: 0.018 + (i % 5) * 0.005,
  driftX: 0.35 + (i % 4) * 0.14,
  rotSpeed: 0.03 + (i % 6) * 0.01,
  scale: 0.08 + (i % 4) * 0.024,
}));

// Deterministic 3D Glowing Sky Lanterns (Act 5)
const SKY_LANTERNS = Array.from({ length: 24 }, (_, i) => ({
  x: ((i * 1.91) % 5.8) - 2.9,
  yStart: -4.8 + (i % 8) * 1.35,
  z: -3.2 + (i % 5) * 1.15,
  speedY: 0.014 + (i % 4) * 0.0045,
  swayPhase: i * 0.8,
  scale: 0.18 + (i % 4) * 0.045,
}));

// Orbiting Emerald/Gold Light Prisms (Violet Evergarden homage)
const EMERALD_PRISMS = Array.from({ length: 10 }, (_, i) => ({
  angle: (i / 10) * Math.PI * 2,
  radius: 1.65 + (i % 3) * 0.38,
  yOff: ((i % 5) - 2) * 0.28,
  speed: (i % 2 === 0 ? 1 : -1) * (0.018 + (i % 3) * 0.006),
  scale: 0.075 + (i % 3) * 0.025,
  isEmerald: i % 2 === 0,
}));

const SakuraField3D: React.FC<{ readonly rise?: boolean }> = ({
  rise = false,
}) => {
  const frame = useCurrentFrame();

  return (
    <group>
      {SAKURA_PETALS.map((p, i) => {
        const dy = frame * p.speedY * (rise ? 1 : -1);
        const y = ((((p.yStart + dy + 4.8) % 9.6) + 9.6) % 9.6) - 4.8;
        const x = p.x + Math.sin(frame * 0.03 + i) * p.driftX;
        return (
          <mesh
            key={i}
            position={[x, y, p.z]}
            rotation={[
              frame * p.rotSpeed + i,
              frame * p.rotSpeed * 0.7,
              Math.sin(frame * 0.05 + i) * 0.8,
            ]}
            scale={[p.scale * 1.4, p.scale * 0.75, p.scale * 0.18]}
          >
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial
              color="#fbcfe8"
              emissive="#f472b6"
              emissiveIntensity={0.45}
              transparent
              opacity={0.82}
              roughness={0.35}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const UjiFilm3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = interpolate(frame, [0, 0.8 * fps], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 170 }),
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fef3c7" />
      <pointLight position={[-3, 2, 4]} intensity={1.6} color="#f472b6" />

      <group position={[0, 0.85, 0]} scale={[intro, intro, intro]}>
        {/* Brushed Gold High-Poly Camera Lens Aperture Ring */}
        <mesh rotation={[Math.PI * 0.38, frame * 0.012, frame * 0.016]}>
          <torusGeometry args={[2.05, 0.022, 24, 120]} />
          <meshStandardMaterial
            color="#fcd34d"
            emissive="#f59e0b"
            emissiveIntensity={0.75}
            transparent
            opacity={0.78}
            metalness={0.88}
            roughness={0.18}
          />
        </mesh>

        {/* Secondary Rose-Gold Halo Ring */}
        <mesh rotation={[-Math.PI * 0.3, -frame * 0.018, frame * 0.01]}>
          <torusGeometry args={[1.58, 0.015, 24, 100]} />
          <meshStandardMaterial
            color="#fbcfe8"
            emissive="#f472b6"
            emissiveIntensity={0.65}
            transparent
            opacity={0.72}
            metalness={0.75}
            roughness={0.22}
          />
        </mesh>
      </group>

      <SakuraField3D />
    </>
  );
};

const CelSheets3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fan = interpolate(frame, [0, 1 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const sheets = [-2, -1, 0, 1, 2];

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 6]} intensity={2.0} color="#fde68a" />
      <pointLight position={[-3, -1, 4]} intensity={1.5} color="#38bdf8" />

      <group
        position={[0, 0.25, -0.5]}
        rotation={[
          0.22 + Math.sin(frame * 0.02) * 0.08,
          -0.25 + frame * 0.008,
          0.08,
        ]}
      >
        {sheets.map((idx) => (
          <group
            key={idx}
            position={[idx * 0.42 * fan, idx * 0.14 * fan, idx * 0.38 * fan]}
            rotation={[0, idx * 0.08 * fan, idx * 0.04 * fan]}
          >
            <mesh>
              <boxGeometry args={[2.1, 1.35, 0.018]} />
              <meshStandardMaterial
                color={idx === 0 ? "#fef3c7" : "#e0f2fe"}
                emissive={idx === 0 ? "#f59e0b" : "#38bdf8"}
                emissiveIntensity={0.32}
                transparent
                opacity={0.24}
                metalness={0.35}
                roughness={0.15}
              />
            </mesh>
            {/* Thin glowing frame edge */}
            <mesh position={[0, 0.675, 0]}>
              <boxGeometry args={[2.12, 0.024, 0.024]} />
              <meshStandardMaterial
                color="#fde047"
                emissive="#fbbf24"
                emissiveIntensity={0.9}
              />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
};

// High-Poly 3D Faceted Emerald Gemstone Brooch (Violet Evergarden Homage!)
const VioletEmerald3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introScale = interpolate(frame, [0, 0.7 * fps], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 150 }),
  });

  const spinY = frame * 0.026;
  const tiltX = 0.22 + Math.sin(frame * 0.03) * 0.12;
  const floatY = 0.55 + Math.sin(frame * 0.05) * 0.12;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 6]} intensity={2.6} color="#ffffff" />
      <pointLight position={[-3, 2, 4]} intensity={2.4} color="#10b981" />
      <pointLight position={[3, -2, 4]} intensity={2.0} color="#fbbf24" />

      <group
        position={[0, floatY, 0]}
        scale={[introScale, introScale, introScale]}
      >
        {/* Faceted Emerald Gemstone Core */}
        <mesh
          rotation={[tiltX, spinY, 0.12]}
          scale={[0.58, 0.88, 0.42]}
        >
          <octahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#059669"
            emissiveIntensity={0.65}
            transparent
            opacity={0.86}
            metalness={0.82}
            roughness={0.08}
          />
        </mesh>

        {/* Ornate Brushed-Gold Oval Brooch Bezel Ring */}
        <mesh
          rotation={[tiltX * 0.5, spinY * 0.85, 0]}
          scale={[0.9, 1.18, 1]}
        >
          <torusGeometry args={[1.05, 0.036, 24, 120]} />
          <meshStandardMaterial
            color="#fcd34d"
            emissive="#d97706"
            emissiveIntensity={0.65}
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>

        {/* Outer Ethereal Emerald Light Halo */}
        <mesh rotation={[Math.PI * 0.36, -spinY * 0.5, spinY * 0.4]}>
          <torusGeometry args={[1.82, 0.014, 20, 120]} />
          <meshStandardMaterial
            color="#6ee7b7"
            emissive="#10b981"
            emissiveIntensity={0.9}
            transparent
            opacity={0.72}
          />
        </mesh>

        {/* Orbiting Emerald & Gold Prisms */}
        {EMERALD_PRISMS.map((p, idx) => {
          const a = p.angle + frame * p.speed;
          return (
            <mesh
              key={idx}
              position={[
                Math.cos(a) * p.radius,
                p.yOff + Math.sin(frame * 0.06 + idx) * 0.18,
                Math.sin(a) * p.radius * 0.65,
              ]}
              rotation={[frame * 0.04 + idx, frame * 0.06, 0]}
              scale={[p.scale, p.scale * 1.5, p.scale]}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={p.isEmerald ? "#34d399" : "#fde047"}
                emissive={p.isEmerald ? "#10b981" : "#f59e0b"}
                emissiveIntensity={0.75}
                transparent
                opacity={0.82}
                metalness={0.85}
                roughness={0.1}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
};

// PURE REAL-TIME 3D SCENE: 24 Glowing Sky Lanterns + 34 Sakura Petals Ascending to Sunrise
const LanternsSunrise3D: React.FC<{ readonly sunriseProgress: number }> = ({
  sunriseProgress,
}) => {
  const frame = useCurrentFrame();

  return (
    <>
      <ambientLight intensity={0.4 + sunriseProgress * 0.5} />
      <pointLight
        position={[0, -2 + sunriseProgress * 4, 3]}
        intensity={2.4 + sunriseProgress * 2.5}
        color="#fbbf24"
      />
      <directionalLight
        position={[2, 5, 4]}
        intensity={0.8 + sunriseProgress * 1.6}
        color="#fed7aa"
      />

      <group>
        {SKY_LANTERNS.map((l, idx) => {
          const yRaw = l.yStart + frame * l.speedY;
          const y = ((((yRaw + 5.2) % 10.4) + 10.4) % 10.4) - 5.2;
          const x = l.x + Math.sin(frame * 0.025 + l.swayPhase) * 0.28;
          const flicker = 0.85 + 0.2 * Math.sin(frame * 0.18 + idx * 1.9);

          return (
            <group
              key={idx}
              position={[x, y, l.z]}
              rotation={[
                Math.sin(frame * 0.02 + idx) * 0.08,
                frame * 0.015 + idx,
                Math.cos(frame * 0.02 + idx) * 0.07,
              ]}
              scale={[l.scale, l.scale * 1.38, l.scale]}
            >
              {/* Luminous Faceted Glass Lantern + Warm Flame Core */}
              <mesh>
                <sphereGeometry args={[0.55, 20, 16]} />
                <meshStandardMaterial
                  color="#fed7aa"
                  emissive="#f59e0b"
                  emissiveIntensity={1.25 * flicker}
                  transparent
                  opacity={0.42}
                  roughness={0.2}
                />
              </mesh>
              <mesh position={[0, -0.05, 0]}>
                <sphereGeometry args={[0.24, 16, 16]} />
                <meshStandardMaterial
                  color="#fef9c3"
                  emissive="#fef08a"
                  emissiveIntensity={2.4 * flicker}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      <SakuraField3D rise />
    </>
  );
};

export const KyoAni3DStage: React.FC<{
  readonly mode: KyoAni3DMode;
  readonly opacity?: number;
  readonly blendScreen?: boolean;
  readonly sunriseProgress?: number;
}> = ({
  mode,
  opacity = 0.9,
  blendScreen = true,
  sunriseProgress = 0,
}) => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        mixBlendMode: blendScreen ? "screen" : "normal",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0, 7.4], fov: 46 }}
        style={{ background: "transparent" }}
      >
        {mode === "uji-film" ? <UjiFilm3D /> : null}
        {mode === "cel-sheets" ? <CelSheets3D /> : null}
        {mode === "violet-emerald" ? <VioletEmerald3D /> : null}
        {mode === "lanterns-sunrise" ? (
          <LanternsSunrise3D sunriseProgress={sunriseProgress} />
        ) : null}
      </ThreeCanvas>
    </div>
  );
};
