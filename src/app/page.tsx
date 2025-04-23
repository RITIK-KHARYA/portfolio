  import Link from "next/link";
import { MapPin, Building } from "lucide-react";
import { ScrambleText } from "@/components/scramble-text";
import Image from "next/image";
import { url } from "inspector";
import Cards from "@/components/cards";
import Calendar from "@/components/Contribution";
import { Activity } from "react-activity-calendar";
export type githubData = {
  total:number;
  data : Activity[]
}
async function fetchData() {
  const d = await fetch("http://localhost:3000/api/github");

  const data: githubData = await d.json();
  return data;
}
export default async function Home() {
   const data = await fetchData();
   console.log(data);
  return (
    <div className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto">
      <nav className="flex space-x-4 mb-12 text-gray-400">
        <Link href="/" className="hover:text-white transition-colors">
          [h] home
        </Link>
        <Link href="/blog" className="hover:text-white transition-colors">
          [b] blog
        </Link>
        <Link href="/projects" className="hover:text-white transition-colors">
          [p] projects
        </Link>
      </nav>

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
              <Building size={16} />
              <span>co-founder and cto @leapflow</span>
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
          i'm a 19 y/o cs undergrad student. i love building things and solving
          problems. i enjoy building cool websites, theoretical computer science
          and i live on the terminal. if i'm not coding, i'm probably doing
          monkeytype, watching movies or stalking some designers 🤠.
        </p>

        <section className="mb-12">
          {/* <h2 className="text-xl font-bold mb-4">
            <span className="text-red-500">*</span> work
          </h2>

          <div className="mb-8">
            <h3 className="text-lg font-semibold">ENS labs</h3>
            <p className="text-gray-400 text-sm mb-1">
              software engineer (feb 2025 - present)
            </p>
            <p className="text-gray-300">
              building a decentralized identity protocol as part of ENS labs
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold">leapflow</h3>
            <p className="text-gray-400 text-sm mb-1">
              co-founder and cto (may 2024 - present)
            </p>
            <p className="text-gray-300">
              leading engineering to build ai agents for automating repetitive
              tasks in existing software
            </p>
          </div> */}
          <Calendar  data={data} />


          <div className="mb-8">
            <h3 className="text-lg font-semibold">dimension</h3>
            <p className="text-gray-400 text-sm mb-1">
              full-stack engineer (nov 2023 - jan 2024)
            </p>
            <p className="text-gray-300">
              contributed to a large-scale t3 stack app. worked on real-time
              presence and chat features
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">
            <span className="text-red-500">*</span> projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Cards
              GithubLinK="https://github.com/ritik-kharya/diarycover"
              ProjectLink="https://diarycover.vercel.app"
              ProjectName="Diarycover"
              ProjectDescription="A microblogging website which allows you to share your thoughts and connect with people around world"
            />
            <Cards
              GithubLinK="https://github.com/ritik-kharya/getty2.0"
              ProjectLink="https://getty.vercel.app"
              ProjectName="Getty"
              ProjectDescription="A "
            />
            <Cards
              GithubLinK="https://github.com/ritik-kharya/plura"
              ProjectLink="https://Plura.pro"
              ProjectName="Plura"
              ProjectDescription="building ai agents for automating repetitive tasks in existing software"
            />
            <Cards
              GithubLinK="https://github.com/plura-ai/docs"
              ProjectLink="https://docs.plura.pro"
              ProjectName="Plura-docs"
              ProjectDescription="building ai agents for automating repetitive tasks in existing software"
            />
          </div>
        </section>
      </main>
    </div>
  );
}
