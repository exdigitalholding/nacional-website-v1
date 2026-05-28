type Props = {
  className?: string;
  style?: React.CSSProperties;
  alt?: string;
};

export default function Logo({
  className = "",
  style,
  alt = "Nacional Software House",
}: Props) {
  // eslint-disable-next-line @next/next/no-img-element
  return (
    <img
      src="/logo/nacional-logo.svg"
      alt={alt}
      className={className}
      style={style}
      draggable={false}
    />
  );
}
