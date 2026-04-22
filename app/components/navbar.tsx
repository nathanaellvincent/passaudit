import { Terminal, ExternalLink } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-bg/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/40 bg-accent/10 text-accent">
            <Terminal size={15} strokeWidth={2.2} />
          </div>
          <span className="font-mono text-sm font-semibold tracking-tight text-ink">
            passaudit<span className="text-accent">::</span>lab
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://vincentnathanael.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent"
          >
            Vincent Nathanael
            <ExternalLink size={11} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
