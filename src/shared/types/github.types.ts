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





