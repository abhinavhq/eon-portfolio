import { GitHubProfile, GitHubRepo } from "@/types";
import snapshot from "@/config/public-repositories.json";

const GITHUB_USERNAME = "abhinavhq";

export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "EON-Portfolio",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching GitHub profile:", error);
    return null;
  }
}

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const repos: GitHubRepo[] = [];
    for (let page = 1; ; page++) {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=full_name&per_page=100&page=${page}`,
        { headers: { Accept: "application/vnd.github+json", "User-Agent": "EON-Portfolio" },
          next: { revalidate: 1800 } }
      );
      if (!res.ok) return snapshot;
      const batch: GitHubRepo[] = await res.json();
      repos.push(...batch);
      if (batch.length < 100) return repos;
    }
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return snapshot;
  }
}

export async function getContributions(): Promise<{date:string;contributionCount:number}[]> {
  if (!process.env.GITHUB_TOKEN) return [];
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, "Content-Type":"application/json"},
      body: JSON.stringify({query:'{ user(login:"abhinavhq") { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } } }'}),
      next:{revalidate:1800},
    });
    if (!res.ok) return [];
    const payload = await res.json();
    return payload.data?.user?.contributionsCollection?.contributionCalendar?.weeks?.flatMap((week:{contributionDays:{date:string;contributionCount:number}[]})=>week.contributionDays) ?? [];
  } catch { return []; }
}
