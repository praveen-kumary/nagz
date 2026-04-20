type Props = { children: React.ReactNode; variant?: "gold" | "blue" };

export function EyebrowLabel({ children, variant = "gold" }: Props) {
  const color = variant === "gold" ? "#F0A500" : "#1E6FD9";
  return (
    <span
      className="inline-flex items-center gap-3 font-display font-bold uppercase"
      style={{
        color,
        fontFamily: "Syne, sans-serif",
        fontSize: "0.68rem",
        letterSpacing: "0.18em",
      }}
    >
      <span style={{ display: "inline-block", width: 28, height: 2, backgroundColor: color }} />
      {children}
    </span>
  );
}
