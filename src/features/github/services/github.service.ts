import { ApiClient } from "@/shared/services/api.client";
import { GitHubContributionsResponse } from "@/shared/types";
import { API_ENDPOINTS } from "@/shared/constants/api";
import { fetchContributions } from "./github-contributions";

export class GitHubService {
  private client: ApiClient;

  constructor() {
    // Same-origin in the browser; the route is not reachable relatively on the
    // server, which is why server callers use `fetchContributions` below.
    this.client = new ApiClient("");
  }

  async getContributions(
    username: string = "ritik-kharya",
    year: string = new Date().getFullYear().toString()
  ): Promise<GitHubContributionsResponse> {
    if (typeof window === "undefined") {
      return fetchContributions(username, year);
    }

    const params = new URLSearchParams();
    params.set("username", username);
    params.set("year", year);

    return this.client.get<GitHubContributionsResponse>(
      `${API_ENDPOINTS.GITHUB}?${params.toString()}`
    );
  }
}
