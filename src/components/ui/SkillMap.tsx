"use client";
import { SKILL_CATEGORIES } from "@/config/portfolio";
export function SkillMap({
  active,
  select,
}: {
  active: number;
  select: (id: number) => void;
}) {
  return (
    <div className="skill-map" aria-label="Explore skill clusters">
      {SKILL_CATEGORIES.map((category, i) => {
        const angle = (i * 2 * Math.PI) / SKILL_CATEGORIES.length;
        const focus = (active * 2 * Math.PI) / SKILL_CATEGORIES.length;
        const depth = Math.cos(angle - focus);
        return (
          <button
            key={category.title}
            style={{
              left: 50 + 32 * Math.cos(angle) + "%",
              top: 50 + 33 * Math.sin(angle) + "%",
              transform: `translate(-50%, -50%) translateZ(${depth * 48}px)`,
            }}
            aria-pressed={i === active}
            onClick={() => select(i)}
            title={category.skills.map((s) => s.name).join(", ")}
          >
            <span aria-hidden="true">
              {category.skills.map((s, j) => (
                <i
                  key={s.name}
                  style={{
                    transform: `rotate(${(360 * j) / category.skills.length}deg) translateX(${16 + (j % 3) * 3}px)`,
                  }}
                />
              ))}
            </span>
            {category.title}
          </button>
        );
      })}
    </div>
  );
}
