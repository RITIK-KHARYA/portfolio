import { ApiClient } from "@/shared/services/api.client";
import { GitHubContributionsResponse } from "@/shared/types";
import {
  API_ENDPOINTS,
  API_BASE_URL,
} from "@/shared/constants/api";

export class GitHubService {
  private client: ApiClient;

  constructor() {
    this.client = new ApiClient(API_BASE_URL);
  }

  async getContributions(
    username: string = "ritik-kharya",
    year: string = new Date().getFullYear().toString()
  ): Promise<GitHubContributionsResponse> {
    const params = new URLSearchParams();
    params.set("username", username);
    params.set("year", year);

    return this.client.get<GitHubContributionsResponse>(
      `${API_ENDPOINTS.GITHUB}?${params.toString()}`
    );
  }
}
