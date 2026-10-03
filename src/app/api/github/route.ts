import { NextRequest } from "next/server";
import {
  fetchContributions,
  isValidUsername,
  isValidYear,
} from "@/features/github/services/github-contributions";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username") || "ritik-kharya";
  const year = searchParams.get("year") || new Date().getFullYear().toString();

  if (!isValidUsername(username)) {
    return Response.json({ error: "Invalid username" }, { status: 400 });
  }

  if (!isValidYear(year)) {
    return Response.json({ error: "Invalid year" }, { status: 400 });
  }

  return Response.json(await fetchContributions(username, year));
}
