export function ProjectPlate({ slug }: { slug: string }) {
  const variant = slug.includes("pumpkin")
    ? 1
    : slug.includes("multi-agent")
      ? 2
      : slug.includes("nova")
        ? 3
        : 0;
  const count = [24, 27, 18, 12][variant];
  const points = Array.from({ length: count }, (_, i) => {
    const angle = i * 2.39996;
    if (variant === 1)
      return [28 + (i % 9) * 32, 28 + Math.floor(i / 9) * 28 + Math.cos(i) * 9];
    if (variant === 3) return [38 + (i % 4) * 78, 23 + Math.floor(i / 4) * 36];
    const r = variant === 2 ? ((i % 3) + 1) * 18 : Math.sqrt(i + 1) * 12;
    return [160 + 2 * r * Math.cos(angle), 60 + r * 0.84 * Math.sin(angle)];
  });
  return (
    <svg aria-hidden="true" viewBox="0 0 320 120" className="project-plate">
      {points.map(([x, y], i) => {
        const [xx, yy] =
          points[(i + (variant === 1 ? 9 : variant === 3 ? 1 : 5)) % count];
        return (
          <g key={i}>
            <path
              d={
                variant === 3
                  ? `M ${x} ${y} H ${(x + xx) / 2} V ${yy} H ${xx}`
                  : `M ${x} ${y} L ${xx} ${yy}`
              }
              fill="none"
              stroke="currentColor"
              opacity=".44"
            />
            {variant === 3 || variant === 1 ? (
              <rect
                x={x - 5}
                y={y - 3}
                width={variant === 3 ? 18 : 9}
                height={7}
                rx="2"
                fill="currentColor"
              />
            ) : (
              <circle
                cx={x}
                cy={y}
                r={i % 4 === 0 ? 4 : 2}
                fill="currentColor"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
