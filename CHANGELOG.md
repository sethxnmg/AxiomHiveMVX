# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- ESLint flat config (`eslint.config.js`) and ESLint dev dependencies so
  `npm run lint` works as documented.

## [0.1.0] - 2026-12-07

### Added

- Initial project structure: TypeScript ESM library `@axiomhive/mvx`.
- Branded ID types (`SourceId`, `ClaimId`, `HypothesisId`, `FindingId`,
  `CheckId`) and the `Ids` factory.
- Taxonomy types (`TaxonomyCategory`, `TaxonomyTag`).
- Evidence types (`SourceMaterial`, `Evidence`, `SourceKind`, `Relevance`,
  `SupportType`).
- Claim and hypothesis record types (`Claim`, `ClaimStatus`, `Hypothesis`).
- Verification types (`Check`, `CheckResult`, `CheckResultStatus`) and the
  `runCheck` helper.
- Analysis helpers: `findGaps`, `detectConflicts`, `preserveUncertainty`, and
  `keepHypothesesDistinct`.
- Segregated output model (`Finding`, `Output`) with `buildOutput`, which
  always sets `requiresHumanReview: true`.
- Append-only trace log (`TraceLog`, `TraceRecord`) with frozen records.
- Vitest test suite covering IDs, output separation, trace immutability, and
  gap/uncertainty handling.
- AI Agent Requirements Specification (`docs/AI_AGENT_REQUIREMENTS_SPECIFICATION.md`).

[Unreleased]: https://github.com/sethxnmg/AxiomHiveMVX/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/sethxnmg/AxiomHiveMVX/releases/tag/v0.1.0
