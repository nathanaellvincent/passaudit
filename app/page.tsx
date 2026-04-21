import { Navbar } from "./components/navbar";
import { Footer } from "./components/footer";
import { Auditor } from "./components/auditor";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-5xl flex-col items-center px-4 pt-10 pb-12 sm:px-6 sm:pt-16">
        <div className="mb-10 text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">
            Cybersecurity · Client-Side Tool
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Audit a password{" "}
            <span className="gradient-text">without sending it anywhere.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Live strength scoring, entropy, and crack-time estimates — plus a
            privacy-preserving breach check against Have I Been Pwned using
            k-anonymity. Your password never leaves this browser tab.
          </p>
        </div>

        <Auditor />

        <section className="mt-12 w-full max-w-3xl">
          <div className="glass rounded-2xl p-5 sm:p-6">
            <p className="font-mono text-xs tracking-wider text-accent-soft uppercase">
              How the breach check stays private
            </p>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted">
              <li>
                <span className="font-mono text-ink">1.</span> Your password is
                SHA-1 hashed locally in the browser — the raw value never
                leaves this tab.
              </li>
              <li>
                <span className="font-mono text-ink">2.</span> The 40-char hex
                hash is split into a <span className="font-mono">5-char
                prefix</span> and a <span className="font-mono">35-char
                suffix</span>.
              </li>
              <li>
                <span className="font-mono text-ink">3.</span> Only the prefix
                is sent to HIBP. It returns every known-breached hash sharing
                that prefix — roughly 500–1000 entries.
              </li>
              <li>
                <span className="font-mono text-ink">4.</span> The full suffix
                is matched locally to find (or not find) your exact hash in
                that list.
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
                className="text-accent-soft hover:underline"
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
