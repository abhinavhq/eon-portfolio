"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SculptureStudio } from "@/components/ui/SculptureStudio";
import { PERSONAL_INFO } from "@/config/portfolio";

export function HeroSection({ onOpenAi }: { onOpenAi: () => void }) {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    function tick() {
      setClock(format.format(new Date()));
    }
    tick();
    const timer = setInterval(tick, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section
      id="home"
      className="eon-hero mx-auto grid w-full max-w-7xl items-center gap-6 px-6 pb-12 pt-28 md:grid-cols-2 md:px-12 md:py-32"
    >
      <div>
        <p className="mb-6 font-mono text-sm uppercase tracking-[.18em] text-emerald-300">
          EON / Abhinav Yadav · Bengaluru {clock && <time>{clock} IST</time>}
        </p>
        <h1 className="font-display text-[clamp(4rem,8.8vw,8.5rem)] font-semibold leading-[.86] tracking-[-.075em]">
          Building
          <br />
          <em>beyond</em> the
          <br />
          ordinary.
        </h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-zinc-300">
          I’m Abhinav, a computer science student building search engines, graph
          reasoning agents, and the software that brings them to life.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            className="rounded-full bg-emerald-200 px-6 py-3 font-semibold text-black hover:bg-white"
            href="/projects"
          >
            Explore projects
          </Link>
          <button onClick={onOpenAi} className="underline underline-offset-4">
            Ask EON AI
          </button>
          <a
            href={PERSONAL_INFO.githubUrl}
            className="underline underline-offset-4"
          >
            GitHub
          </a>
          <Link href="/experiments" className="underline underline-offset-4">
            Experimental lab
          </Link>
        </div>
      </div>
      <SculptureStudio />
    </section>
  );
}
