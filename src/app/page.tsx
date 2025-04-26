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
    <div className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto">
      <Header />
      <main>
        <div className="relative">
          <h1 className="text-4xl font-bold mb-4 animate-fade-in text-white">
            <span className="inline-block">
              <ScrambleText text="Ritik Kharya" />
            </span>
          </h1>
          <div className="">
            <div className="items-center space-x-1 text-gray-400 mb-1 flex mt-2 ">
              <MapPin size={16} />
              <span>delhi, india</span>
            </div>
            <div className=" items-center space-x-1 text-gray-400 mb-8 inline-flex ">
              <Timer size={16} />
              <span>
                <TimeCard />
              </span>
            </div>{" "}
          </div>
          <Image
            src={"/picofme.png"}
            width={100}
            height={100}
            alt="ritik"
            className="rounded-2xl absolute top-0 right-0  border-neutral-800 border-[1px] object-cover"
          />
        </div>

        <p className="text-gray-300 mb-12 leading-relaxed">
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
          <h2 className="text-xl font-bold mb-4 flex items-center justify-between">
            <ProjectSwitchTabs />
          </h2>
        </section>
        <section className="mb-10">
          <h2 className="text-2xl font-bold">
            <span className="text-red-500 mx-2">*</span>
            Blogs
          </h2>
          <p className="text-xs text-neutral-300 mb-4 p-4 ">I blogs about things that interest me more like learning new things, experencies, travelling, thoughts on designs and optimisations, and more.</p>
          <div className="px-4">
            <BlogSection />
          </div>
        </section>
      </main>
    </div>
  );
}
