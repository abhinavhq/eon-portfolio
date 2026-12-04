"use client";

import { useEffect, useRef } from "react";

// A torus knot with a moving local frame, projected into a depth-sorted wire mesh.
function center(t: number) {
  const radius = 1.5 + 0.55 * Math.cos(3 * t);
  return [radius * Math.cos(2 * t), radius * Math.sin(2 * t), 0.85 * Math.sin(3 * t)];
}

function makeMesh() {
  return Array.from({ length: 132 }, (_, i) => {
    const t = i * Math.PI * 2 / 132;
    const point = center(t);
    const tangent = center(t + 0.001).map((v, k) => v - point[k]);
    const [x, y, z] = tangent.map(v => v / Math.hypot(...tangent));
    const h = Math.hypot(x, y);
    const normal = [-y / h, x / h, 0];
    const binormal = [-z * x / h, -z * y / h, h];
    return Array.from({ length: 12 }, (_, j) => {
      const a = j * Math.PI / 6;
      return point.map((v, k) => v + 0.29 * (Math.cos(a) * normal[k] + Math.sin(a) * binormal[k]));
    });
  });
}

export function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mesh = makeMesh();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0.6, tilt = 0.6, frame = 0, last = 0, visible = false;
    function draw(time: number) {
      cancelAnimationFrame(frame);
      if (!visible) return;
      if (last && !motion.matches) angle += Math.min(time - last, 50) * 0.00013;
      last = time;
      const size = canvas.clientWidth;
      const pixels = Math.round(size * Math.min(devicePixelRatio, 2));
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
      if (!pixels) return;
      ctx!.setTransform(pixels / size, 0, 0, pixels / size, 0, 0);
      ctx!.clearRect(0, 0, size, size);
      const points = mesh.map(row => row.map(([x,y,z]) => {
        const u = x*Math.cos(angle) - y*Math.sin(angle), v = x*Math.sin(angle) + y*Math.cos(angle);
        const depth = v*Math.sin(tilt) + z*Math.cos(tilt);
        const scale = size / (5.9 - depth * 0.36);
        return [size/2 + u*scale, size/2 + (v*Math.cos(tilt)-z*Math.sin(tilt))*scale, depth];
      }));
      const faces = points.flatMap((row,i) => row.map((p,j) => {
        const next = points[(i+1)%points.length], k = (j+1)%row.length;
        return { vertices:[p,row[k],next[k],next[j]], depth:(p[2]+next[k][2])/2 };
      })).sort((a,b) => a.depth-b.depth);
      for (const {vertices, depth} of faces) {
        ctx!.beginPath();
        vertices.forEach(([x,y],i) => i ? ctx!.lineTo(x,y) : ctx!.moveTo(x,y));
        ctx!.closePath();
        ctx!.fillStyle = "hsl(163 39% " + (12+depth*4) + "%)";
        ctx!.fill();
        ctx!.strokeStyle = "hsl(" + (158+depth*9) + " 80% " + (57+depth*12) + "%)";
        ctx!.lineWidth = 0.85;
        ctx!.stroke();
      }
      if (!motion.matches) frame = requestAnimationFrame(draw);
    }
    function refresh() { last = 0; draw(performance.now()); }
    function point(e: PointerEvent) {
      if (motion.matches) return;
      tilt = 0.3 + (e.clientY-canvas.getBoundingClientRect().top)/canvas.clientHeight;
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(canvas);
    const resize = new ResizeObserver(refresh);
    resize.observe(canvas);
    motion.addEventListener("change",refresh);
    canvas.addEventListener("pointermove",point);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); motion.removeEventListener("change",refresh); canvas.removeEventListener("pointermove",point); };
  }, []);
  return <canvas ref={ref} width={600} height={600} aria-label="Three-dimensional mint wireframe torus knot" role="img" className="relative h-auto w-full" />;
}
