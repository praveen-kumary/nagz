type Props = {
  id: string;
  description: string;
  height?: string;
  tone?: "ink" | "chalk";
  aspect?: string;
};

export function ImagePlaceholder({ id, description, height, tone = "ink", aspect }: Props) {
  const isInk = tone === "ink";
  return (
    <div
      role="img"
      aria-label={description}
      className="w-full overflow-hidden relative flex items-center justify-center"
      style={{
        height,
        aspectRatio: aspect,
        backgroundColor: isInk ? "var(--ink-3)" : "var(--chalk-2)",
        border: `1px solid ${isInk ? "var(--ink-4)" : "var(--chalk-3)"}`,
      }}
    >
      <div className="px-6 py-8 text-center max-w-md">
        <span
          className="block uppercase"
          style={{
            color: "var(--amber)",
            fontFamily: "Manrope, sans-serif",
            fontSize: "11px",
            letterSpacing: "0.22em",
            fontWeight: 700,
          }}
        >
          {id}
        </span>
        <p
          className="mt-3 leading-relaxed"
          style={{
            color: isInk ? "var(--fog-2)" : "var(--fog)",
            fontFamily: "Manrope, sans-serif",
            fontSize: "12px",
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export function BeforeAfterPlaceholder({ name, city, result }: { name: string; city: string; result: string }) {
  return (
    <div className="grid grid-cols-2" style={{ height: 280, backgroundColor: "var(--ink-4)" }}>
      {(["BEFORE", "AFTER"] as const).map((label, i) => (
        <div
          key={label}
          className="relative flex items-center justify-center"
          style={{
            backgroundColor: "var(--ink-3)",
            borderRight: i === 0 ? "1px solid var(--ink-4)" : "none",
          }}
        >
          <div
            className="absolute top-3 left-3 uppercase"
            style={{
              color: "var(--amber)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "10px",
              letterSpacing: "0.22em",
              fontWeight: 700,
            }}
          >
            {label}
          </div>
          <div
            className="absolute bottom-3 left-3 right-3"
            style={{
              color: "var(--fog-2)",
              fontFamily: "Manrope, sans-serif",
              fontSize: "10px",
            }}
          >
            {name} · {city} · {result}
          </div>
        </div>
      ))}
    </div>
  );
}
