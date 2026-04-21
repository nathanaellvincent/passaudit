/**
 * Privacy-preserving breach check against Have I Been Pwned.
 *
 * Protocol: k-anonymity.
 *   1. SHA-1 the password locally (never leaves the browser).
 *   2. Split the 40-char hex hash into a 5-char prefix + 35-char suffix.
 *   3. Send ONLY the prefix to HIBP.
 *   4. HIBP returns every suffix sharing that prefix (~500-1000 entries)
 *      along with a seen-count.
 *   5. Match the local suffix client-side to find the breach count.
 *
 * HIBP never learns the full hash, only that some user asked about a
 * 5-char prefix (one of ~1 million possible prefixes).
 */

export type HibpResult =
  | { ok: true; count: number }
  | { ok: false; error: string };

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest("SHA-1", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

export async function checkBreach(password: string): Promise<HibpResult> {
  if (!password) return { ok: false, error: "Empty password." };

  let hash: string;
  try {
    hash = await sha1Hex(password);
  } catch {
    return { ok: false, error: "This browser does not support SubtleCrypto." };
  }

  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
    headers: { "Add-Padding": "true" },
  }).catch(() => null);

  if (!res) return { ok: false, error: "Network error contacting HIBP." };
  if (!res.ok)
    return { ok: false, error: `HIBP responded with ${res.status}.` };

  const body = await res.text();
  // Each line: "<35-char-suffix>:<count>". Padding rows have count 0.
  for (const line of body.split("\n")) {
    const [suf, countStr] = line.trim().split(":");
    if (suf?.toUpperCase() === suffix) {
      const count = Number.parseInt(countStr ?? "0", 10);
      return { ok: true, count: Number.isFinite(count) ? count : 0 };
    }
  }
  return { ok: true, count: 0 };
}
