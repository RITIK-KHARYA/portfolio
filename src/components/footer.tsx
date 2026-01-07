import Peerlist from "./logos/peerlist";
import Gmail from "./logos/mail";
import XformerlyTwitter from "./logos/x";
import GitHub from "./logos/github";
import { HyperText } from "@/components/magicui/hyper-text";
import { TextAnimate } from "./magicui/text-animate";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-transparent py-8 sm:mx-auto   md:px-8 relative  text-sm text-gray-400 mx-auto">
      <div className="space-y-2 gap-y-2 mb-2 text-sm flex items-center justify-center md:block">
        <TextAnimate>connect with me?</TextAnimate>
      </div>
      <div className="container mx-auto flex flex-row items-center md:flex-row justify-center md:block">
        <div className="flex flex-row sm:flex gap-4 z-10 mb-4 sm:mb-0 justify-center sm:justify-start">
          <a
            href="https://github.com/ritik-kharya"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <GitHub className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/kharyaritik"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <XformerlyTwitter className="w-5 h-5" />
          </a>
          <a
            href="mailto:ritikkharya05@gmail.com"
            className="hover:text-white transition-colors"
          >
            <Gmail className="w-5 h-5" />
          </a>
          <a
            href="https://peerlist.io/ritikkharya"
            className="hover:text-white transition-colors"
          >
            <Peerlist className="w-5 h-5" />
          </a>
          <a
            href="https://instagram.com/_ritik.kharya_"
            className="hover:text-white text-pink-500 transition-colors"
          >
            <Instagram className="w-6 h-6 -mx-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
