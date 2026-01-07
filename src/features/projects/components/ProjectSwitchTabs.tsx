"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectCard } from "./ProjectCard";
import { MY_PROJECTS, CLIENT_PROJECTS } from "../constants/projects.data";

export function ProjectSwitchTabs() {
  return (
    <Tabs defaultValue="My Work" className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="sm:text-2xl text-xl font-semibold flex gap-x-2 text-black dark:text-white">
          <span className="text-gray-400 dark:text-gray-500 text-sm md:text-2xl">*</span>
          Projects
        </h2>
        <TabsList className="flex items-center justify-center grid-cols-2 w-[200px] text-center border-gray-300 dark:border-gray-700 border bg-white dark:bg-black">
          <TabsTrigger value="My Work" className="text-xs text-gray-600 dark:text-gray-400 data-[state=active]:text-black dark:data-[state=active]:text-white">
            My Work
          </TabsTrigger>
          <TabsTrigger value="Client Work" className="text-xs text-gray-600 dark:text-gray-400 data-[state=active]:text-black dark:data-[state=active]:text-white">
            Client Work
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="My Work">
        <Card className="bg-transparent border-0 shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MY_PROJECTS.map((project) => (
                <ProjectCard key={project.name} {...project} />
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="Client Work">
        <Card className="bg-transparent border-0 shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CLIENT_PROJECTS.map((project) => (
                <ProjectCard key={project.name} {...project} />
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}

