import { Activity } from "react-activity-calendar";

export interface GitHubData {
  contributions: Activity[];
}

export interface GitHubContributionsResponse {
  data: {
    contributions: Activity[];
  };
  total: number;
}

/** Star counts keyed by `owner/repo`, the identifier GitHub itself uses. */
export type GitHubStarsResponse = Record<string, number>;





