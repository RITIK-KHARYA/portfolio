import Peerlist from "@/components/logos/peerlist";
import Gmail from "@/components/logos/mail";
import XformerlyTwitter from "@/components/logos/x";
import GitHub from "@/components/logos/github";
import { TextAnimate } from "@/components/magicui/text-animate";
import { Instagram } from "lucide-react";
import { SOCIAL_DATA } from "@/shared/constants/social-data";
import { VerticalDivider } from "./VerticalDivider";
import { SocialTooltip } from "@/components/ui/SocialTooltip";

export function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-black py-12 px-6 sm:px-12 border-t border-dashed border-gray-200 dark:border-gray-800">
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
                <SocialTooltip
                  label={SOCIAL_DATA.GITHUB.platform}
                  username={SOCIAL_DATA.GITHUB.username}
                  description={SOCIAL_DATA.GITHUB.description}
                  side="top"
                >
                  <a
                    href={SOCIAL_DATA.GITHUB.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                  >
                    <GitHub className="w-5 h-5" />
                  </a>
                </SocialTooltip>
                <SocialTooltip
                  label={SOCIAL_DATA.TWITTER.platform}
                  username={SOCIAL_DATA.TWITTER.username}
                  description={SOCIAL_DATA.TWITTER.description}
                  side="top"
                >
                  <a
                    href={SOCIAL_DATA.TWITTER.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                  >
                    <XformerlyTwitter className="w-5 h-5" />
                  </a>
                </SocialTooltip>
                <SocialTooltip
                  label={SOCIAL_DATA.EMAIL.platform}
                  username={SOCIAL_DATA.EMAIL.username}
                  description={SOCIAL_DATA.EMAIL.description}
                  side="top"
                >
                  <a
                    href={SOCIAL_DATA.EMAIL.url}
                    className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                  >
                    <Gmail className="w-5 h-5" />
                  </a>
                </SocialTooltip>
                <SocialTooltip
                  label={SOCIAL_DATA.PEERLIST.platform}
                  username={SOCIAL_DATA.PEERLIST.username}
                  description={SOCIAL_DATA.PEERLIST.description}
                  side="top"
                >
                  <a
                    href={SOCIAL_DATA.PEERLIST.url}
                    className="hover:text-black dark:hover:text-white transition-colors text-gray-600 dark:text-gray-400"
                  >
                    <Peerlist className="w-5 h-5" />
                  </a>
                </SocialTooltip>
                <SocialTooltip
                  label={SOCIAL_DATA.INSTAGRAM.platform}
                  username={SOCIAL_DATA.INSTAGRAM.username}
                  description={SOCIAL_DATA.INSTAGRAM.description}
                  side="top"
                >
                  <a
                    href={SOCIAL_DATA.INSTAGRAM.url}
                    className="hover:text-pink-600 dark:hover:text-pink-400 text-pink-500 dark:text-pink-600 transition-colors"
                  >
                    <Instagram className="w-6 h-6 -mx-1" />
                  </a>
                </SocialTooltip>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
