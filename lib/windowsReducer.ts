import type { WindowSpec } from "./story";

export type OpenWindow = { id: number; spec: WindowSpec; x: number; y: number; z: number };
export type WindowsState = { windows: OpenWindow[]; nextId: number; nextZ: number };

export const initialWindowsState: WindowsState = { windows: [], nextId: 1, nextZ: 10 };

export type WindowsAction =
  | { type: "SPAWN"; spec: WindowSpec; x: number; y: number }
  | { type: "CLOSE"; id: number }
  | { type: "FOCUS"; id: number }
  | { type: "MOVE"; id: number; x: number; y: number };

export function windowsReducer(state: WindowsState, action: WindowsAction): WindowsState {
  switch (action.type) {
    case "SPAWN":
      return {
        windows: [
          ...state.windows,
          { id: state.nextId, spec: action.spec, x: action.x, y: action.y, z: state.nextZ },
        ],
        nextId: state.nextId + 1,
        nextZ: state.nextZ + 1,
      };
    case "CLOSE":
      return { ...state, windows: state.windows.filter((w) => w.id !== action.id) };
    case "FOCUS":
      return {
        ...state,
        nextZ: state.nextZ + 1,
        windows: state.windows.map((w) => (w.id === action.id ? { ...w, z: state.nextZ } : w)),
      };
    case "MOVE":
      return {
        ...state,
        windows: state.windows.map((w) =>
          w.id === action.id ? { ...w, x: action.x, y: action.y } : w
        ),
      };
  }
}
