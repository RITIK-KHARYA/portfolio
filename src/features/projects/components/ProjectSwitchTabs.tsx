"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Cards from "@/components/cards";
import { GitHubStarsResponse } from "@/shared/types";
import { FEATURED_PROJECTS } from "../constants/projects.data";
import { getRepoSlug } from "@/features/github";
import type { ProjectGroup } from "../constants/projects.data";

const GROUPS: ProjectGroup[] = ["My Work", "Client Work", "Open Source"];

const triggerClassName = `
  text-xs
  text-neutral-600 dark:text-neutral-400
  data-[state=active]:text-black
  dark:data-[state=active]:text-white
  hover:text-neutral-900
  dark:hover:text-white
  transition-colors
`;

export function ProjectSwitchTabs({ stars }: { stars?: GitHubStarsResponse }) {
  return (
    <Tabs defaultValue="My Work" className="w-full">
      {/* Header + Triggers */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold flex gap-x-2 text-black dark:text-white">
          <span className="text-gray-400 dark:text-gray-500">*</span>
          Projects
        </h2>

        <TabsList className="flex items-center justify-center w-[280px] bg-neutral-100 dark:bg-neutral-900 border border-gray-200 dark:border-0 rounded-none">
          {GROUPS.map((group) => (
            <TabsTrigger key={group} value={group} className={triggerClassName}>
              {group}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {GROUPS.map((group) => (
        <TabsContent
          key={group}
          value={group}
          className="text-black dark:text-neutral-300"
        >
          <Card className="border-0 bg-neutral-200 dark:bg-neutral-950">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FEATURED_PROJECTS[group].map((project) => {
                  const repo = getRepoSlug(project.githubLink);

                  return (
                    <Cards
                      key={project.name}
                      {...project}
                      stars={repo ? stars?.[repo] : undefined}
                    />
                  );
                })}
              </div>

              <div className="flex justify-end border-t border-gray-300 dark:border-neutral-900">
                <Link
                  href="/projects"
                  prefetch
                  className="
                    flex items-center gap-x-2
                    px-4 py-3
                    text-xs uppercase tracking-wide
                    text-gray-500 hover:text-black
                    dark:text-neutral-400 dark:hover:text-white
                    transition-colors
                  "
                >
                  View all
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  );
}