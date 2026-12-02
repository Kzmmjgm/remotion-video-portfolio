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
import {
  AnimatedPianoKeys2D,
  ButterflySwarm2D,
  DualFrequencyWaves2D,
  EnergyRegenGauge2D,
  StellarealmDiagram2D,
  SvgButterfly,
  TethysGridBackdrop2D,
  TethysNetworkDiagram2D,
} from "./ShorekeeperMotion2D";
import { SK_ACTS, SK_CUES } from "./shorekeeperTimeline";

type SkFonts = {
  readonly sansFont: string;
  readonly serifFont: string;
  readonly tagline: string;
};

// ============================================================================
// ACT 1: TETHYS TERMINAL BOOT-UP + OFFICIAL FULL-BODY CUTOUT PARALLAX + KINETIC TITLE
// ============================================================================
export const Act1ShorekeeperReveal: React.FC<SkFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const titleCue = SK_CUES.title_reveal;
  const roleCue = SK_CUES.role_badge;

  // Dramatic 2D geometric diagonal ribbon wipe
  const ribbonX = interpolate(frame, [0, 16], [-1100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Official Full-Body Shorekeeper Cutout slides gracefully into foreground with 2D float!
  const charX = interpolate(frame, [4, 24], [360, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const charFloatY = Math.sin(frame * 0.06) * 14;

  const titleScale = interpolate(frame, [titleCue, titleCue + 12], [1.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 150 }),
  });
  const titleOpacity = interpolate(frame, [titleCue, titleCue + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const roleOpacity = interpolate(frame, [roleCue, roleCue + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const roleX = interpolate(frame, [roleCue, roleCue + 12], [-180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill>
      <TethysGridBackdrop2D accent="#38bdf8" />

      {/* Giant Background Kinetic Typography Watermark (After Effects PV Look!) */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: -40,
          right: -40,
          fontFamily: serifFont,
          fontSize: 195,
          fontWeight: 900,
          color: "rgba(56, 189, 248, 0.08)",
          letterSpacing: 16,
          lineHeight: 0.9,
          textAlign: "center",
          translate: `${interpolate(frame, [0, 420], [40, -60], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px 0px`,
          pointerEvents: "none",
        }}
      >
        BLACK
        <br />
        SHORES
      </div>

      {/* Diagonal Angled 2D Cyan Vector Ribbon behind character */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: -120,
          width: 1320,
          height: 360,
          rotate: "-11deg",
          translate: `${ribbonX}px 0px`,
          background:
            "linear-gradient(90deg, rgba(56,189,248,0.22), rgba(14,165,233,0.08), rgba(253,224,71,0.16))",
          borderTop: "3px solid rgba(56,189,248,0.7)",
          borderBottom: "3px solid rgba(253,224,71,0.5)",
        }}
      />

      {/* Clean 2D Tethys HUD Vertical Coordinate Tag on Left */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 560,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: 0.65,
        }}
      >
        <div
          style={{
            width: 3,
            height: 90,
            background: "linear-gradient(180deg, transparent, #38bdf8)",
          }}
        />
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 5,
            color: "#7dd3fc",
            writingMode: "vertical-rl",
            textOrientation: "mixed",
          }}
        >
          TETHYS // 02
        </div>
        <div
          style={{
            width: 3,
            height: 90,
            background: "linear-gradient(180deg, #fde047, transparent)",
          }}
        />
      </div>

      {/* 100% OFFICIAL FULL-BODY TRANSPARENT CUTOUT SHOREKEEPER */}
      <Img
        name="Official Shorekeeper Full Sprite"
        src={staticFile("shorekeeper/full-sprite.png")}
        style={{
          position: "absolute",
          bottom: 130,
          left: 95,
          width: 890,
          height: 1435,
          objectFit: "contain",
          translate: `${charX}px ${charFloatY}px`,
          filter: "drop-shadow(0 0 42px rgba(56, 189, 248, 0.45))",
        }}
      />

      {/* Bottom dark vignette for crisp subtitle readability */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,8,22,0.8) 0%, transparent 25%, transparent 72%, rgba(3,8,22,0.95) 95%)",
        }}
      />

      <ButterflySwarm2D count={6} />

      {/* Top Kinetic Character Title Slam */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: "#7dd3fc",
          }}
        >
          WUTHERING WAVES • CHARACTER BREAKDOWN
        </div>

        <Interactive.Div
          name="Shorekeeper Title"
          style={{
            marginTop: 10,
            fontFamily: serifFont,
            fontSize: 88,
            fontWeight: 900,
            letterSpacing: 3,
            color: "#ffffff",
            lineHeight: 1.02,
            opacity: titleOpacity,
            scale: `${titleScale}`,
            WebkitTextStroke: "8px #030816",
            paintOrder: "stroke fill",
            textShadow: "0 0 38px rgba(56,189,248,0.8)",
          }}
        >
          THE SHOREKEEPER
        </Interactive.Div>

        {/* Official Spectro Icon + 5★ Role Pill */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "10px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(6, 16, 40, 0.85)",
            border: "2.5px solid #fde047",
            opacity: roleOpacity,
            translate: `${roleX}px 0px`,
            boxShadow: "0 0 28px rgba(253,224,71,0.35)",
          }}
        >
          <Img
            name="Spectro Icon"
            src={staticFile("shorekeeper/icon-spectro.png")}
            style={{ width: 42, height: 42 }}
          />
          <div
            style={{
              fontFamily: sansFont,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 3,
              color: "#fef08a",
            }}
          >
            5★ SPECTRO • RECTIFIER
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 2: REMNANT ENERGY & TETHYS SYSTEM 2D BLUEPRINT NETWORK
// ============================================================================
export const Act2TethysLore: React.FC<SkFonts> = ({ sansFont, serifFont }) => {
  const frame = useCurrentFrame();
  const actStart = SK_ACTS[1].startFrame;
  const remnantLocal = SK_CUES.remnant_energy - actStart;
  const tethysLocal = SK_CUES.tethys_network - actStart;

  const isTethys = frame >= tethysLocal;

  return (
    <AbsoluteFill>
      <TethysGridBackdrop2D accent={isTethys ? "#38bdf8" : "#7dd3fc"} />

      {/* Subtle Official Black Shores / Tethys Backdrop blended into 2D blueprint */}
      <Img
        name="Official Tethys Backdrop"
        src={staticFile(
          isTethys
            ? "shorekeeper/tethys-system.png"
            : "shorekeeper/black-shores-bg.jpg",
        )}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.34,
          scale: `${interpolate(frame, [0, 620], [1.05, 1.14], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}`,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,8,22,0.85) 0%, rgba(3,8,22,0.28) 32%, rgba(3,8,22,0.32) 66%, rgba(3,8,22,0.96) 94%)",
        }}
      />

      {/* Top Section Title */}
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: "#38bdf8",
          }}
        >
          01 • IDENTITAS & LORE RESMI
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 8,
            WebkitTextStroke: "8px #030816",
            paintOrder: "stroke fill",
          }}
        >
          {isTethys ? "TETHYS SYSTEM" : "ENTITAS REMNANT"}
        </div>
      </div>

      {/* PHASE 2A: Diamond-Masked Official Shorekeeper + Remnant Frequency Rings */}
      {!isTethys ? (
        <div
          style={{
            position: "absolute",
            top: 410,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
          }}
        >
          {/* Geometric Diamond Portal Framing Official Shorekeeper */}
          <div
            style={{
              position: "relative",
              width: 560,
              height: 560,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="560"
              height="560"
              viewBox="0 0 560 560"
              style={{ position: "absolute", inset: 0 }}
            >
              <polygon
                points="280,12 548,280 280,548 12,280"
                fill="rgba(8,22,52,0.8)"
                stroke="#38bdf8"
                strokeWidth="5"
              />
              <circle
                cx="280"
                cy="280"
                r="240"
                fill="none"
                stroke="#fde047"
                strokeWidth="2.5"
                strokeDasharray="14 10"
                transform={`rotate(${frame * 1.1} 280 280)`}
              />
            </svg>
            <div
              style={{
                width: 470,
                height: 470,
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                overflow: "hidden",
              }}
            >
              <Img
                name="Diamond Shorekeeper"
                src={staticFile("shorekeeper/convene-still.png")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "62% center",
                  scale: "1.15",
                }}
              />
            </div>
          </div>

          {/* Crisp 2D Vector Callout Strip */}
          {frame >= remnantLocal ? (
            <div
              style={{
                display: "flex",
                gap: 20,
                width: 900,
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: "22px 24px",
                  borderLeft: "8px solid #38bdf8",
                  backgroundColor: "rgba(6, 18, 44, 0.86)",
                }}
              >
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 26,
                    fontWeight: 900,
                    color: "#7dd3fc",
                    letterSpacing: 3,
                  }}
                >
                  ASAL-USUL
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 6,
                  }}
                >
                  Remnant Energy & Sonoro Sphere
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  padding: "22px 24px",
                  borderLeft: "8px solid #fde047",
                  backgroundColor: "rgba(6, 18, 44, 0.86)",
                }}
              >
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 26,
                    fontWeight: 900,
                    color: "#fde047",
                    letterSpacing: 3,
                  }}
                >
                  PERAN
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 6,
                  }}
                >
                  Penjaga No. 2 Black Shores
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        /* PHASE 2B: LITERAL 2D SELF-DRAWING TETHYS NETWORK DIAGRAM + OFFICIAL TETHYS ART */
        <div
          style={{
            position: "absolute",
            top: 445,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
          }}
        >
          <TethysNetworkDiagram2D
            localFrame={frame - tethysLocal}
            fontFamily={sansFont}
          />

          <div
            style={{
              width: 860,
              padding: "26px 34px",
              borderLeft: "10px solid #fde047",
              backgroundColor: "rgba(5, 14, 36, 0.88)",
              fontFamily: sansFont,
              fontSize: 38,
              fontWeight: 800,
              color: "#f8fafc",
              lineHeight: 1.3,
            }}
          >
            Superkomputer kuno pemantau & pemrediksi bencana{" "}
            <span style={{ color: "#f87171" }}>Lament</span> di seluruh Solaris-3.
          </div>

          <div
            style={{
              width: 860,
              display: "flex",
              justifyContent: "space-between",
              padding: "16px 26px",
              backgroundColor: "rgba(6, 20, 48, 0.78)",
              borderTop: "2px solid rgba(56,189,248,0.45)",
              borderBottom: "2px solid rgba(56,189,248,0.45)",
              fontFamily: sansFont,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#7dd3fc",
            }}
          >
            <span>● STATUS: ONLINE</span>
            <span style={{ color: "#fde047" }}>SOLARIS-3 WATCH</span>
            <span style={{ color: "#f87171" }}>LAMENT ALERT</span>
          </div>
        </div>
      )}

      <ButterflySwarm2D count={4} />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 3: PIANO 2D + DUAL CONVERGING FREQUENCIES + NIGHT -> ROVER SUNRISE CG!
