type Props = { children: React.ReactNode; variant?: "amber" | "cobalt" };

export function EyebrowLabel({ children, variant = "amber" }: Props) {
  const color = variant === "amber" ? "var(--amber)" : "var(--cobalt)";
  return (
    <span
      className="inline-flex items-center gap-3 font-body uppercase"
      style={{
        color,
        fontFamily: "Manrope, sans-serif",
        fontSize: "11px",
        letterSpacing: "0.22em",
        fontWeight: 700,
      }}
    >
      <span style={{ display: "inline-block", width: 24, height: 1, backgroundColor: color }} />
      {children}
    </span>
  );
}
