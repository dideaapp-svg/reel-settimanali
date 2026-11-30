import { AbsoluteFill, Sequence } from "remotion";
import { Scene } from "./Scene";

const SCENE = 150; // 5 secondi a 30 fps
const FINALE = 240; // 8 secondi: finale più lento
export const REEL3_DURATION = SCENE * 2 + FINALE; // 18 secondi

export const Reel3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Sequence durationInFrames={SCENE}>
      <Scene
        background="#C8102E"
        color="#FFF6E5"
        accent="#FFD23F"
        label="Bologna"
        text="Il pane raffermo si butta? Mai!"
        emoji="🍞"
      />
    </Sequence>
    <Sequence from={SCENE} durationInFrames={SCENE}>
      <Scene
        background="#FFD23F"
        color="#4A2511"
        accent="#C8102E"
        label="Il consiglio"
        text="Spruzzalo d'acqua e scaldalo 5 minuti a 180°"
        emoji="🔥"
      />
    </Sequence>
    <Sequence from={SCENE * 2} durationInFrames={FINALE}>
      <Scene
        background="#4A2511"
        color="#FFF6E5"
        accent="#FFD23F"
        label="Il nostro forno"
        text="Seguici per altri segreti dal forno 👉"
        emoji="❤️"
        slow
      />
    </Sequence>
  </AbsoluteFill>
);
