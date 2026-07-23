"use client";

import Desktop, { useWindows } from "@/components/Desktop";
import TerminalWindow from "@/components/TerminalWindow";
import { samplePhoto } from "@/content/windows";

function DemoBody() {
  const { spawn } = useWindows();
  return (
    <div style={{ padding: 24 }}>
      <button style={{ color: "var(--handle)" }} onClick={() => spawn(samplePhoto)}>
        spawn test window
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <Desktop>
      <TerminalWindow width={900}>
        <DemoBody />
      </TerminalWindow>
    </Desktop>
  );
}
