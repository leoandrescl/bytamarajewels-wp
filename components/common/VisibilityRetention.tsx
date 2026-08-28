"use client";

import { useEffect, useRef } from 'react';

const MESSAGES = [
  "¡No pierdas la oportunidad! ✨",
  "Tu selección de autor te espera 💍"
];

export function VisibilityRetention() {
  const originalTitleRef = useRef("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Save the current dynamic title before changing it
        originalTitleRef.current = document.title;
        let toggle = false;

        // Immediately set the first message so it doesn't wait 3 seconds
        document.title = MESSAGES[0];
        
        intervalRef.current = setInterval(() => {
          toggle = !toggle;
          document.title = MESSAGES[toggle ? 1 : 0];
        }, 3000);
      } else {
        // Restore title and clean up
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        if (originalTitleRef.current) {
          document.title = originalTitleRef.current;
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      // Ensure title is restored if component somehow unmounts while hidden
      if (document.hidden && originalTitleRef.current) {
        document.title = originalTitleRef.current;
      }
    };
  }, []);

  return null;
}
