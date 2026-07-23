/**
 * The "Clawd" pixel mascot, extracted from the reference site's SVG:
 * an 18x6 grid stretched to 65x48 (preserveAspectRatio "none" makes the
 * pixels taller than wide). Eyes are transparent gaps at (5,1) and (12,1);
 * pass eyeFill to paint them.
 */
type Props = {
  width?: number;
  height?: number;
  eyeFill?: string;
  className?: string;
};

export default function PixelSprite({ width = 65, height = 48, eyeFill, className }: Props) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 6"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g fill="var(--accent, #d77757)">
        <rect x="3" y="0" width="1" height="2" />
        <rect x="14" y="0" width="1" height="2" />
        <rect x="4" y="0" width="10" height="1" />
        <rect x="4" y="1" width="1" height="1" />
        <rect x="6" y="1" width="6" height="1" />
        <rect x="13" y="1" width="1" height="1" />
        <rect x="1" y="2" width="1" height="1" />
        <rect x="2" y="2" width="2" height="1" />
        <rect x="3" y="3" width="1" height="1" />
        <rect x="14" y="2" width="2" height="1" />
        <rect x="14" y="3" width="1" height="1" />
        <rect x="16" y="2" width="1" height="1" />
        <rect x="4" y="2" width="10" height="2" />
        <rect x="4" y="4" width="1" height="1" />
        <rect x="6" y="4" width="1" height="1" />
        <rect x="11" y="4" width="1" height="1" />
        <rect x="13" y="4" width="1" height="1" />
      </g>
      {eyeFill && (
        <>
          <rect x="5" y="1" width="1" height="1" fill={eyeFill} />
          <rect x="12" y="1" width="1" height="1" fill={eyeFill} />
        </>
      )}
    </svg>
  );
}
