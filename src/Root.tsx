import { Composition } from "remotion";
import { Reel1, REEL1_DURATION } from "./Reel1";
import { Reel2, REEL2_DURATION } from "./Reel2";
import { Reel3, REEL3_DURATION } from "./Reel3";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Reel1"
      component={Reel1}
      durationInFrames={REEL1_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="Reel2"
      component={Reel2}
      durationInFrames={REEL2_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="Reel3"
      component={Reel3}
      durationInFrames={REEL3_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
