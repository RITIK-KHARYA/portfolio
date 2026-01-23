import { useEffect, useState } from "react";

export function useTime(timeZone: string = "Asia/Kolkata") {
  // Initialize with a placeholder to prevent hydration mismatch
  // The actual time will be set after mount
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date());

    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Return placeholder during SSR and before mount to prevent hydration mismatch
  if (!mounted || !currentTime) {
    return "--:--:-- --";
  }

  return currentTime.toLocaleTimeString("en-IN", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

