import Link from "next/link";
import { MapPin, Building, Timer } from "lucide-react";
import { ScrambleText } from "@/components/scramble-text";
import Image from "next/image";
import Cards from "@/components/cards";
import Calendar from "@/components/Contribution";
import { Activity } from "react-activity-calendar";
import AnimateCard from "@/components/animate-card";
import Header from "@/components/Header";
import { ProjectSwitchTabs } from "@/components/projectSwitchTabs";
import TimeCard from "@/components/TimeCard";
import BlogSection from "@/components/blogsection";
import { ScheduleCallButton } from "@/components/calButton";

export type githubData = {
  contributions: Activity[];
};

async function fetchData(): Promise<{ data: githubData; total: number }> {
  const d = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/github`, {
    cache: "no-store",
  });
  const data = await d.json();
  return data;
}

export default async function Home() {
  const data = await fetchData();
  return (
    <div className="min-h-screen bg-transparent text-white p-4 sm:p-8 max-w-3xl mx-auto">
      <Header />
      <main>
        <div className="relative">
          <h1 className="text-2xl sm:text-4xl font-bold mb-4 animate-fade-in text-white">
            <span className="inline-block">
              <ScrambleText text="Ritik Kharya" />
            </span>
          </h1>
          <div className="">
            <div className="items-center space-x-1 text-gray-400 mb-1 flex mt-2 text-sm sm:text-base">
              <MapPin size={16} />
              <span>delhi, india</span>
            </div>
            <div className="items-center space-x-1 text-gray-400 mb-8 inline-flex text-sm sm:text-base">
              <Timer size={16} />
              <span>
                <TimeCard />
              </span>
            </div>
          </div>
          <Image
            src={"/picofme.png"}
            width={100}
            height={100}
            alt="ritik"
            className="rounded-2xl absolute top-0 right-0 border-neutral-800 border-[1px] object-cover sm:block hidden"
          />
        </div>

        <p className="text-gray-300 mb-12 leading-relaxed text-sm sm:text-base">
          I'm a 19 y/o cs undergrad student. i love building things and solving
          problems. i enjoy building cool websites, theoretical computer science
          and i live on the terminal. if i'm not coding, i'm probably doing
          monkeytype, watching movies or stalking over some designers 🤠.
        </p>

        <section className="mb-10">
          <Calendar data={data.data} total={data.total} />
        </section>

        <section className="mb-10">
          <AnimateCard />
        </section>

        <section className="mb-10">
          <h2 className="text-lg sm:text-xl font-bold mb-4 flex items-center justify-between">
            <ProjectSwitchTabs />
          </h2>
        </section>

        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-bold">
            <span className="text-red-500 mx-2">*</span>
            Blogs
          </h2>
          <p className="text-xs sm:text-sm text-neutral-300 mb-4 p-2 sm:p-4">
            I blogs about things that interest me more like learning new things,
            experencies, travelling, thoughts on designs and optimisations, and
            more.
          </p>
          <div className="px-2 sm:px-4">
            <BlogSection />
          </div>
        </section>
        <ScheduleCallButton />
      </main>
    </div>
  );
}
