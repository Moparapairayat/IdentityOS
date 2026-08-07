import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let username = searchParams.get("username");

    if (!username) {
      return NextResponse.json({ error: "Username query parameter is required" }, { status: 400 });
    }

    // Clean username (e.g., if user passed https://github.com/username or @username)
    username = username
      .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
      .replace(/^@+/, "")
      .trim()
      .split("/")[0];

    if (!username) {
      return NextResponse.json({ error: "Invalid GitHub username" }, { status: 400 });
    }

    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers: {
        "User-Agent": "IdentityOS-App",
        Accept: "application/vnd.github.v3+json",
      },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      if (res.status === 404) {
        return NextResponse.json({ error: "GitHub user not found" }, { status: 404 });
      }
      return NextResponse.json({ error: "Failed to fetch GitHub profile" }, { status: res.status });
    }

    const githubData = await res.json();

    return NextResponse.json({
      success: true,
      data: {
        username: githubData.login,
        name: githubData.name || githubData.login,
        avatar_url: githubData.avatar_url,
        bio: githubData.bio || "",
        location: githubData.location || "",
        blog: githubData.blog ? (githubData.blog.startsWith("http") ? githubData.blog : `https://${githubData.blog}`) : "",
        company: githubData.company || "",
        public_repos: githubData.public_repos || 0,
        followers: githubData.followers || 0,
        html_url: githubData.html_url,
      },
    });
  } catch (error) {
    console.error("GitHub fetch integration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
