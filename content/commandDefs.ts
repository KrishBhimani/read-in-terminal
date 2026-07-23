import type { Command, CommandContext } from "@/lib/commands";
import { chapters } from "@/content/chapters";

export function makeCommands(ctx: CommandContext): Command[] {
  return [
    {
      name: "help",
      description: "Show available commands",
      run: () => ctx.print(["Available commands:", ...ALL_NAMES.map((n) => `  /${n.name} — ${n.description}`)]),
    },
    {
      name: "whoami",
      description: "Who are you?",
      run: () => ctx.print(["[PLACEHOLDER] A builder of things. See chapter I for the origin story."]),
    },
    {
      name: "skills",
      description: "List the toolbox",
      run: () => ctx.print(["[PLACEHOLDER] TypeScript · React · Next.js · and whatever the job needs."]),
    },
    {
      name: "projects",
      description: "Jump to the projects chapter",
      run: () => ctx.goToChapter(3),
    },
    {
      name: "contact",
      description: "Get in touch",
      run: () => ctx.goToChapter(chapters.length - 1),
    },
    {
      name: "hire-me",
      description: "The pitch",
      run: () => ctx.print(["[PLACEHOLDER] Ships fast, tests things, reads error messages before panicking. References available."]),
    },
    {
      name: "sudo",
      description: "Elevate privileges",
      run: () => ctx.print(["Permission denied. Nice try."]),
    },
    {
      name: "theme",
      description: "Toggle light mode",
      run: () => ctx.setTheme("toggle"),
    },
    {
      name: "motion",
      description: "Toggle typing animations",
      run: () => ctx.setMotion("toggle"),
    },
    {
      name: "reset",
      description: "Reset terminal to defaults",
      run: () => ctx.reset(),
    },
    {
      name: "42",
      description: "The answer",
      run: () => ctx.print(["Yes, but what was the question? (Type /help.)"]),
    },
  ];
}

// Names/descriptions listed statically so /help can print them without recursion.
const ALL_NAMES = makeCommands({
  print: () => {},
  goToChapter: () => {},
  setTheme: () => {},
  setMotion: () => {},
  reset: () => {},
}).map(({ name, description }) => ({ name, description }));
