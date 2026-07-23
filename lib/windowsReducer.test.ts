import { describe, it, expect } from "vitest";
import { windowsReducer, initialWindowsState, WindowsState } from "./windowsReducer";
import type { WindowSpec } from "./story";

const img: WindowSpec = { kind: "image", title: "photo.png", src: "/x.png", alt: "x" };

describe("windowsReducer", () => {
  it("SPAWN assigns increasing ids and z-order", () => {
    let s = windowsReducer(initialWindowsState, { type: "SPAWN", spec: img, x: 10, y: 10 });
    s = windowsReducer(s, { type: "SPAWN", spec: img, x: 20, y: 20 });
    expect(s.windows.map(w => w.id)).toEqual([1, 2]);
    expect(s.windows[1].z).toBeGreaterThan(s.windows[0].z);
  });

  it("FOCUS raises a window above all others", () => {
    let s: WindowsState = initialWindowsState;
    s = windowsReducer(s, { type: "SPAWN", spec: img, x: 0, y: 0 });
    s = windowsReducer(s, { type: "SPAWN", spec: img, x: 0, y: 0 });
    s = windowsReducer(s, { type: "FOCUS", id: 1 });
    const [w1, w2] = s.windows;
    expect(w1.z).toBeGreaterThan(w2.z);
  });

  it("CLOSE removes the window; MOVE updates position", () => {
    let s = windowsReducer(initialWindowsState, { type: "SPAWN", spec: img, x: 0, y: 0 });
    s = windowsReducer(s, { type: "MOVE", id: 1, x: 99, y: 42 });
    expect(s.windows[0]).toMatchObject({ x: 99, y: 42 });
    s = windowsReducer(s, { type: "CLOSE", id: 1 });
    expect(s.windows).toEqual([]);
  });
});
