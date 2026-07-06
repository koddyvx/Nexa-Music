/**
 * Project: Nexa Music
 * Author: KoDdy, Razi
 * Organization: Infinity
 *
 * This project is open-source and free to use, modify, and distribute.
 * If you encounter any issues, errors, or have questions,
 * please contact us through the official support server:
 * https://discord.gg/fbu64BmPFD
 */

export type LogLevel = "info" | "success" | "warn" | "error" | "debug";

const palette: Record<LogLevel, string> = {
  info: "\u001b[38;5;210m",
  success: "\u001b[38;5;203m",
  warn: "\u001b[38;5;216m",
  error: "\u001b[38;5;196m",
  debug: "\u001b[38;5;174m",
};

const reset = "\u001b[0m";
const dim = "\u001b[2m";

function stamp(): string {
  return new Date().toISOString().replace("T", " ").replace("Z", " UTC");
}

export function log(level: LogLevel, scope: string, message: string, extra?: unknown): void {
  const color = palette[level];
  const label = `${color}[${level.toUpperCase()}]${reset}`;
  const scopeLabel = `${dim}${scope}${reset}`;

  if (extra === undefined) {
    console.log(`${label} ${scopeLabel} ${message} ${dim}${stamp()}${reset}`);
    return;
  }

  console.log(`${label} ${scopeLabel} ${message} ${dim}${stamp()}${reset}`, extra);
}

export function printBanner(): void {
  const red = "\u001b[38;5;196m";
  const rose = "\u001b[38;5;203m";
  const soft = "\u001b[38;5;217m";

  console.log(`${red}NN   NEEEE  XX   XA    AA  ${reset}`);
  console.log(`${rose}NN  NE   EE  XX  AAAA  AAAA${reset}`);
  console.log(`${soft}NNNNE   EEEE XX AA  AA AA  ${reset}`);
  console.log(`${rose}NN NNE  EEE  XX AAAAAAAA   ${reset}`);
  console.log(`${red}NN  NNEEEE   XX AA    AA   ${reset}`);
  console.log(`${soft}Nexa Music v3 | console online${reset}`);
}
