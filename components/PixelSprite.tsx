const GRID = [
  "0110110",
  "1111111",
  "1011101",
  "1111111",
  "0111110",
  "0101010",
];

export default function PixelSprite({ size = 8 }: { size?: number }) {
  return (
    <div
      aria-hidden
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${GRID[0].length}, ${size}px)`,
      }}
    >
      {GRID.flatMap((row, y) =>
        row.split("").map((cell, x) => (
          <div
            key={`${x}-${y}`}
            style={{
              width: size,
              height: size,
              background: cell === "1" ? "var(--accent)" : "transparent",
            }}
          />
        ))
      )}
    </div>
  );
}
