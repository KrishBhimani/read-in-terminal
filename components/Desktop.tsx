"use client";

import { createContext, useContext, useReducer } from "react";
import { windowsReducer, initialWindowsState } from "@/lib/windowsReducer";
import type { WindowSpec } from "@/lib/story";
import TerminalWindow from "./TerminalWindow";
import styles from "./Desktop.module.css";

type WindowsApi = { spawn: (spec: WindowSpec) => void };
const WindowsContext = createContext<WindowsApi>({ spawn: () => {} });
export const useWindows = () => useContext(WindowsContext);

/** Renders a child window's content. Stub until Task 11 replaces it. */
function WindowContent({ spec }: { spec: WindowSpec }) {
  return <div className={styles.stubBody}>[{spec.kind}] {spec.title}</div>;
}

export default function Desktop({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(windowsReducer, initialWindowsState);

  function spawn(spec: WindowSpec) {
    const offset = (state.nextId % 5) * 24;
    const x = Math.max(12, window.innerWidth / 2 - 320 + offset);
    const y = 90 + offset;
    dispatch({ type: "SPAWN", spec, x, y });
  }

  return (
    <WindowsContext.Provider value={{ spawn }}>
      <div className={styles.desktop}>
        {children}
        {state.windows.map((w) => (
          <TerminalWindow
            key={w.id}
            floating
            title={w.spec.title}
            position={{ x: w.x, y: w.y }}
            z={w.z}
            width={w.spec.kind === "image" ? 680 : 480}
            onClose={() => dispatch({ type: "CLOSE", id: w.id })}
            onFocus={() => dispatch({ type: "FOCUS", id: w.id })}
            onMove={(x, y) => dispatch({ type: "MOVE", id: w.id, x, y })}
          >
            <WindowContent spec={w.spec} />
          </TerminalWindow>
        ))}
      </div>
    </WindowsContext.Provider>
  );
}