// ============================================================================
export const Act3PianoAndRover: React.FC<SkFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = SK_ACTS[2].startFrame;
  const roverLocal = SK_CUES.piano_rover - actStart;
  const wanderingLocal = SK_CUES.end_of_wandering - actStart;
  const { durationInFrames } = useVideoConfig();

  // Smooth magical crossfade from Night Piano CG (Shorekeeper alone) -> Golden Sunrise CG (Rover arrives!)
  const sunriseCrossfade = interpolate(
    frame,
    [wanderingLocal - 10, wanderingLocal + 35],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Two frequency waves (Shorekeeper Cyan & Rover Gold) physically converge & sync!
  const mergeProgress = interpolate(
    frame,
    [roverLocal, wanderingLocal + 30],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const panX = interpolate(frame, [0, durationInFrames], [-60, 45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#040814" }}>
      {/* Official 4K CG #1: Shorekeeper waiting under Starry Night by the Grand Piano */}
      <Img
        name="Official Story Night Piano CG"
        src={staticFile("shorekeeper/story-art-1.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: "1.16",
          translate: `${panX}px 0px`,
        }}
      />

      {/* Official 4K CG #2: Rover arrives beside Shorekeeper at Golden Sunrise! */}
      <Img
        name="Official Story Rover Sunrise CG"
        src={staticFile("shorekeeper/story-art-2.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: "1.16",
          translate: `${panX}px 0px`,
          opacity: sunriseCrossfade,
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(4,8,22,0.82) 0%, rgba(4,8,22,0.16) 30%, rgba(4,8,22,0.22) 60%, rgba(4,8,22,0.95) 92%)",
        }}
      />

      <ButterflySwarm2D count={6} />

      {/* Top Poetic Title */}
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: sunriseCrossfade > 0.5 ? "#fde047" : "#7dd3fc",
          }}
        >
          02 • IKATAN & PENGORBANAN
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 8,
            WebkitTextStroke: "8px #040814",
            paintOrder: "stroke fill",
          }}
        >
          {sunriseCrossfade > 0.5 ? "END OF WANDERING" : "MELODI UNTUK ROVER"}
        </div>
      </div>

      {/* Dual Converging 2D Frequency Waveforms (Shorekeeper Cyan + Rover Gold) */}
      <div
        style={{
          position: "absolute",
          top: 990,
          left: 80,
          right: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: 860,
            fontFamily: sansFont,
            fontSize: 24,
            fontWeight: 900,
            letterSpacing: 3,
            marginBottom: -12,
          }}
        >
          <span
            style={{
              color: "#7dd3fc",
              backgroundColor: "rgba(3, 8, 22, 0.62)",
              padding: "6px 16px",
              borderRadius: 999,
              textShadow: "0 2px 10px rgba(3,8,22,0.95)",
            }}
          >
            ● FREKUENSI SHOREKEEPER
          </span>
          <span
            style={{
              color: "#fde047",
              backgroundColor: "rgba(3, 8, 22, 0.62)",
              padding: "6px 16px",
              borderRadius: 999,
              textShadow: "0 2px 10px rgba(3,8,22,0.95)",
            }}
          >
            {mergeProgress > 0.85 ? "✦ TERSINKRONISASI ✦" : "● FREKUENSI ROVER"}
          </span>
        </div>
        <DualFrequencyWaves2D mergeProgress={mergeProgress} />
      </div>

      {/* 2D Animated Grand Piano Keyboard lighting up in rhythm! */}
      <div
        style={{
          position: "absolute",
          bottom: 390,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <AnimatedPianoKeys2D />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 4: LITERAL 2D KIT BREAKDOWN (3-STAGE STELLAREALM + BUTTERFLY + 100% CRIT!)
// ============================================================================
export const Act4KitMotion2D: React.FC<SkFonts> = ({ sansFont, serifFont }) => {
  const frame = useCurrentFrame();
  const actStart = SK_ACTS[3].startFrame;

  const outerLocal = SK_CUES.stage_outer - actStart;
  const innerLocal = SK_CUES.stage_inner - actStart;
  const supernalLocal = SK_CUES.stage_supernal - actStart;
  const butterflyLocal = SK_CUES.binary_butterfly - actStart;
  const critLocal = SK_CUES.discernment_crit - actStart;

  const isButterflyPhase = frame >= butterflyLocal && frame < critLocal;
  const isCritPhase = frame >= critLocal;

  const stage: 1 | 2 | 3 =
    frame >= supernalLocal ? 3 : frame >= innerLocal ? 2 : 1;
  const stageFrame =
    stage === 3
      ? frame - supernalLocal
      : stage === 2
        ? frame - innerLocal
        : Math.max(0, frame - outerLocal);

  const critFlash = interpolate(
    frame,
    [critLocal, critLocal + 4, critLocal + 16],
    [0, 0.72, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <TethysGridBackdrop2D
        accent={isCritPhase ? "#fde047" : "#38bdf8"}
      />

      {/* Official Convene Close-Up blended atmospherically */}
      <Img
        name="Official Convene Art"
        src={staticFile("shorekeeper/convene-still.png")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.28,
          scale: "1.1",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,8,22,0.82) 0%, rgba(3,8,22,0.22) 32%, rgba(3,8,22,0.24) 68%, rgba(3,8,22,0.95) 94%)",
        }}
      />

      {/* Top Kit Section Title */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: isCritPhase ? "#fde047" : "#38bdf8",
          }}
        >
          03 • BEDAH KIT & META SUPPORT #1
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 8,
            WebkitTextStroke: "8px #030816",
            paintOrder: "stroke fill",
          }}
        >
          {isCritPhase
            ? "DISCERNMENT"
            : isButterflyPhase
              ? "BINARY BUTTERFLY"
              : "STELLAREALM"}
        </div>
      </div>

      {/* Center Stage: Literal 2D Diagram per Skill! */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* 3-Stage Expanding Stellarealm Vector Diagram */}
        {!isButterflyPhase && !isCritPhase ? (
          <>
            <StellarealmDiagram2D
              stage={stage}
              stageFrame={stageFrame}
              fontFamily={sansFont}
            />
            {/* Stage Indicator Bar */}
            <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
              {[
                { s: 1, name: "OUTER • HEAL", c: "#34d399" },
                { s: 2, name: "INNER • +12.5% CR", c: "#38bdf8" },
                { s: 3, name: "SUPERNAL • +25% CD", c: "#fde047" },
              ].map((item) => (
                <div
                  key={item.s}
                  style={{
                    padding: "12px 22px",
                    borderRadius: 12,
                    border: `3px solid ${stage >= item.s ? item.c : "rgba(255,255,255,0.2)"}`,
                    backgroundColor:
                      stage >= item.s
                        ? "rgba(8,22,52,0.9)"
                        : "rgba(8,14,30,0.5)",
                    fontFamily: sansFont,
                    fontSize: 25,
                    fontWeight: 900,
                    color: stage >= item.s ? item.c : "#64748b",
                  }}
                >
                  {item.name}
                </div>
              ))}
            </div>
          </>
        ) : null}

        {/* Binary Butterfly Orbit Animation */}
        {isButterflyPhase ? (
          <div
            style={{
              position: "relative",
              width: 760,
              height: 760,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Orbiting Track Ring */}
            <svg
              width="640"
              height="640"
              viewBox="0 0 640 640"
              style={{ position: "absolute" }}
            >
              <circle
                cx="320"
                cy="320"
                r="260"
                fill="rgba(56,189,248,0.08)"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="16 12"
              />
            </svg>
            {/* Two Glowing 2D Butterflies Orbiting */}
            {[0, Math.PI].map((offset, idx) => {
              const a = (frame - butterflyLocal) * 0.08 + offset;
              const bx = Math.cos(a) * 260;
              const by = Math.sin(a) * 260;
              const flap = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.35 + idx));
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    translate: `${bx}px ${by}px`,
                  }}
                >
                  <SvgButterfly
                    size={115}
                    flap={flap}
                    color={idx === 0 ? "#38bdf8" : "#fde047"}
                  />
                </div>
              );
            })}
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 108,
                fontWeight: 900,
                color: "#fde047",
                WebkitTextStroke: "8px #030816",
                paintOrder: "stroke fill",
              }}
            >
              +15%
            </div>
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 42,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: 2,
              }}
            >
              ALL DMG AMPLIFY
            </div>
            <div
              style={{
                marginTop: 14,
                padding: "10px 26px",
                borderRadius: 999,
                backgroundColor: "rgba(56,189,248,0.22)",
                border: "2px solid #38bdf8",
                fontFamily: sansFont,
                fontSize: 28,
                fontWeight: 800,
                color: "#bae6fd",
              }}
            >
              + INSTANT DODGE RECOVERY (30s)
            </div>
          </div>
        ) : null}

        {/* Enhanced Intro: DISCERNMENT 100% GUARANTEED CRIT! */}
        {isCritPhase ? (
          <div
            style={{
              width: 880,
              height: 700,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              scale: `${interpolate(frame - critLocal, [0, 10], [1.45, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 140 }),
              })}`,
            }}
          >
            {/* Diagonal Starlight Slash Beam (fast impact flash, then clears text cleanly!) */}
            <div
              style={{
                position: "absolute",
                width: 1180,
                height: 16,
                background:
                  "linear-gradient(90deg, transparent, #38bdf8, #ffffff, #fde047, transparent)",
                rotate: "-18deg",
                boxShadow: "0 0 40px #fde047",
                opacity: interpolate(
                  frame - critLocal,
                  [0, 5, 18],
                  [0, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: `${interpolate(
                  frame - critLocal,
                  [0, 18],
                  [-380, 380],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                )}px 0px`,
              }}
            />
            <div
              style={{
                fontFamily: sansFont,
                fontSize: 138,
                fontWeight: 900,
                color: "#fde047",
                lineHeight: 0.95,
                WebkitTextStroke: "10px #030816",
                paintOrder: "stroke fill",
                textShadow: "0 0 55px rgba(253,224,71,0.9)",
              }}
            >
              100% CRIT!
            </div>
            <div
              style={{
                marginTop: 24,
                padding: "14px 36px",
                backgroundColor: "#0284c7",
                border: "3px solid #fde047",
                fontFamily: sansFont,
                fontSize: 36,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: 3,
              }}
            >
              ENHANCED INTRO • TEAM HEAL + NUKE
            </div>
          </div>
        ) : null}
      </div>

      {/* Starlight Flash on Discernment */}
      <AbsoluteFill
        style={{
          backgroundColor: "#fef9c3",
          opacity: critFlash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 5: 2D WUTHERING WAVES BUILD HUD (250% ER GAUGE + OFFICIAL WEAPON ICONS)
// ============================================================================
export const Act5BuildGuide2D: React.FC<SkFonts> = ({
  sansFont,
  serifFont,
}) => {
  const frame = useCurrentFrame();
  const actStart = SK_ACTS[4].startFrame;
  const weaponsLocal = SK_CUES.build_weapons - actStart;
  const echoLocal = SK_CUES.build_echo - actStart;

  const wSlide = interpolate(frame - weaponsLocal, [0, 14], [480, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const eSlide = interpolate(frame - echoLocal, [0, 14], [-480, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <AbsoluteFill>
      <TethysGridBackdrop2D accent="#fde047" />

      {/* Official Splash Art subtle lower-right watermark */}
      <Img
        name="Build Backdrop Splash"
        src={staticFile("shorekeeper/splash-cutout.png")}
        style={{
          position: "absolute",
          right: -130,
          bottom: 180,
          width: 860,
          opacity: 0.24,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 155,
          left: 72,
          right: 72,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: "#fde047",
          }}
        >
          04 • QUICK BUILD GUIDE
        </div>
        <div
          style={{
            fontFamily: serifFont,
            fontSize: 78,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 8,
            WebkitTextStroke: "8px #030816",
            paintOrder: "stroke fill",
          }}
        >
          BUILD ANTI RIBET
        </div>
      </div>

      {/* Main 2D HUD Content Stack */}
      <div
        style={{
          position: "absolute",
          top: 350,
          left: 76,
          right: 76,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        {/* 2D Animated Radial Energy Regen Gauge (0% -> 250% MAX!) */}
        <EnergyRegenGauge2D localFrame={frame} fontFamily={sansFont} />

        {/* Official Weapons Row (Stellar Symphony & Variation) */}
        {frame >= weaponsLocal ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              gap: 20,
              translate: `${wSlide}px 0px`,
            }}
          >
            {/* 5★ Signature: Stellar Symphony */}
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "20px 22px",
                backgroundColor: "rgba(8, 20, 48, 0.92)",
                borderLeft: "8px solid #fde047",
                borderTop: "2px solid rgba(253,224,71,0.45)",
              }}
            >
              <Img
                name="Stellar Symphony Icon"
                src={staticFile("shorekeeper/weapon-stellar.png")}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 14,
                  backgroundColor: "rgba(253,224,71,0.14)",
                  border: "2px solid #fde047",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#fde047",
                    letterSpacing: 2,
                  }}
                >
                  5★ SIGNATURE
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 32,
                    fontWeight: 900,
                    color: "#ffffff",
                    lineHeight: 1.15,
                    marginTop: 4,
                  }}
                >
                  Stellar Symphony
                </div>
              </div>
            </div>

            {/* 4★ F2P Best: Variation */}
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "20px 22px",
                backgroundColor: "rgba(8, 20, 48, 0.92)",
                borderLeft: "8px solid #a855f7",
                borderTop: "2px solid rgba(168,85,247,0.45)",
              }}
            >
              <Img
                name="Variation Icon"
                src={staticFile("shorekeeper/weapon-variation.png")}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 14,
                  backgroundColor: "rgba(168,85,247,0.16)",
                  border: "2px solid #c084fc",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#c084fc",
                    letterSpacing: 2,
                  }}
                >
                  4★ F2P BEST
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 34,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 4,
                  }}
                >
                  Variation
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Echo Set & Future-Proof Strip + Main Stat Summary Row */}
        {frame >= echoLocal ? (
          <>
            <div
              style={{
                width: "100%",
                padding: "24px 30px",
                backgroundColor: "rgba(6, 28, 42, 0.92)",
                borderLeft: "10px solid #34d399",
                borderTop: "2px solid rgba(52,211,153,0.5)",
                translate: `${eSlide}px 0px`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 24,
                    fontWeight: 900,
                    color: "#34d399",
                    letterSpacing: 3,
                  }}
                >
                  ECHO SET & MAIN ECHO
                </div>
                <div
                  style={{
                    fontFamily: sansFont,
                    fontSize: 38,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 4,
                  }}
                >
                  Rejuvenating Glow • Fallacy of No Return
                </div>
              </div>
            </div>

            {/* Crisp 3-Column Echo Main Stat Cheat Sheet */}
            <div
              style={{
                width: "100%",
                display: "flex",
                gap: 16,
                translate: `${eSlide}px 0px`,
              }}
            >
              {[
                { slot: "4-COST", stat: "HP% / CRIT DMG", c: "#38bdf8" },
                { slot: "3-COST", stat: "ENERGY REGEN", c: "#fde047" },
                { slot: "1-COST", stat: "HP%", c: "#34d399" },
              ].map((m) => (
                <div
                  key={m.slot}
                  style={{
                    flex: 1,
                    padding: "18px 16px",
                    backgroundColor: "rgba(8, 20, 48, 0.88)",
                    borderTop: `4px solid ${m.c}`,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: sansFont,
                      fontSize: 20,
                      fontWeight: 900,
                      letterSpacing: 3,
                      color: m.c,
                    }}
                  >
                    {m.slot}
                  </div>
                  <div
                    style={{
                      fontFamily: sansFont,
                      fontSize: 27,
                      fontWeight: 900,
                      color: "#ffffff",
                      marginTop: 6,
                    }}
                  >
                    {m.stat}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// ACT 6: CLOSING STARLIGHT CONSTELLATION + OFFICIAL SPLASH ART + SOBATWIBU CTA
// ============================================================================
export const Act6ShorekeeperOutro: React.FC<SkFonts> = ({
  sansFont,
  serifFont,
  tagline,
}) => {
  const frame = useCurrentFrame();
  const actStart = SK_ACTS[5].startFrame;
  const ctaLocal = SK_CUES.outro_cta - actStart;

  const splashScale = interpolate(frame, [0, 320], [1.02, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaPulse = 1 + 0.04 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <TethysGridBackdrop2D accent="#38bdf8" showScanline={false} />

      {/* Rotating 2D Astral Constellation Halo behind Splash Art */}
      <svg
        width="900"
        height="900"
        viewBox="0 0 900 900"
        style={{
          position: "absolute",
          left: 90,
          top: 320,
          opacity: 0.45,
        }}
      >
        <circle
          cx="450"
          cy="450"
          r="390"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="3"
          strokeDasharray="16 12"
          transform={`rotate(${frame * 0.5} 450 450)`}
        />
        <circle
          cx="450"
          cy="450"
          r="310"
          fill="none"
          stroke="#fde047"
          strokeWidth="2.5"
          transform={`rotate(${-frame * 0.7} 450 450)`}
        />
      </svg>

      {/* 100% OFFICIAL SPLASH ART CUTOUT SHOREKEEPER */}
      <Img
        name="Official Shorekeeper Splash Cutout"
        src={staticFile("shorekeeper/splash-cutout.png")}
        style={{
          position: "absolute",
          top: 260,
          left: -70,
          width: 1220,
          height: 1220,
          objectFit: "contain",
          scale: `${splashScale}`,
          filter: "drop-shadow(0 0 48px rgba(56, 189, 248, 0.5))",
        }}
      />

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(3,8,22,0.82) 0%, transparent 28%, transparent 66%, rgba(3,8,22,0.96) 94%)",
        }}
      />

      <ButterflySwarm2D count={8} />

      {/* Top SobatWibu Finale Emblem */}
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: sansFont,
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: 7,
            color: "#38bdf8",
          }}
        >
          ★ MUST-PULL SUPPORT WUWA ★
        </div>

        <Interactive.Div
          name="SobatWibu Shorekeeper Emblem"
          style={{
            marginTop: 12,
            fontFamily: serifFont,
            fontSize: 102,
            fontWeight: 900,
            letterSpacing: 4,
            color: "#fde047",
            textTransform: "uppercase",
            WebkitTextStroke: "9px #030816",
            paintOrder: "stroke fill",
            textShadow: "0 0 46px rgba(253,224,71,0.7)",
          }}
        >
          {tagline}
        </Interactive.Div>
      </div>

      {/* Pulsing CTA Banner */}
      {frame >= ctaLocal ? (
        <div
          style={{
            position: "absolute",
            bottom: 390,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "center",
            scale: `${ctaPulse}`,
          }}
        >
          <div
            style={{
              padding: "18px 40px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #0284c7, #2563eb)",
              border: "3px solid #fde047",
              fontFamily: sansFont,
              fontSize: 36,
              fontWeight: 900,
              color: "#ffffff",
              boxShadow: "0 0 40px rgba(56, 189, 248, 0.78)",
            }}
          >
            💬 UDAH PUNYA ATAU NUNGGU RERUN?
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
