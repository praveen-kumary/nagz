type Props = {
  id: string;
  description: string;
  aspect?: string; // e.g. "3/4", "1/1", "4/5"
  tone?: "dark" | "light" | "amber";
};

export function ImagePlaceholder({ id, description, aspect = "3/4", tone = "dark" }: Props) {
  const bg =
    tone === "amber"
      ? "linear-gradient(135deg, #2a1f10, #1a1208)"
      : tone === "light"
        ? "linear-gradient(135deg, #e8e3d9, #d4cdbe)"
        : "linear-gradient(135deg, #1A1A1A, #0A0A0A)";
  const fg = tone === "light" ? "#141414" : "#F0EBE1";
  return (
    <div
      role="img"
      aria-label={description}
      className="w-full overflow-hidden relative"
      style={{ aspectRatio: aspect, background: bg, border: "1px solid #2A2A2A" }}
    >
      <div className="absolute inset-0 flex flex-col justify-end p-6" style={{ color: fg }}>
        <span className="text-[0.62rem] uppercase tracking-[0.2em] font-bold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>
          {id}
        </span>
        <p className="mt-2 text-xs leading-relaxed opacity-70" style={{ fontFamily: "DM Sans, sans-serif" }}>
          {description}
        </p>
      </div>
      {/* faint texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(240,165,0,0.08), transparent 60%)",
        }}
      />
    </div>
  );
}

export function BeforeAfterPlaceholder({ name, city, result }: { name: string; city: string; result: string }) {
  return (
    <div className="grid grid-cols-2 gap-1">
      {(["BEFORE", "AFTER"] as const).map((label) => (
        <div
          key={label}
          className="relative overflow-hidden"
          style={{ aspectRatio: "3/4", background: "linear-gradient(135deg, #1A1A1A, #0A0A0A)", border: "1px solid #2A2A2A" }}
        >
          <div className="absolute top-3 left-3 text-[0.6rem] uppercase tracking-[0.2em] font-bold" style={{ color: "#F0A500", fontFamily: "Syne, sans-serif" }}>
            {label}
          </div>
          <div className="absolute bottom-3 left-3 right-3 text-[0.65rem]" style={{ color: "#F0EBE1", fontFamily: "DM Sans, sans-serif" }}>
            {name} · {city} · {result}
          </div>
        </div>
      ))}
    </div>
  );
}
