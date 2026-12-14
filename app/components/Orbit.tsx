import { memo, useId } from "react";
import styles from "./Orbit.module.css";

// Project cross sections of a closed space curve onto the drawing plane.
// Each circle is viewed along the curve tangent, giving an elliptical rim.
const tau = Math.PI * 2;
function point(t: number) {
  return [
    87 * Math.cos(t) + 18 * Math.cos(2 * t + 1),
    58 * Math.sin(2 * t) + 17 * Math.cos(t + 0.7),
    75 * Math.sin(t + 0.22) - 18 * Math.cos(3 * t),
  ];
}
function rings(count: number) {
  return Array.from({ length: count }, (_, i) => {
    const t = (i * tau) / count;
    const [x, y, z] = point(t);
    const [a, b, c] = point(t + 0.001);
    const radius = 26 + z / 14 + 4 * Math.cos(3 * t);
    return {
      x: +(150 + x).toFixed(2),
      y: +(113 + y).toFixed(2),
      depth: z,
      width: +Math.max(
        0.4,
        (radius * Math.abs(c - z)) / Math.hypot(a - x, b - y, c - z),
      ).toFixed(2),
      height: +radius.toFixed(2),
      angle: +((Math.atan2(b - y, a - x) * 360) / tau).toFixed(2),
    };
  }).sort((a, b) => a.depth - b.depth);
}
const coils = rings(105);

export const Orbit = memo(function Orbit() {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      viewBox="0 0 300 226"
      className={styles.orbit}
      aria-hidden="true"
      focusable="false"
      width="300"
      height="226"
    >
      <defs>
        <linearGradient id={id + "rim"} x2="1" y2="1">
          <stop stopColor="var(--orbit-ice)" />
          <stop offset=".38" stopColor="var(--orbit-blue)" />
          <stop offset=".86" stopColor="var(--orbit-mint)" />
          <stop offset="1" stopColor="var(--orbit-ice)" />
        </linearGradient>
      </defs>
      <g
        stroke={"url(#" + id + "rim)"}
        strokeWidth="1.06"
        fill="var(--orbit-core)"
      >
        {coils.map(({ x, y, width, height, angle, depth }, index) => (
          <ellipse
            key={index}
            rx={width}
            ry={height}
            fillOpacity={depth > 0 ? 0.34 : 0.18}
            strokeOpacity={0.74 + depth / 370}
            transform={`translate(${x} ${y}) rotate(${angle})`}
          />
        ))}
      </g>
    </svg>
  );
});
