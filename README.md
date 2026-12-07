# AxiomHive MVX

[![CI](https://github.com/sethxnmg/AxiomHiveMVX/actions/workflows/ci.yml/badge.svg)](https://github.com/sethxnmg/AxiomHiveMVX/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An assistive, **non-authoritative** TypeScript library for structured evidence,
claim, hypothesis, and verification records. AxiomHive MVX keeps findings,
interpretations, assumptions, and recommendations separate, preserves
uncertainty instead of hiding it, and marks every output as requiring human
review. A human reviewer retains final authority over key conclusions and
consequential actions.

> Status: `0.1.0` — early. The public API may change before `1.0.0`.

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Core concepts](#core-concepts)
- [API reference](#api-reference)
- [Project structure](#project-structure)
- [Development](#development)
- [Documentation](#documentation)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Branded IDs** — distinct types for sources, claims, hypotheses, findings,
  and checks (`Ids.source()`, `Ids.claim()`, …) so IDs cannot be mixed up.
- **Evidence records** — source kind, relevance, support type
  (`direct`/`indirect`), method, timestamp, and limitations.
- **Claim assessment helpers** — find evidence gaps, detect conflicts, and
  downgrade unsupported "verified" claims to `uncertain`.
- **Hypothesis discipline** — keep competing hypotheses as distinct records
  instead of collapsing them into a single conclusion.
- **Segregated output** — `buildOutput()` returns findings, interpretations,
  assumptions, and recommendations as separate sections, always with
  `requiresHumanReview: true`.
- **Append-only trace log** — frozen records of changes, rationale, affected
  items, verification status, and unresolved issues.
- Zero runtime dependencies; ESM only; ships TypeScript declarations.

## Requirements

- Node.js 18 or later (for running tests/build tooling)
- npm

The published package is ESM (`"type": "module"`). Import it with `import`.

## Installation

From npm (once published):

```bash
npm install @axiomhive/mvx
```

From source:

```bash
git clone https://github.com/sethxnmg/AxiomHiveMVX.git
cd AxiomHiveMVX
npm install
npm run build
```

## Quick start

```ts
import {
  Ids,
  buildOutput,
  findGaps,
  preserveUncertainty,
  TraceLog,
  type Claim,
} from "@axiomhive/mvx";

const claim: Claim = {
  id: Ids.claim(),
  statement: "The service scales to 10k requests/minute",
  status: "verified",
  confidence: 0.9,
  support: [],
  counterevidence: [],
};

// A "verified" claim with no supporting evidence is a gap, and its
// uncertainty must be preserved rather than presented as fact.
console.log(findGaps([claim])); // [{ claimId: "clm_…", missing: "supporting evidence" }]

const downgraded = preserveUncertainty([claim]);
console.log(downgraded[0].status); // "uncertain"

const output = buildOutput(
  [{ id: Ids.finding(), text: "Checked the load-test report", verified: true }],
  ["Scaling depends on the database tier"],
  ["Production traffic resembles the test profile"],
  ["Re-run the load test at production scale"],
);
console.log(output.requiresHumanReview); // true — always

const log = new TraceLog();
log.append({
  change: "Marked claim clm_1 uncertain",
  rationale: "No supporting evidence found",
  affected: ["clm_1"],
  verificationStatus: "inconclusive",
  unresolved: ["supporting evidence"],
});
```

## Core concepts

| Concept | Meaning in this library |
|---|---|
| Source Material | Input supplied for review. Being supplied does not make it a verified finding. |
| Claim | A statement with a status (`unverified` \| `verified` \| `rejected` \| `uncertain`), confidence, supporting source IDs, and counterevidence IDs. |
| Evidence | How a source relates to a claim: relevance (`high`/`medium`/`low`), support type (`direct`/`indirect`), method, and limitations. |
| Hypothesis | A distinct, competing explanation with its own assumptions and supporting evidence. Hypotheses are never merged into an established fact by the helpers. |
| Check | A named verification step recorded against a claim with a result of `pass`, `fail`, or `inconclusive`. |
| Finding | A conclusion carried into output, with its own `verified` flag. |
| Output | Findings, interpretations, assumptions, and recommendations kept in separate sections, always requiring human review. |
| Trace record | An immutable (frozen) audit entry: what changed, why, what it affected, verification status, and what remains unresolved. |

The normative background for these rules is the
[AI Agent Requirements Specification](docs/AI_AGENT_REQUIREMENTS_SPECIFICATION.md).

### Authority model

- **Human reviewer / decision-maker** — retains final authority.
- **Operator** — defines task scope and supplies source material.
- **System (this library)** — provides analysis and drafting support only. It
  issues no authorization and performs no consequential action.

## API reference

Everything is exported from the package root (`src/index.ts`). See the full
reference in [docs/API.md](docs/API.md). Highlights:

| Export | Kind | Purpose |
|---|---|---|
| `Ids.source/claim/hypothesis/finding/check()` | functions | Generate branded IDs (`src_1`, `clm_2`, …) |
| `SourceMaterial`, `Evidence`, `Claim`, `Hypothesis`, `Check`, `CheckResult`, `Finding`, `Output`, `TaxonomyTag`, `TraceRecord` | types | Core record shapes |
| `runCheck(check, claimId, status, notes?)` | function | Record a check result against a claim |
| `findGaps(claims)` | function | Claims with no supporting evidence |
| `detectConflicts(claims)` | function | "verified" claims that also carry counterevidence |
| `preserveUncertainty(claims)` | function | Downgrade unsupported "verified" claims to `uncertain` |
| `keepHypothesesDistinct(hypotheses)` | function | Drop duplicate hypotheses by statement |
| `buildOutput(findings, interpretations, assumptions, recommendations)` | function | Assemble segregated output with `requiresHumanReview: true` |
| `TraceLog` | class | Append-only, frozen trace records |

## Project structure

```text
.
├── src/
│   ├── index.ts        # public entry point (re-exports everything)
│   ├── ids.ts          # branded ID types + Ids factory
│   ├── taxonomy.ts     # taxonomy categories and tags
│   ├── evidence.ts     # SourceMaterial + Evidence types
│   ├── claims.ts       # Claim type and ClaimStatus
│   ├── hypotheses.ts   # Hypothesis type
│   ├── verification.ts # Check / CheckResult + runCheck
│   ├── analysis.ts     # findGaps, detectConflicts, preserveUncertainty, keepHypothesesDistinct
│   ├── output.ts       # Finding / Output + buildOutput
│   └── trace.ts        # TraceRecord + TraceLog
├── tests/
│   └── index.test.ts   # Vitest suite
├── docs/
│   ├── AI_AGENT_REQUIREMENTS_SPECIFICATION.md
│   ├── API.md
│   └── ARCHITECTURE.md
├── .github/            # issue/PR templates and CI workflows
└── dist/               # build output (generated; not committed)
```

## Development

```bash
npm install
npm run build        # tsc → dist/ (ESM + declarations)
npm run typecheck    # tsc --noEmit
npm test             # vitest run
npm run lint         # eslint src tests
```

All four commands must pass before opening a pull request. See
[CONTRIBUTING.md](CONTRIBUTING.md) for conventions.

## Documentation

- [API reference](docs/API.md) — every exported type and function.
- [Architecture](docs/ARCHITECTURE.md) — module map, data flow, and design rules.
- [Requirements specification](docs/AI_AGENT_REQUIREMENTS_SPECIFICATION.md) —
  the normative requirements this library is built against.
- [Changelog](CHANGELOG.md) — notable changes per release.

## Security

Please do not open a public issue for vulnerabilities. See
[SECURITY.md](SECURITY.md) for the reporting policy.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

## License

Released under the [MIT License](LICENSE).
