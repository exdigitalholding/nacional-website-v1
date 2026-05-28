type Props = {
  color?: "gold" | "green";
  size?: number;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
};

export default function AmbientGlow({
  color = "gold",
  size = 600,
  opacity = 0.12,
  className = "",
  style,
}: Props) {
  const rgb = color === "gold" ? "244, 196, 48" : "0, 168, 89";
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-0 ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at center, rgba(${rgb}, ${opacity}) 0%, rgba(${rgb}, 0) 65%)`,
        filter: "blur(80px)",
        borderRadius: "50%",
        ...style,
      }}
    />
  );
}
