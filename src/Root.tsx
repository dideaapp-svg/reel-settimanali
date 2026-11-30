import { Composition } from "remotion";
import { Reel1, REEL1_DURATION } from "./Reel1";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Reel1"
    component={Reel1}
    durationInFrames={REEL1_DURATION}
    fps={30}
    width={1080}
    height={1920}
  />
);
