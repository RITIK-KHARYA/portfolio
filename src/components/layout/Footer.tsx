import Peerlist from "@/components/logos/peerlist";
import Gmail from "@/components/logos/mail";
import XformerlyTwitter from "@/components/logos/x";
import GitHub from "@/components/logos/github";
import { HyperText } from "@/components/magicui/hyper-text";
import { TextAnimate } from "@/components/magicui/text-animate";
import { Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "@/shared/constants/social-links";

export function Footer() {
  return (
    <footer className="w-1/2 bg-transparent py-8 sm:mx-auto md:px-8 relative text-sm text-gray-400 mx-auto">
      <div className="space-y-2 gap-y-2 mb-2 text-sm flex items-center justify-center md:block">
        <TextAnimate>connect with me?</TextAnimate>
      </div>
      <div className="container mx-auto flex flex-row items-center md:flex-row justify-center md:block">
        <div className="flex flex-row sm:flex gap-4 z-10 mb-4 sm:mb-0 justify-center sm:justify-start">
          <a
            href={SOCIAL_LINKS.GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <GitHub className="w-5 h-5" />
          </a>
          <a
            href={SOCIAL_LINKS.TWITTER}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            <XformerlyTwitter className="w-5 h-5" />
          </a>
          <a
            href={SOCIAL_LINKS.EMAIL}
            className="hover:text-white transition-colors"
          >
            <Gmail className="w-5 h-5" />
          </a>
          <a
            href={SOCIAL_LINKS.PEERLIST}
            className="hover:text-white transition-colors"
          >
            <Peerlist className="w-5 h-5" />
          </a>
          <a
            href={SOCIAL_LINKS.INSTAGRAM}
            className="hover:text-white text-pink-500 transition-colors"
          >
            <Instagram className="w-6 h-6 -mx-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}

