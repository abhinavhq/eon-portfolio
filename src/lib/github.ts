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
      return getFallbackProfile();
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching GitHub profile:", error);
    return getFallbackProfile();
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

function getFallbackProfile(): GitHubProfile {
  return {
    login: GITHUB_USERNAME,
    name: "Abhinav Yadav",
    avatar_url: `https://avatars.githubusercontent.com/u/226014955?v=4`,
    bio: "Building in silence. AI agents, graph reasoning, search architecture & systems.",
    public_repos: snapshot.length,
    followers: 12,
    following: 15,
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    location: "Bengaluru, India",
  };
}
