import { NextRequest } from "next/server";
import { EXTERNAL_APIS } from "@/shared/constants/api";

const ONE_DAY = 60 * 60 * 24;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username") || "ritik-kharya";
    const year = searchParams.get("year") || "2025";

    // Validate username to prevent injection
    if (!/^[\w-]+$/.test(username)) {
      return Response.json({ error: "Invalid username" }, { status: 400 });
    }

    // Validate year
    if (!/^\d{4}$/.test(year)) {
      return Response.json({ error: "Invalid year" }, { status: 400 });
    }

    const res = await fetch(
      `${EXTERNAL_APIS.GITHUB_CONTRIBUTIONS}/${username}?y=${year}`,
      {
        next: { revalidate: ONE_DAY },
      }
    );

    if (!res.ok) {
      return Response.json(
        { error: "Failed to fetch activity" },
        { status: res.status }
      );
    }

    const data = await res.json();

    if (!data || !data.total) {
      return Response.json({ total: 0, data: { contributions: [] } });
    }

    return Response.json({
      total: data.total[year] || 0,
      data: { contributions: data.contributions || [] },
    });
  } catch (error) {
    console.error("GitHub API error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
