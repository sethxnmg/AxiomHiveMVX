# Contributing to AxiomHive MVX

Thank you for contributing. This project is an assistive, non-authoritative
library: keep that boundary intact in code, tests, and documentation.

## Ground rules

- All contributors must follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- Report security vulnerabilities privately — see [SECURITY.md](SECURITY.md).
  Never open a public issue for a vulnerability.
- Human reviewers retain final authority over conclusions. Code and docs must
  never present output as authorization to act.

## Getting set up

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/sethxnmg/AxiomHiveMVX.git
cd AxiomHiveMVX
npm install
```

## Development loop

```bash
npm run build        # compile src/ → dist/
npm run typecheck    # no-emit type check
npm test             # Vitest suite (tests/)
npm run lint         # ESLint over src/ and tests/
```

All four commands must pass before you open a pull request. CI runs the same
commands (see `.github/workflows/ci.yml`).

## Making changes

1. Fork the repository and create a branch from `main`:
   `feat/<short-description>`, `fix/<short-description>`, or
   `docs/<short-description>`.
2. Keep changes focused. One pull request should do one thing.
3. Add or update tests in `tests/` for every behavior change. Tests import
   from `../src/index.js` (the public entry point), so test the public API.
4. Run the full loop above and make sure everything passes.
5. Update documentation when you change behavior:
   - Public API changes → `docs/API.md`
   - Design/module changes → `docs/ARCHITECTURE.md`
   - User-visible changes → an `Unreleased` entry in `CHANGELOG.md`
6. Open a pull request using the PR template. Describe what changed, why, and
   how you verified it (commands you ran and their results).

## Code conventions

- TypeScript, strict mode (`tsconfig.json`). No `any` without justification.
- ESM only. Use `.js` extensions in relative imports (e.g. `./ids.js`),
  matching the existing modules.
- Pure, side-effect-light helpers: functions in `src/analysis.ts`,
  `src/verification.ts`, and `src/output.ts` return new values rather than
  mutating their inputs. Follow that pattern.
- Preserve uncertainty: never label a claim `verified` when supporting
  evidence is absent. If a change would weaken this, it needs test coverage
  demonstrating the new behavior and a changelog entry.
- Keep the four output categories (findings, interpretations, assumptions,
  recommendations) separate, and keep `requiresHumanReview: true`.
- Do not commit `node_modules/` or `dist/` (both are git-ignored).
- Do not add runtime dependencies without discussion in an issue first. The
  library currently has zero runtime dependencies.

## Commit messages

Write concise, imperative commit messages prefixed by type, for example:

```text
feat: add detectConflicts helper
fix: preserveUncertainty no longer mutates input claims
docs: document TraceLog append semantics
test: cover keepHypothesesDistinct deduplication
```

## Pull request checklist

- [ ] `npm run typecheck`, `npm test`, `npm run lint`, and `npm run build` pass
- [ ] Tests added or updated for behavior changes
- [ ] `CHANGELOG.md` updated under `Unreleased` for user-visible changes
- [ ] Docs updated (`docs/API.md` / `docs/ARCHITECTURE.md` / `README.md` as needed)
- [ ] No secrets, tokens, or local paths committed

## Releases

Maintainers bump the version in `package.json`, move the `Unreleased` section
in `CHANGELOG.md` to the new version with a date, tag the release, and publish.
See [CHANGELOG.md](CHANGELOG.md) for the format (Keep a Changelog, SemVer).
