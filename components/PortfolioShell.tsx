"use client";

import { useEffect, useState } from "react";
import { Chat } from "./Chat";
import { DesktopExperience } from "./DesktopExperience";

export function PortfolioShell() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  if (isMobile) {
    return (
      <main className="mobile-message-shell" id="main">
        <Chat />
      </main>
    );
  }

  return <DesktopExperience />;
}
