"use client";
import { useEffect, useRef } from "react";

type Point = [number, number, number];
const circle = 2 * Math.PI;
function surface(shape: number, u: number, v: number): Point {
  const c = Math.cos,
    s = Math.sin;
  if (shape === 1 || shape === 4) {
    const lat = v / 2 - Math.PI / 2;
    const r = shape === 1 ? 1.65 : 1.1 + 0.55 * s(5 * u + 3 * v);
    return [r * c(lat) * c(u), r * s(lat), r * c(lat) * s(u)];
  }
  if (shape === 2) {
    const r = (1.35 + 0.55 * c(6 * u)) * (0.65 + 0.35 * c(v));
    return [r * c(u), r * s(u), 0.46 * s(v) + 0.42 * c(6 * u)];
  }
  function spine(t: number): Point {
    const r = 1.25 + 0.49 * c(3 * t);
    return shape === 3
      ? [1.83 * s(t), 0.95 * s(2 * t), 0.55 * c(t)]
      : [r * c(2 * t), r * s(2 * t), 0.73 * s(3 * t)];
  }
  const p = spine(u),
    q = spine(u + 0.001);
  const d = q.map((x, k) => x - p[k]),
    len = Math.hypot(...d);
  const [x, y, z] = d.map((x) => x / len),
    h = Math.hypot(x, y) || 1;
  const a = [-y / h, x / h, 0],
    b = [(-x * z) / h, (-y * z) / h, h];
  return p.map((x, k) => x + 0.24 * (a[k] * c(v) + b[k] * s(v))) as Point;
}
export default function StudioRenderer({
  shape,
  accent,
  mode,
  speed,
  pulse,
}: {
  shape: number;
  accent: string;
  mode: string;
  speed: number;
  pulse: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null),
    energy = useRef(0);
  useEffect(() => {
    if (pulse) energy.current = 1;
  }, [pulse]);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const light =
      mode === "Performance" || matchMedia("(max-width: 700px)").matches;
    const rows = shape === 1 ? 24 : light ? 72 : 112,
      cols = shape === 1 ? 14 : light ? 8 : 12;
    const mesh = Array.from({ length: rows }, (_, i) =>
      Array.from({ length: cols + 1 }, (_, j) =>
        surface(shape, (circle * i) / rows, (circle * j) / cols),
      ),
    );
    const hue = accent === "Ice" ? 192 : 158,
      saturation = accent === "Silver" ? 7 : 68;
    let frame = 0,
      visible = false,
      angle = 0.45,
      tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      vx = 0,
      vy = 0,
      previous = 0;
    function draw(now: number) {
      cancelAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const still = reduced.matches || speed === 0 || mode === "Minimal";
      const dt = Math.min(45, Math.max(0, now - previous));
      previous = now;
      if (!still) {
        angle += dt * speed * 0.00013;
        const step = Math.min(dt / 16.67, 2);
        const damping = Math.exp(-0.36 * step);
        vx = (vx + (tx - x) * 0.045 * step) * damping;
        vy = (vy + (ty - y) * 0.045 * step) * damping;
        x += vx * step;
        y += vy * step;
      }
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (!w || !h) return;
      const ratio = Math.min(devicePixelRatio, light ? 1.25 : 2);
      if (
        canvas.width !== Math.round(w * ratio) ||
        canvas.height !== Math.round(h * ratio)
      ) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(h * ratio);
      }
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx!.clearRect(0, 0, w, h);
      const amp = still ? 0 : energy.current;
      energy.current *= Math.exp(-dt / 320);
      const a = angle + x * 0.35,
        b =
          0.48 +
          y * 0.32 +
          (still ? 0 : Math.min(1, window.scrollY / innerHeight) * 0.26);
      const points = mesh.map((ring, i) =>
        ring.map(([px, py, pz], j) => {
          const u = px * Math.cos(a) - py * Math.sin(a),
            v = px * Math.sin(a) + py * Math.cos(a);
          const z = v * Math.sin(b) + pz * Math.cos(b);
          const scale =
            (Math.min(w, h) / (4.65 - z * 0.24)) *
            (1 + amp * 0.12 * Math.sin(i * 0.22 + j * 0.27));
          return [
            w / 2 + u * scale,
            h / 2 + (v * Math.cos(b) - pz * Math.sin(b)) * scale,
            z,
          ] as Point;
        }),
      );
      if (mode === "Cinematic") {
        const stars = light ? 20 : 46;
        for (let i = 0; i < stars; i++) {
          const theta = i * 2.39996 + a * 0.35;
          const radius = 0.25 + 0.19 * Math.sin(i * 19.7);
          const px = w * (0.5 + radius * Math.cos(theta)) + x * 4,
            py = h * (0.5 + radius * Math.sin(theta)) + y * 5;
          ctx!.fillStyle = `hsla(${hue},60%,76%,${0.22 + 0.2 * Math.cos(theta)})`;
          ctx!.beginPath();
          ctx!.arc(px, py, 0.7 + (i % 4) * 0.18, 0, circle);
          ctx!.fill();
        }
      }
      const faces = points
        .flatMap((ring, i) =>
          ring.slice(0, cols).map((p, j) => {
            const next = points[(i + 1) % rows];
            return { p, q: ring[j + 1], r: next[j + 1], s: next[j], i, j };
          }),
        )
        .sort((a, b) => a.p[2] - b.p[2]);
      for (const { p, q, r, s, i, j } of faces) {
        const shade = Math.max(
          0,
          Math.min(
            1,
            0.46 +
              p[2] * 0.24 +
              0.18 *
                Math.cos((i / rows) * circle * 3 + (j / cols) * circle + a),
          ),
        );
        if (shape === 4 || (shape === 1 && j % 3 === 0)) {
          ctx!.fillStyle = `hsla(${hue},${saturation}%,${45 + 50 * shade}%,${0.3 + 0.7 * shade})`;
          ctx!.beginPath();
          ctx!.arc(p[0], p[1], 0.55 + shade * 1.6, 0, circle);
          ctx!.fill();
          if (shape === 4) continue;
        }
        ctx!.beginPath();
        ctx!.moveTo(p[0], p[1]);
        ctx!.lineTo(q[0], q[1]);
        ctx!.lineTo(r[0], r[1]);
        ctx!.lineTo(s[0], s[1]);
        ctx!.closePath();
        ctx!.fillStyle = `hsl(${hue + shade * 14},${saturation / 2}%,${5 + shade ** 3 * 63}%)`;
        if (shape !== 1) ctx!.fill();
        ctx!.strokeStyle = `hsla(${hue},${saturation}%,${23 + shade * 70}%,${shape === 1 ? 0.45 : 0.78})`;
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      }
      if (amp > 0.04) {
        ctx!.strokeStyle = `rgba(167,243,208,${amp * 0.4})`;
        ctx!.beginPath();
        ctx!.ellipse(
          w / 2,
          h / 2,
          w * (0.48 - amp * 0.12),
          h * 0.18,
          -0.25,
          0,
          circle,
        );
        ctx!.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      previous = performance.now();
      draw(previous);
    }
    function pointer(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      tx = (2 * (e.clientX - rect.left)) / rect.width - 1;
      ty = (2 * (e.clientY - rect.top)) / rect.height - 1;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    canvas.addEventListener("pointermove", pointer);
    document.addEventListener("visibilitychange", refresh);
    reduced.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("pointermove", pointer);
      document.removeEventListener("visibilitychange", refresh);
      reduced.removeEventListener("change", refresh);
    };
  }, [shape, accent, mode, speed]);
  return <canvas ref={ref} aria-hidden="true" />;
}
