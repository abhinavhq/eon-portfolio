"use client";

import Link from "next/link";
import { Knot } from "@/components/ui/Knot";
import { PERSONAL_INFO } from "@/config/portfolio";

export function HeroSection({ onOpenAi }: { onOpenAi: () => void }) {
  return <section id="home" className="mx-auto grid w-full max-w-7xl items-center gap-6 px-6 pb-12 pt-28 md:grid-cols-2 md:px-12 md:py-32">
    <div>
      <p className="mb-6 font-mono text-sm uppercase tracking-[.18em] text-emerald-300">AI systems engineer · Bengaluru</p>
      <h1 className="font-display text-[clamp(4rem,8.8vw,8.5rem)] font-semibold leading-[.86] tracking-[-.075em]">Abhinav<br/><span className="text-emerald-200">Yadav.</span></h1>
      <p className="mt-8 max-w-md text-lg leading-relaxed text-zinc-300">I build search engines, graph reasoning agents, and the software that brings them to life.</p>
      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link className="rounded-full bg-emerald-200 px-6 py-3 font-semibold text-black hover:bg-white" href="/projects">Explore projects</Link>
        <button onClick={onOpenAi} className="underline underline-offset-4">Ask EON AI</button>
        <a href={PERSONAL_INFO.githubUrl} className="underline underline-offset-4">GitHub</a>
      </div>
    </div>
    <figure className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-emerald-200/20 bg-[#081713]" style={{backgroundImage:"radial-gradient(#326252 1px, transparent 1px)",backgroundSize:"20px 20px"}}>
      <Knot/>
      <figcaption className="flex justify-between border-t border-emerald-200/20 bg-[#081713] px-5 py-3 font-mono text-sm text-emerald-200"><span>Torus knot</span><span>p = 2 · q = 3</span></figcaption>
    </figure>
  </section>;
}
