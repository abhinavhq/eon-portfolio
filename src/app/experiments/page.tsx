import Link from "next/link";
import { SculptureStudio } from "@/components/ui/SculptureStudio";
export const metadata = {
  title: "Form studies | EON Experimental Lab",
  alternates: { canonical: "/experiments" },
};
export default function Experiments() {
  return (
    <main className="lab-page">
      <div>
        <Link href="/">EON / Home</Link>
        <p className="eyebrow">実験 / Experimental lab</p>
        <h1>
          Form studies<span>.</span>
        </h1>
        <p>
          Five mathematical objects share a single projection. Change the
          surface, turn the light, or send a pulse through the mesh.
        </p>
        <Link href="/projects">Explore engineering projects</Link>
      </div>
      <SculptureStudio />
    </main>
  );
}
