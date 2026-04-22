import { Navbar } from "./components/navbar";
import { Footer } from "./components/footer";
import { Auditor } from "./components/auditor";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-12 pb-12 sm:px-6 sm:pt-20">
        <div className="mb-10 text-center">
          {/* Terminal-style kicker — looks like a man-page header. */}
          <p className="prompt font-mono text-[11px] tracking-[0.25em] text-ink-muted uppercase">
            passaudit --strength --breach
          </p>
          <div className="mx-auto mt-3 h-px w-14 bg-accent/40" />

          <h1 className="mt-5 font-mono text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Audit a password{" "}
            <span className="gradient-text">without sending it anywhere.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Live strength scoring, entropy, and crack-time estimates — plus a
            privacy-preserving breach check against Have I Been Pwned using
            k-anonymity. Your password never leaves this browser tab.
          </p>
        </div>

        <Auditor />

        <section className="mt-12 w-full max-w-3xl">
          <div className="glass rounded-lg p-5 sm:p-6">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              How the breach check stays private
            </p>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                <span className="font-mono text-accent">01</span> Your password
                is SHA-1 hashed locally in the browser — the raw value never
                leaves this tab.
              </li>
              <li>
                <span className="font-mono text-accent">02</span> The 40-char
                hex hash is split into a{" "}
                <span className="font-mono text-ink">5-char prefix</span> and a{" "}
                <span className="font-mono text-ink">35-char suffix</span>.
              </li>
              <li>
                <span className="font-mono text-accent">03</span> Only the
                prefix is sent to HIBP. It returns every known-breached hash
                sharing that prefix — roughly 500–1000 entries.
              </li>
              <li>
                <span className="font-mono text-accent">04</span> The full
                suffix is matched locally to find (or not find) your exact hash
                in that list.
              </li>
            </ol>
            <p className="mt-4 text-xs leading-relaxed text-ink-dim">
              HIBP learns only that somebody asked about one of ~1 million
              possible 5-char prefixes — not your password, not its hash.
              That&apos;s{" "}
              <a
                href="https://en.wikipedia.org/wiki/K-anonymity"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                k-anonymity
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
