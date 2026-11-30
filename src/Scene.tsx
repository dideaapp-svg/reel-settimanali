import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type SceneProps = {
  background: string;
  color: string;
  accent: string;
  label: string;
  text: string;
  emoji: string;
};

export const Scene: React.FC<SceneProps> = ({
  background,
  color,
  accent,
  label,
  text,
  emoji,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const labelIn = spring({ frame: frame - 6, fps, config: { damping: 200 } });
  const emojiIn = spring({ frame: frame - 14, fps, config: { damping: 10 } });
  const float = Math.sin(frame / 12) * 10;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: background,
        justifyContent: "center",
        alignItems: "center",
        padding: 90,
        fontFamily: "Inter, sans-serif",
        opacity: exit,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 180,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: 8,
          textTransform: "uppercase",
          color: background,
          backgroundColor: accent,
          padding: "16px 36px",
          borderRadius: 60,
          opacity: labelIn,
          transform: `translateY(${(1 - labelIn) * -40}px)`,
        }}
      >
        {label}
      </div>

      <div
        style={{
          color,
          fontSize: 124,
          fontWeight: 900,
          lineHeight: 1.08,
          textAlign: "center",
          letterSpacing: -2,
          transform: `scale(${0.8 + enter * 0.2}) translateY(${(1 - enter) * 120}px)`,
          opacity: enter,
        }}
      >
        {text}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 220,
          fontSize: 190,
          transform: `scale(${emojiIn}) translateY(${float}px)`,
        }}
      >
        {emoji}
      </div>
    </AbsoluteFill>
  );
};
