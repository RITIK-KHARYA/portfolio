import { NextRequest } from "next/server";

const ONE_DAY = 60 * 60 * 24;

export async function GET(req: NextRequest) {
  const username = "ritik-kharya";
  const year = "2025"
  if (!username) return new Response("Missing username", { status: 400 });

  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`,
    {
      next: { revalidate: ONE_DAY },
    }
  );

  if (!res.ok) return new Response("Failed to fetch activity", { status: 500 });

  const data = await res.json();

  if (!data) return Response.json({ total: 0, data: [] });

  return Response.json({total:data.total[year], data });
}
