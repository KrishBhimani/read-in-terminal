export const wittyPool: string[] = [
  "I'm a portfolio, not a chatbot. Try /help.",
  "Interesting. Anyway — have you seen chapter IV?",
  "That's not a command. But I admire the confidence.",
  "404: small talk not found. Try /help.",
  "I'd answer, but my context window is full of achievements.",
];

export const articleRefusal =
  "Article mode? On this site, real ones read in the terminal. You're staying.";

export const closeMainRefusal =
  "Nice try. Closing this terminal would close the portfolio, and we both know you're curious.";

export function unknownCommand(name: string): string {
  return `Unknown command: /${name}. Try /help.`;
}
