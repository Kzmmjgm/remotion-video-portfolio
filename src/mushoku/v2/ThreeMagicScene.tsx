import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const SHARD_CONFIGS = [
  { angle: 0.0, radius: 2.05, yOffset: 0.45, speed: 0.025, scale: 0.13, color: "#38bdf8" },
  { angle: 1.05, radius: 2.35, yOffset: -0.35, speed: -0.02, scale: 0.11, color: "#fbbf24" },
  { angle: 2.1, radius: 1.85, yOffset: 0.75, speed: 0.03, scale: 0.12, color: "#7dd3fc" },
  { angle: 3.14, radius: 2.2, yOffset: -0.6, speed: -0.022, scale: 0.14, color: "#fde047" },
  { angle: 4.2, radius: 1.95, yOffset: 0.3, speed: 0.028, scale: 0.1, color: "#60a5fa" },
  { angle: 5.25, radius: 2.4, yOffset: -0.2, speed: -0.024, scale: 0.12, color: "#fbbf24" },
];

type Mode = "hook" | "magic" | "outro";

const Magic3DInner: React.FC<{ readonly mode: Mode }> = ({ mode }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const introScale = interpolate(frame, [0, 0.7 * fps], [0.25, 0.88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 180 }),
  });

  const spinSlow = frame * 0.018;
  const spinFast = frame * 0.036;
  const pulse = 1 + 0.08 * Math.sin(frame * 0.14);

  const primaryColor = mode === "magic" ? "#38bdf8" : "#fbbf24";
  const secondaryColor = mode === "magic" ? "#fde047" : "#38bdf8";

  const yPos = mode === "hook" ? 0.85 : mode === "outro" ? 0.55 : 0.15;

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-4, -3, 4]} intensity={1.8} color={secondaryColor} />
      <pointLight position={[3, 2, 3]} intensity={1.6} color={primaryColor} />

      <group position={[0, yPos, 0]} scale={[introScale, introScale, introScale]}>
        {/* Outer 3D Luminous Arcane Torus Ring */}
        <mesh rotation={[Math.PI * 0.36, spinSlow * 0.5, spinSlow]}>
          <torusGeometry args={[2.1, 0.018, 16, 96]} />
          <meshStandardMaterial
            color={primaryColor}
            emissive={primaryColor}
            emissiveIntensity={0.85}
            transparent
            opacity={0.75}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        {/* Intersecting Second 3D Ring */}
        <mesh rotation={[-Math.PI * 0.3, -spinFast * 0.45, -spinSlow * 1.3]}>
          <torusGeometry args={[1.62, 0.014, 16, 84]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={0.8}
            transparent
            opacity={0.7}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>

        {/* Inner Geometric Hexagram Wireframe Ring */}
        <mesh rotation={[Math.PI * 0.16, spinFast * 0.65, spinSlow * 0.8]}>
          <torusGeometry args={[1.18, 0.012, 6, 6]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive="#fbbf24"
            emissiveIntensity={0.9}
            transparent
            opacity={0.7}
            wireframe
          />
        </mesh>

        {/* Central 3D Faceted Crystalline Core (Magic & Outro modes) */}
        {mode !== "hook" ? (
          <mesh
            rotation={[spinFast * 0.55, spinFast, spinSlow * 0.35]}
            scale={[pulse, pulse, pulse]}
          >
            {mode === "magic" ? (
              <icosahedronGeometry args={[0.52, 0]} />
            ) : (
              <octahedronGeometry args={[0.46, 0]} />
            )}
            <meshStandardMaterial
              color={primaryColor}
              emissive={primaryColor}
              emissiveIntensity={0.35}
              transparent
              opacity={mode === "magic" ? 0.65 : 0.55}
              roughness={0.12}
              metalness={0.85}
              wireframe={mode === "magic"}
            />
          </mesh>
        ) : null}

        {/* Orbiting 3D Faceted Mana Crystal Shards */}
        {SHARD_CONFIGS.map((s, idx) => {
          const a = s.angle + frame * s.speed;
          const x = Math.cos(a) * s.radius;
          const z = Math.sin(a) * s.radius * 0.65;
          const y = s.yOffset + Math.sin(frame * 0.08 + idx) * 0.25;
          return (
            <mesh
              key={idx}
              position={[x, y, z]}
              rotation={[frame * 0.05 + idx, frame * 0.07, 0]}
              scale={[s.scale, s.scale * 1.65, s.scale]}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={s.color}
                emissive={s.color}
                emissiveIntensity={0.38}
                transparent
                opacity={0.78}
                roughness={0.1}
                metalness={0.85}
              />
            </mesh>
          );
        })}
      </group>
    </>
  );
};

export const ThreeMagicLayer: React.FC<{
  readonly mode: Mode;
  readonly opacity?: number;
}> = ({ mode, opacity = 0.78 }) => {
  const { width, height } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        mixBlendMode: "screen",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ position: [0, 0, 7.6], fov: 45 }}
        style={{ background: "transparent" }}
      >
        <Magic3DInner mode={mode} />
      </ThreeCanvas>
    </div>
  );
};
