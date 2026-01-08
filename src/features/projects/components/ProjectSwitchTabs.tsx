"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Cards from "@/components/cards";

export function ProjectSwitchTabs() {
  return (
    <Tabs defaultValue="My Work" className="w-full  border-0 border-black">
      {/* Header + Triggers in one row */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="sm:text-2xl text-xl font-semibold flex gap-x-2 ">
          <span className="text-neutral-300  text-sm md:text-2xl">*</span>
          Projects
        </h2>
        <TabsList className="flex items-center justify-center grid-cols-2 w-[200px] text-center border-0">
          <TabsTrigger value="My Work" className="text-xs">
            My Work
          </TabsTrigger>
          <TabsTrigger value="Client Work" className="text-xs">
            Client Work
          </TabsTrigger>
        </TabsList>
      </div>

      {/* Tab Contents Below */}
      <TabsContent value="My Work">
        <Card className="border-0">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Cards
                GithubLinK="https://github.com/RITIK-KHARYA/diary"
                ProjectLink="https://diarycover.vercel.app"
                ProjectName="Diarycover"
                ProjectDescription="A microblogging website which allows you to share your thoughts and connect with people around world"
              />
              <Cards
                GithubLinK="https://github.com/RITIK-KHARYA/getty-2.O-"
                ProjectLink="https://getty.vercel.app"
                ProjectName="Getty"
                status="...Building"
                ProjectDescription="Chatting website allows users to make friends and connect with people around the world"
              />
              <Cards
                GithubLinK="https://github.com/ritik-kharya/plura"
                ProjectLink="https://Plura.pro"
                ProjectName="Plura"
                ProjectDescription="Plura creates AI agents to automate tasks and interact consistently across platforms."
              />
              <Cards
                GithubLinK="https://github.com/plura-ai/docs"
                ProjectLink="https://docs.plura.pro"
                ProjectName="Plura-docs"
                ProjectDescription="Website related the documentations app for Plura & SDKs."
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="Client Work">
        <Card className="border-0">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Cards
                GithubLinK="https://github.com/ritik-kharya/youthspire"
                ProjectLink="https://youthspire.in"
                ProjectName="Youthspire"
                ProjectDescription="A community platform tailored for young individuals passionate about Web3 and Blockchain technologies."
              />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
