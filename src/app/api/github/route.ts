import { NextRequest } from "next/server";

const ONE_DAY = 60 * 60 * 24;

export async function GET(req: NextRequest) {
  const username = "ritik-kharya";
  if (!username) return new Response("Missing username", { status: 400 });

  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=2025`,
    {
      next: { revalidate: ONE_DAY },
    }
  );

  if (!res.ok) return new Response("Failed to fetch activity", { status: 500 });

  const data2 = await res.json();

  const data = data2.contributions.map((activity: any) => ({
    date: activity.date,
    count: activity.count,
    level: activity.level,
  }));
  let total = data2?.total || 0
  if(!data.total){
     total = data.reduce((acc: number, activity: { count: number }) => acc + activity.count, 0);
  }

  
  
  if (!data) return new Response("Failed to fetch activity", { status: 500 });

  return Response.json({ total, data });
}
