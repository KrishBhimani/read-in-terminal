export type CommandContext = {
  print: (lines: string[]) => void;
  goToChapter: (index: number) => void;
  setTheme: (t: "dark" | "light" | "toggle") => void;
  setMotion: (v: boolean | "toggle") => void;
  reset: () => void;
};

export type Command = {
  name: string;
  description: string;
  run: (ctx: CommandContext) => void;
};

export type ParsedInput =
  | { kind: "empty" }
  | { kind: "command"; name: string }
  | { kind: "text"; text: string };

export function parseInput(raw: string): ParsedInput {
  const input = raw.trim();
  if (!input) return { kind: "empty" };
  if (input.startsWith("/"))
    return { kind: "command", name: input.slice(1).split(/\s+/)[0].toLowerCase() };
  return { kind: "text", text: input };
}

export function filterCommands(commands: Command[], raw: string): Command[] {
  const q = raw.trim().replace(/^\//, "").toLowerCase();
  return commands
    .filter((c) => c.name.toLowerCase().startsWith(q))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function findCommand(commands: Command[], name: string): Command | undefined {
  return commands.find((c) => c.name.toLowerCase() === name.toLowerCase());
}
