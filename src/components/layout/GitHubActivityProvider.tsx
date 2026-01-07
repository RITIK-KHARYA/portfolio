"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface GitHubActivityContextType {
  showCalendar: boolean;
  setShowCalendar: (show: boolean) => void;
}

const GitHubActivityContext = createContext<GitHubActivityContextType | undefined>(undefined);

export function GitHubActivityProvider({ children }: { children: ReactNode }) {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <GitHubActivityContext.Provider value={{ showCalendar, setShowCalendar }}>
      {children}
    </GitHubActivityContext.Provider>
  );
}

export function useGitHubActivity() {
  const context = useContext(GitHubActivityContext);
  if (context === undefined) {
    throw new Error("useGitHubActivity must be used within GitHubActivityProvider");
  }
  return context;
}

