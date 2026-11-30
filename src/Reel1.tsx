import { AbsoluteFill, Sequence } from "remotion";
import { Scene } from "./Scene";

const SCENE = 150; // 5 secondi a 30 fps
export const REEL1_DURATION = SCENE * 3; // 15 secondi

export const Reel1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Sequence durationInFrames={SCENE}>
      <Scene
        background="#C8102E"
        color="#FFF6E5"
        accent="#FFD23F"
        label="Bologna"
        text="Sai perché il pane fresco profuma così tanto?"
        emoji="🥖"
      />
    </Sequence>
    <Sequence from={SCENE} durationInFrames={SCENE}>
      <Scene
        background="#FFD23F"
        color="#4A2511"
        accent="#C8102E"
        label="Il consiglio"
        text="Conservalo in un sacchetto di carta, mai in frigo!"
        emoji="🧺"
      />
    </Sequence>
    <Sequence from={SCENE * 2} durationInFrames={SCENE}>
      <Scene
        background="#4A2511"
        color="#FFF6E5"
        accent="#FFD23F"
        label="Il nostro forno"
        text="Seguici per altri segreti dal forno 👉"
        emoji="❤️"
      />
    </Sequence>
  </AbsoluteFill>
);
