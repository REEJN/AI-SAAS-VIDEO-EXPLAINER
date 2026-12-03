import React from "react";
import { Composition } from "remotion";
import timing from "./timing.json";
import { HEIGHT, WIDTH } from "./theme";
import { MasterVideo } from "./MasterVideo";
import { Scene1Chaos } from "./scenes/Scene1Chaos";
import { Scene2Reveal } from "./scenes/Scene2Reveal";
import { Scene3Schedule } from "./scenes/Scene3Schedule";
import { Scene4Grades } from "./scenes/Scene4Grades";
import { Scene5Pass } from "./scenes/Scene5Pass";
import { Scene6Connect } from "./scenes/Scene6Connect";
import { Scene7Stats } from "./scenes/Scene7Stats";
import { Scene8Finale } from "./scenes/Scene8Finale";

export const RemotionRoot: React.FC = () => {
  const s = timing.scenes;
  return (
    <>
      <Composition
        id="Master"
        component={MasterVideo}
        durationInFrames={timing.totalFrames}
        fps={timing.fps}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ enableSfx: true }}
      />
      <Composition id="Scene1" component={Scene1Chaos} durationInFrames={s[0].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[0].duration }} />
      <Composition id="Scene2" component={Scene2Reveal} durationInFrames={s[1].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[1].duration }} />
      <Composition id="Scene3" component={Scene3Schedule} durationInFrames={s[2].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[2].duration }} />
      <Composition id="Scene4" component={Scene4Grades} durationInFrames={s[3].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[3].duration }} />
      <Composition id="Scene5" component={Scene5Pass} durationInFrames={s[4].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[4].duration }} />
      <Composition id="Scene6" component={Scene6Connect} durationInFrames={s[5].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[5].duration }} />
      <Composition id="Scene7" component={Scene7Stats} durationInFrames={s[6].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[6].duration }} />
      <Composition id="Scene8" component={Scene8Finale} durationInFrames={s[7].duration} fps={timing.fps} width={WIDTH} height={HEIGHT} defaultProps={{ duration: s[7].duration }} />
    </>
  );
};
