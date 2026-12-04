"use client";
import { useState } from "react";
import { GitHubRepo } from "@/types";
import { motion } from "framer-motion";
export function ArchiveBrowser({ repos }: { repos: GitHubRepo[] }) {
  const [query, search] = useState(""),
    [language, filter] = useState(""),
    [sort, order] = useState("Name"),
    [list, toggle] = useState(false);
  const visible = repos
    .filter(
      (r) =>
        (!language || r.language === language) &&
        [r.name, r.description, ...r.topics]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Recent"
        ? b.updated_at.localeCompare(a.updated_at)
        : sort === "Stars"
          ? b.stargazers_count - a.stargazers_count
          : a.name.localeCompare(b.name),
    );
  return (
    <section aria-label="Public repository index">
      <div className="archive-tools">
        <input
          type="search"
          aria-label="Search repositories"
          placeholder="Search repositories…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <select
          aria-label="Filter by language"
          value={language}
          onChange={(e) => filter(e.target.value)}
        >
          <option value="">All languages</option>
          {Array.from(new Set(repos.map((r) => r.language)))
            .sort()
            .map((l) => l && <option key={l}>{l}</option>)}
        </select>
        <select
          aria-label="Sort repositories"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          {["Name", "Recent", "Stars"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button aria-pressed={list} onClick={() => toggle(!list)}>
          List view
        </button>
      </div>
      <p role="status" className="my-5 text-sm text-emerald-200">
        {visible.length} repositories
      </p>
      <div className={list ? "repo-list" : "repo-grid"}>
        {visible.map((r) => (
          <motion.a
            layout="position"
            href={r.html_url}
            key={r.id}
            className="repo-item"
          >
            <small>
              {r.language || "Repository"} · {r.stargazers_count} stars
            </small>
            <h3>{r.name}</h3>
            <p>{r.description}</p>
          </motion.a>
        ))}
      </div>
      {!visible.length && (
        <button
          onClick={() => {
            search("");
            filter("");
          }}
        >
          Clear filters
        </button>
      )}
    </section>
  );
}
