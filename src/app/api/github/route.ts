import { NextRequest } from "next/server";

const ONE_DAY = 60 * 60 * 24;

export async function GET(req: NextRequest) {
  const username = "ritik-kharya";
  if (!username) return new Response("Missing username", { status: 400 });

  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=2024`,
    {
      next: { revalidate: ONE_DAY },
    }
  );

  if (!res.ok) return new Response("Failed to fetch activity", { status: 500 });

  const data2 = await res.json();
  console.log(data2);

  const data = data2.contributions.map((activity: any) => ({
    date: activity.date,
    count: activity.count,
    level: activity.level,

  }));

  return Response.json({total: data2.total["2024"], data});
}
