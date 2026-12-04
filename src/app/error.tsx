"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="text-4xl">This view couldn’t load.</h1>
      <div className="mt-6 flex gap-6">
        <button onClick={reset}>Try again</button>
        <Link href="/">Return home</Link>
      </div>
    </main>
  );
}
