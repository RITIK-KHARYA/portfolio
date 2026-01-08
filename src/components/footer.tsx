import Peerlist from "./logos/peerlist";
import Gmail from "./logos/mail";
import XformerlyTwitter from "./logos/x";
import GitHub from "./logos/github";
import { TextAnimate } from "./magicui/text-animate";
import { Instagram } from "lucide-react";
import { SocialTooltip } from "@/components/ui/SocialTooltip";
import { SOCIAL_DATA } from "@/shared/constants/social-data";

export default function Footer() {
  return (
    <footer className="w-full bg-transparent py-8 sm:mx-auto   md:px-8 relative  text-sm text-gray-400 mx-auto">
      <div className="space-y-2 gap-y-2 mb-2 text-sm flex items-center justify-center md:block">
        <TextAnimate>connect with me?</TextAnimate>
      </div>
      <div className="container mx-auto flex flex-row items-center md:flex-row justify-center md:block">
        <div className="flex flex-row sm:flex gap-4 z-10 mb-4 sm:mb-0 justify-center sm:justify-start">
          <SocialTooltip
            label={SOCIAL_DATA.GITHUB.platform}
            username={SOCIAL_DATA.GITHUB.username}
            description={SOCIAL_DATA.GITHUB.description}
            theme={SOCIAL_DATA.GITHUB.theme}
            side="top"
          >
            <a
              href={SOCIAL_DATA.GITHUB.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <GitHub className="w-5 h-5" />
            </a>
          </SocialTooltip>
          <SocialTooltip
            label={SOCIAL_DATA.TWITTER.platform}
            username={SOCIAL_DATA.TWITTER.username}
            description={SOCIAL_DATA.TWITTER.description}
            theme={SOCIAL_DATA.TWITTER.theme}
            side="top"
          >
            <a
              href={SOCIAL_DATA.TWITTER.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              <XformerlyTwitter className="w-5 h-5" />
            </a>
          </SocialTooltip>
          <SocialTooltip
            label={SOCIAL_DATA.EMAIL.platform}
            username={SOCIAL_DATA.EMAIL.username}
            description={SOCIAL_DATA.EMAIL.description}
            theme={SOCIAL_DATA.EMAIL.theme}
            side="top"
          >
            <a
              href={SOCIAL_DATA.EMAIL.url}
              className="hover:text-white transition-colors"
            >
              <Gmail className="w-5 h-5" />
            </a>
          </SocialTooltip>
          <SocialTooltip
            label={SOCIAL_DATA.PEERLIST.platform}
            username={SOCIAL_DATA.PEERLIST.username}
            description={SOCIAL_DATA.PEERLIST.description}
            theme={SOCIAL_DATA.PEERLIST.theme}
            side="top"
          >
            <a
              href={SOCIAL_DATA.PEERLIST.url}
              className="hover:text-white transition-colors"
            >
              <Peerlist className="w-5 h-5" />
            </a>
          </SocialTooltip>
          <SocialTooltip
            label={SOCIAL_DATA.INSTAGRAM.platform}
            username={SOCIAL_DATA.INSTAGRAM.username}
            description={SOCIAL_DATA.INSTAGRAM.description}
            theme={SOCIAL_DATA.INSTAGRAM.theme}
            side="top"
          >
            <a
              href={SOCIAL_DATA.INSTAGRAM.url}
              className="hover:text-white text-pink-500 transition-colors"
            >
              <Instagram className="w-6 h-6 -mx-1" />
            </a>
          </SocialTooltip>
        </div>
      </div>
    </footer>
  );
}
