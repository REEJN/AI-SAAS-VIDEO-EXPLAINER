import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timing from "./timing.json";
import { Scene1Chaos } from "./scenes/Scene1Chaos";
import { Scene2Reveal } from "./scenes/Scene2Reveal";
import { Scene3Schedule } from "./scenes/Scene3Schedule";
import { Scene4Grades } from "./scenes/Scene4Grades";
import { Scene5Pass } from "./scenes/Scene5Pass";
import { Scene6Connect } from "./scenes/Scene6Connect";
import { Scene7Stats } from "./scenes/Scene7Stats";
import { Scene8Finale } from "./scenes/Scene8Finale";
import { RealBlurProvider } from "./SubClock";

const SCENE_MAP: Record<string, React.FC<{ duration: number }>> = {
  scene1: Scene1Chaos,
  scene2: Scene2Reveal,
  scene3: Scene3Schedule,
  scene4: Scene4Grades,
  scene5: Scene5Pass,
  scene6: Scene6Connect,
  scene7: Scene7Stats,
  scene8: Scene8Finale,
};

export interface MasterVideoProps {
  enableSfx?: boolean;
}

export const MasterVideo: React.FC<MasterVideoProps> = ({ enableSfx = true }) => {
  const s = timing.scenes;

  // Key audio SFX cues synced to scene transitions and major phone taps
  const whooshFrames = [
    s[1].from - 3,
    s[2].from - 3,
    s[3].from - 3,
    s[4].from - 3,
    s[5].from - 3,
    s[6].from - 3,
    s[7].from - 3,
  ];

  const tapFrames = [
    s[2].from + 68, // Scene 3 room update tap
    s[3].from + 95, // Scene 4 parent sync toggle tap
    s[4].from + 75, // Scene 5 one-tap tuition clear
    s[5].from + 115, // Scene 6 RSVP tap
  ];

  const chimeFrames = [
    s[1].from + 72, // Scene 2 CDM Portal reveal
    s[4].from + 130, // Scene 5 tuition cleared receipt
    s[7].from + 12, // Scene 8 finale lockup
  ];

  return (
    <RealBlurProvider value={false}>
      <AbsoluteFill style={{ backgroundColor: "#090D16" }}>
        {/* Background Music Bed */}
        <Audio src={staticFile("audio/bgm.wav")} volume={0.34} />

        {/* Scenes + Voiceover Narration per scene */}
        {s.map((sc) => {
          const Comp = SCENE_MAP[sc.id];
          if (!Comp) return null;
          return (
            <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration} name={sc.name}>
              <Comp duration={sc.duration} />
              <Audio src={staticFile(sc.audioFile)} volume={0.98} />
            </Sequence>
          );
        })}

        {/* Tactile UI Sound Effects */}
        {enableSfx && (
          <>
            {whooshFrames.map((f, i) => (
              <Sequence key={`w-${i}`} from={Math.max(0, f)} durationInFrames={14}>
                <Audio src={staticFile("audio/sfx-whoosh.wav")} volume={0.35} />
              </Sequence>
            ))}
            {tapFrames.map((f, i) => (
              <Sequence key={`t-${i}`} from={f} durationInFrames={8}>
                <Audio src={staticFile("audio/sfx-tap.wav")} volume={0.55} />
              </Sequence>
            ))}
            {chimeFrames.map((f, i) => (
              <Sequence key={`c-${i}`} from={f} durationInFrames={24}>
                <Audio src={staticFile("audio/sfx-chime.wav")} volume={0.42} />
              </Sequence>
            ))}
          </>
        )}
      </AbsoluteFill>
    </RealBlurProvider>
  );
};
