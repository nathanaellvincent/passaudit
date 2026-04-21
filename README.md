# PassAudit

A client-side password security lab. Paste a password, see a live strength score, entropy, crack-time estimates, and a privacy-preserving breach check against Have I Been Pwned. The password never leaves your browser.

**Live:** [passaudit.vercel.app](https://passaudit.vercel.app) *(deploy pending)*

## What it does

- **Live strength scoring** — five-level rating powered by [`zxcvbn-ts`](https://github.com/zxcvbn-ts/zxcvbn), the maintained TypeScript fork of Dropbox's zxcvbn library. Unlike naive character-class checks, it detects dictionary words, common patterns, date sequences, and keyboard walks.
- **Entropy + guess estimates** — shows both the theoretical entropy (length × log₂(charset)) and zxcvbn's realistic guess count, so you can see how much the library shaves off for predictable structure.
- **Crack-time estimates** at four attacker throughputs — online throttled, online unthrottled, offline slow-hash (bcrypt-ish), offline fast-hash (plain SHA-1 or MD5).
- **Breach check via HIBP k-anonymity** — the password is SHA-1 hashed locally; only the first 5 hex chars of the hash go over the wire. HIBP returns every hash sharing that prefix, and the match happens client-side.

## Privacy design

There is no backend. There is no logging. There is no telemetry.

The breach check uses the [Pwned Passwords range API](https://haveibeenpwned.com/API/v3#PwnedPasswords) — HIBP explicitly designed it so callers never have to reveal the full hash. This app sets the `Add-Padding: true` request header so the returned list is padded to a uniform size, preventing size-based fingerprinting.

What HIBP sees: a 5-character hex prefix (one of 1,048,576 possible values) and a roughly-uniform response size. That's it.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19
- **Styling:** Tailwind CSS 4 with a dark-navy design system
- **Strength scoring:** `@zxcvbn-ts/core` + English + common-language dictionaries
- **Hashing:** Web Crypto API (`crypto.subtle.digest('SHA-1', ...)`) — browser-native, no external crypto library
- **Deployment:** Vercel (static export — no server functions needed)

## Running locally

```bash
npm install
npm run dev
```

No environment variables needed. No tokens. No external services configured server-side.

## Author

**Vincent Nathanael** — BSc Computer Science with Artificial Intelligence, Coventry University. EC-Council Certified Network Defender. Portfolio: [vincentnathanael.vercel.app](https://vincentnathanael.vercel.app)
