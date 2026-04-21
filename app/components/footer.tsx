export function Footer() {
  return (
    <footer className="mt-16 border-t border-border/40 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-1 px-4 text-center text-xs text-ink-dim sm:px-6">
        <p>
          Built by{" "}
          <a
            href="https://vincentnathanael.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-soft hover:underline"
          >
            Vincent Nathanael
          </a>{" "}
          — strength scoring by{" "}
          <a
            href="https://github.com/zxcvbn-ts/zxcvbn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-soft hover:underline"
          >
            zxcvbn-ts
          </a>
          , breach data from{" "}
          <a
            href="https://haveibeenpwned.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-soft hover:underline"
          >
            Have I Been Pwned
          </a>
          .
        </p>
        <p className="font-mono text-[10px] text-ink-dim">
          Passwords are processed entirely in your browser. Nothing is logged.
        </p>
      </div>
    </footer>
  );
}
