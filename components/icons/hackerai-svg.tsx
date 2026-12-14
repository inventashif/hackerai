import type { FC } from "react";

interface HackerAISVGProps {
  theme: "dark" | "light";
  scale?: number;
}

/** Keep the former export name for compatibility with existing components. */
export const HackerAISVG: FC<HackerAISVGProps> = ({ scale = 1 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 1254 1254"
    aria-hidden="true"
    width={Math.round(194 * scale)}
    height={Math.round(194 * scale)}
    className="shrink-0"
  >
    <g fill="var(--brand, #a8f568)">
      <path d="M127 314 547 68v118L235 371v464l391 296v107L127 870Z" />
      <path d="M1127 314 707 68v118l312 185v464l-393 296v107l501-368Z" />
      <path d="m309 422 141-82v100l-57 34v324l233 175v105L309 837Z" />
      <path d="m945 422-141-82v100l57 34v324L626 973v105l319-241Z" />
      <path d="m561 531 132-80v335l-132 84Z" />
      <path d="m627 247 93 92-93 91-92-91Z" />
    </g>
  </svg>
);
