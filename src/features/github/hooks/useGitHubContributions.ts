"use client";

import { useState, useEffect } from "react";
import { GitHubService } from "../services/github.service";
import { GitHubData } from "@/shared/types";

export function useGitHubContributions() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const service = new GitHubService();
    service
      .getContributions()
      .then((response) => {
        setData({
          contributions: response.data.contributions,
        });
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}

