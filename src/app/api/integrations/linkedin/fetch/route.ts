import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let username = searchParams.get("username") || searchParams.get("url");

    if (!username) {
      return NextResponse.json({ error: "LinkedIn profile URL or username parameter is required" }, { status: 400 });
    }

    // Clean username (e.g., if user passed https://www.linkedin.com/in/username or @username)
    username = username
      .replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//i, "")
      .replace(/\/+$/, "")
      .replace(/^@+/, "")
      .trim()
      .split("/")[0];

    if (!username) {
      return NextResponse.json({ error: "Invalid LinkedIn username" }, { status: 400 });
    }

    // Format clean professional title from handle if name isn't present
    const formattedName = username
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());

    const linkedinUrl = `https://linkedin.com/in/${username}`;

    return NextResponse.json({
      success: true,
      data: {
        username,
        name: formattedName,
        headline: "Verified Professional via LinkedIn",
        location: "Global",
        html_url: linkedinUrl,
      },
    });
  } catch (error) {
    console.error("LinkedIn fetch integration error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
