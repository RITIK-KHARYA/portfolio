import Peerlist from "@/components/logos/peerlist";
import Gmail from "@/components/logos/mail";
import XformerlyTwitter from "@/components/logos/x";
import GitHub from "@/components/logos/github";
import { TextAnimate } from "@/components/magicui/text-animate";
import { Instagram } from "lucide-react";
import { SOCIAL_LINKS } from "@/shared/constants/social-links";
import { VerticalDivider } from "./VerticalDivider";

export function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-black py-12 px-6 sm:px-12 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-12">
          {/* Left Section - Empty */}
          <div className="lg:pr-12"></div>

          {/* Vertical Divider */}
          <div className="hidden lg:block">
            <VerticalDivider />
          </div>

          {/* Right Section */}
          <div className="lg:pl-12">
            <div className="space-y-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <TextAnimate>connect with me?</TextAnimate>
              </div>
              <div className="flex gap-4">
                <a
                  href={SOCIAL_LINKS.GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                >
                  <GitHub className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.TWITTER}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                >
                  <XformerlyTwitter className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.EMAIL}
                  className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                >
                  <Gmail className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.PEERLIST}
                  className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                >
                  <Peerlist className="w-5 h-5" />
                </a>
                <a
                  href={SOCIAL_LINKS.INSTAGRAM}
                  className="hover:text-pink-600 dark:hover:text-pink-400 text-pink-500 dark:text-pink-600 transition-colors"
                >
                  <Instagram className="w-6 h-6 -mx-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
