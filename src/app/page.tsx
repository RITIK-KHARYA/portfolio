"use client";

import Link from "next/link";
import { MapPin, Building } from "lucide-react";
import { ScrambleText } from "@/components/scramble-text";
import Image from "next/image";
import { url } from "inspector";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto"
    >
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
          problems. i enjoy language design, theoretical computer science and i
          live on the terminal. if i'm not coding, i'm probably doing cardistry,
          watching movies or obsessing over mechanical keyboards.
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">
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
          </div>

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

          <div className="mb-8">
            <h3 className="text-lg font-semibold">create-t3-app</h3>
            <p className="text-gray-400 text-sm mb-1">creator and maintainer</p>
            <p className="text-gray-300">
              open-source project for initializing full-stack next.js apps. 24k+
              stars, 200+ contributors
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold">mini-git</h3>
            <p className="text-gray-400 text-sm mb-1">creator</p>
            <p className="text-gray-300">
              a minimal git implementation in rust to learn about git internals
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
