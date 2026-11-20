type Mood = "fresh" | "sour";

const PALETTE = {
  outline: "#241a12",
  crustFresh: "#c08445",
  breadFresh: "#f4dba8",
  crustSour: "#8f7b4b",
  breadSour: "#d9d3a2",
  ink: "#241a12",
  mold: "#7fa44f",
  moldDark: "#4f6b35",
};

function colorAt(x: number, y: number, mood: Mood): string | null {
  if (y < 2 || y > 13 || x < 2 || x > 13) return null;
  if (y < 4 && (x < 4 || x > 11)) return null;
  if (y > 11 && (x < 3 || x > 12)) return null;

  const edge =
    y === 2 ||
    y === 13 ||
    x === 2 ||
    x === 13 ||
    (y === 3 && (x === 3 || x === 12)) ||
    (y === 12 && (x === 3 || x === 12));
  if (edge) return PALETTE.outline;

  const crust = y <= 4 || y >= 11 || x <= 3 || x >= 12;
  const ink = PALETTE.ink;

  if (mood === "fresh") {
    if (y === 7 && (x === 5 || x === 10)) return ink;
    if (y === 8 && (x === 5 || x === 10)) return ink;
    if (y === 9 && x >= 6 && x <= 9) return ink;
  } else {
    if ((y === 6 || y === 8) && (x === 5 || x === 10)) return ink;
    if (y === 7 && (x === 4 || x === 6 || x === 9 || x === 11)) return ink;
    if (y === 9 && (x === 5 || x === 10)) return ink;
    if (y === 10 && x >= 6 && x <= 9) return ink;
    if (y === 4 && x >= 8 && x <= 10) return PALETTE.mold;
    if (y === 5 && x >= 9 && x <= 11) return PALETTE.moldDark;
    if (y === 11 && x >= 4 && x <= 5) return PALETTE.mold;
  }

  if (crust) return mood === "fresh" ? PALETTE.crustFresh : PALETTE.crustSour;
  return mood === "fresh" ? PALETTE.breadFresh : PALETTE.breadSour;
}

export function PixelToast({
  mood = "fresh",
  className = "",
}: {
  mood?: Mood;
  className?: string;
}) {
  const pixels = [];
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const color = colorAt(x, y, mood);
      if (color) {
        pixels.push(
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} />,
        );
      }
    }
  }

  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {pixels}
    </svg>
  );
}
