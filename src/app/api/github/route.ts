import { NextResponse } from "next/server";
import { getGitHubProfile, getGitHubRepos, getContributions } from "@/lib/github";

export async function GET() {
  try {
    const [profile, repos, contributions] = await Promise.all([
      getGitHubProfile(),
      getGitHubRepos(),
      getContributions(),
    ]);

    return NextResponse.json(
      { profile, repos, contributions },
      {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      }
    );
  } catch (error) {
    console.error("GitHub API route error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve GitHub metrics" },
      { status: 500 }
    );
  }
}
