# Security Policy

## Supported versions

AxiomHive MVX is pre-1.0 (`0.x`). Security fixes are applied to the latest
published `0.x` release. Older releases do not receive backports.

| Version | Supported |
|---|---|
| `0.1.x` (latest) | ✅ |
| older `0.x` | ❌ |

## Reporting a vulnerability

**Do not open a public GitHub issue for a vulnerability.**

Preferred: use GitHub's private vulnerability reporting — open a
[draft security advisory](https://github.com/sethxnmg/AxiomHiveMVX/security/advisories/new)
in this repository.

If private advisories are unavailable, report by email to
`sethxnmg@users.noreply.github.com` with the subject line
`[AxiomHive MVX] Security report`.

Please include:

- A description of the vulnerability and its impact
- Steps to reproduce, or a proof-of-concept
- Affected version(s) and environment (Node.js version, OS)
- Any suggested fix, if you have one

## What to expect

- Acknowledgement within 5 business days.
- An assessment of severity and a fix or mitigation plan.
- Coordinated disclosure: please give maintainers reasonable time to publish a
  fix before disclosing details publicly. Credit will be given in the release
  notes unless you prefer anonymity.

## Scope notes

This library is a pure TypeScript analysis/verification helper: it performs no
network I/O, executes no code from its inputs, and stores nothing to disk.
Reports are especially welcome for:

- Prototype pollution or unsafe object handling in trace/analysis helpers
- ID collisions or ordering bugs that could corrupt evidence records
- Anything that lets output bypass the `requiresHumanReview` boundary or
  mislabel unverified content as verified

Out of scope: vulnerabilities in downstream applications that merely consume
this library, and denial-of-service reports against unbounded inputs the caller
controls (see the caller's responsibility in `docs/ARCHITECTURE.md`).
