import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/shared/constants/routes";

export function useKeyboardNavigation() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "h") {
        router.push(ROUTES.HOME);
      } else if (e.key === "b") {
        router.push(ROUTES.BLOG);
      } else if (e.key === "p") {
        router.push(ROUTES.PROJECTS);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);
}

