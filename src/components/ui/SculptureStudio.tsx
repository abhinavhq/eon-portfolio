"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const Renderer = dynamic(() => import("./StudioRenderer"), { ssr: false });
export const shapes = [
  "EON Core",
  "Neural Sphere",
  "Quantum Bloom",
  "Infinity Structure",
  "Digital Singularity",
] as const;

export function SculptureStudio() {
  const [shape, setShape] = useState(0);
  const [mode, setMode] = useState("Cinematic");
  const [accent, setAccent] = useState("Mint");
  const [speed, setSpeed] = useState(1);
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("eon-studio") || "{}");
      if (shapes[saved.shape as number]) setShape(saved.shape);
      if (["Minimal", "Performance", "Cinematic"].includes(saved.mode))
        setMode(saved.mode);
      if (["Mint", "Ice", "Silver"].includes(saved.accent))
        setAccent(saved.accent);
      if ([0, 1, 2].includes(saved.speed)) setSpeed(saved.speed);
    } catch {}
  }, []);
  function save(next = { shape, mode, accent, speed }) {
    try {
      localStorage.setItem("eon-studio", JSON.stringify(next));
    } catch {}
  }
  useEffect(() => {
    document.documentElement.dataset.studio = mode;
    document.documentElement.dataset.accent = accent;
  }, [mode, accent]);
  return (
    <figure className="studio">
      <div className="studio-caption">
        <span>永遠 / Form studies</span>
        <span>{String(shape + 1).padStart(2, "0")} / 05</span>
      </div>
      <button
        className="sculpture-stage"
        aria-label={"Pulse " + shapes[shape]}
        onClick={() => setPulse((p) => p + 1)}
      >
        <Renderer
          shape={shape}
          accent={accent}
          mode={mode}
          speed={speed}
          pulse={pulse}
        />
      </button>
      <figcaption>
        <strong>{shapes[shape]}</strong>
        <span>Tap to pulse</span>
      </figcaption>
      <div className="studio-controls">
        <label>
          Sculpture
          <select
            aria-label="Sculpture"
            value={shape}
            onChange={(e) => {
              const n = Number(e.target.value);
              setShape(n);
              save({ shape: n, mode, accent, speed });
            }}
          >
            {shapes.map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <details id="visual-settings">
          <summary>Visual settings</summary>
          <div className="settings">
            <label>
              Rendering
              <select
                aria-label="Rendering"
                value={mode}
                onChange={(e) => {
                  setMode(e.target.value);
                  save({ shape, mode: e.target.value, accent, speed });
                }}
              >
                {["Cinematic", "Minimal", "Performance"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Accent
              <select
                aria-label="Accent"
                value={accent}
                onChange={(e) => {
                  setAccent(e.target.value);
                  save({ shape, mode, accent: e.target.value, speed });
                }}
              >
                {["Mint", "Ice", "Silver"].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              Motion
              <select
                aria-label="Motion"
                value={speed}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setSpeed(n);
                  save({ shape, mode, accent, speed: n });
                }}
              >
                {["Still", "Slow", "Full"].map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>
      </div>
    </figure>
  );
}
