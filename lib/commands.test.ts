import { describe, it, expect } from "vitest";
import { parseInput, filterCommands, findCommand, Command } from "./commands";

const noop = () => {};
const cmd = (name: string): Command => ({ name, description: name, run: noop });
const cmds = [cmd("whoami"), cmd("help"), cmd("hire-me"), cmd("sudo")];

describe("parseInput", () => {
  it("classifies empty, command, and text", () => {
    expect(parseInput("   ")).toEqual({ kind: "empty" });
    expect(parseInput("/help")).toEqual({ kind: "command", name: "help" });
    expect(parseInput("/HELP extra args")).toEqual({ kind: "command", name: "help" });
    expect(parseInput("hello there")).toEqual({ kind: "text", text: "hello there" });
  });
});

describe("filterCommands", () => {
  it("returns all commands sorted for bare slash", () => {
    expect(filterCommands(cmds, "/").map(c => c.name)).toEqual(["help", "hire-me", "sudo", "whoami"]);
  });
  it("prefix-filters case-insensitively", () => {
    expect(filterCommands(cmds, "/H").map(c => c.name)).toEqual(["help", "hire-me"]);
  });
  it("returns empty for no match", () => {
    expect(filterCommands(cmds, "/zzz")).toEqual([]);
  });
});

describe("findCommand", () => {
  it("finds by exact name, case-insensitive", () => {
    expect(findCommand(cmds, "SUDO")?.name).toBe("sudo");
    expect(findCommand(cmds, "nope")).toBeUndefined();
  });
});
