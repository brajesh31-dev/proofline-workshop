# Proofline Workshop

![Original Proofline Workshop emblem](site/assets/emblem.svg)

**An original, local accessibility evidence exercise.** Inspect fictional civic-service interface patterns in an editorial print-proof studio. Calculate precise opaque sRGB contrast, explore bounded foreground repairs, edit declared pattern metadata and record reproducible snapshots into a private-to-the-page notebook. The project teaches the difference between a checkable value, an evidence-based review prompt, and a full accessibility evaluation.

Inspired by **Challenge #6 — Accessibility Reporting Platform** on the official [2026 Open Hackathon Greece theme and challenges page](https://open-hackathon.gr/theme/). The public challenge asks how digital tools might help people report access barriers and discover accessible services. Proofline is an independently authored, narrower teaching exercise for reasoning about hypothetical evidence in a safe local setting. It is not a real reporting platform, real website scanner, actual organization rating, legal assessment, challenge entry, submission, award or affiliation.

## Contents

- [Try the proofing bench](#try-the-proofing-bench)
- [Local setup](#local-setup)
- [What the checks mean](#what-the-checks-mean)
- [What the repair algorithm does](#what-the-repair-algorithm-does)
- [Evidence notebook](#evidence-notebook)
- [Structure and security](#structure-and-security)
- [Verification and deployment](#verification-and-deployment)
- [Documentation](#documentation)

## Try the proofing bench

1. Choose a fictional reading room, community gallery or town notice. The fixture contains an original opaque foreground/background pair, a synthetic visible label, and four declarations about the hypothetical pattern. No actual institution or web content is represented.
2. Change the two six-digit hex colors. The visual sample updates, along with an exact numerical comparison of the WCAG contrast ratio. Invalid values (including shorthand, alpha, names or arbitrary text) show a clear error, suppress the proof results, and block recording until corrected.
3. Select the educational threshold. Choose AA normal text (4.5:1), AA large text (3:1), AAA normal (7:1), or AAA large (4.5:1). The selected threshold states an assumed intended text category; the illustration does not measure actual rendered font size or weight. The ratio is calculated from unrounded relative luminance values, so a result that rounds near a threshold is not falsely passed.
4. If available, apply the suggested foreground color. The algorithm tests a bounded, deterministic set of 256 discrete color steps along each direction toward black or white, holding the background fixed, and chooses the nearest qualifying RGB candidate. It is not an unrestricted global color search or perceptual optimization. At demanding thresholds there may be no candidate on the selected background; the button is disabled and an explanation appears.
5. Inspect the declared pattern. Change the hypothetical accessible-name declaration, color/status cue, heading sequence and keyboard-equivalent declaration. These are metadata of a synthetic fixture, not actual inaccessible interactive controls in the app. The workshop itself uses native keyboard-operable controls. Each review card explains what was declared, the relevant reference and the limited test meaning.
6. Compare before/current finding counts under the same selected threshold. This is a count of the five instructional checks, not an accessibility rating, score, percentage of standards compliance or proof that the actual pattern is externally usable.
7. Record a proof snapshot. The notebook retains the fixed fictional fixture identifier, colors, threshold mode and the five exact review findings in this page session. It accepts up to six distinct proofs and rejects duplicate settings. Filter by fixture or whether a declared review finding exists. Remove a proof, clear the notebook or undo one notebook change; the underlying exercise remains independent of the saved record.
8. Follow the source references and review the limitations. A real accessibility assessment must examine actual interface operation, people and assistive technologies, contextual usage and the applicable criteria. Do not treat an illustrative proof as a legal determination or report.

## Local setup

```sh
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. The app uses native ES modules and a bundled JSON fixture file, requiring a local HTTP origin. Direct file:// opening may not support either. No build step, credentials, account, external runtime library, third-party font, browser plugin, actual website scan or remote data source is needed. If the file is missing or invalid, the workspace remains hidden and an explicit retry appears.

The canonical public source preview is live at https://brajesh31-dev.github.io/proofline-workshop/.

## What the checks mean

The primary source is [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), relative luminance definition and success criteria 1.4.3 and 1.4.6. For an opaque six-digit sRGB pair, the app linearizes the 8-bit channels, calculates weighted relative luminance and divides the brighter luminance plus 0.05 by the darker plus 0.05. The result ranges from 1:1 to 21:1.

The other four checks are deliberately reduced declarations, not a DOM parser, accessibility-tree computation or full standard evaluation. The visible-label/name fixture rule identifies whether its predefined name mode includes the intended label. The status cue fixture rule distinguishes a color-only declaration from a text-plus-color declaration. Heading sequence is a review prompt based on WAI technique G141, not a blanket rule that skipping one heading is automatically WCAG nonconformance. The keyboard declaration check describes whether an equivalent is claimed in the fixture metadata, not whether any external interface can actually be used.

The selected contrast AA/AAA level applies only to the particular color-pair computation. It is not applied as a claimed whole-site level. The current proof status says “Meets fixture rule” or “Review finding,” never “certified,” “accessible organization” or “compliant.”

## What the repair algorithm does

For each endpoint (black and white) interpolate each original 8-bit channel over the same 256 steps, including original and endpoint, rounding to integer channels at each step. This produces a bounded candidate set. Compute exact contrast against the unchanged background for every candidate. Discard candidates below the chosen threshold. Minimize squared Euclidean distance in encoded RGB from the original foreground; ties choose lexicographically lower hex code. Already qualifying original colors have distance zero. If none qualify, return no candidate.

This deterministic strategy is educational and readily testable. It does not optimize hue preservation or perceptual color difference, examine alpha/opacity, change backgrounds, select accessible text size, or decide brand appearance. See [model and verification](docs/MODEL.md).

## Evidence notebook

Each saved immutable record includes the original fixture ID and title, current normalized color pair, chosen threshold, declared name/status/heading/keyboard modes and all five findings. A proof stays unchanged when the current draft changes. Filters choose a subset without modifying stored records. Duplicate settings are rejected by comparing all selected fields. At most six proofs can be kept. One-step undo restores the former list after a successful record/add/remove/clear action; changing the fixture does not erase notebook records. None of this is persisted, exported or sent to anyone. A reload clears the notebook.

## Structure and security

```
 original fictional fixture metadata
                |
       validate / select fixture
                |
         current proof controls
         |                  |
  strict opaque pair      declared pattern
  luminance / contrast    review rules
         |                  |
      bounded repair / five evidence cards
                |
          session snapshot
       filter / undo / clear
```

The browser uses actual native controls. The sample typography and poster are deliberately illustrative, not primary text or meaningful controls; the purpose, foreground/background values and numeric result are available in regular readable text. The app uses same-origin configuration and no external runtime requests, HTML evaluation, real website inspection, personal disability data, reports or tracking.

## Verification and deployment

```sh
npm test
npm install --no-save --ignore-scripts --package-lock=false playwright@1.62.1
CHROMIUM_PATH=/path/to/existing/chrome npm run test:browser
```

Eleven Node/static tests passed. Checks cover color parsing, W3C anchor luminances, symmetry and range, the unrounded 4.5 boundary, a no-candidate threshold, independent enumeration for 216 foreground/background/threshold combinations, fixture metadata, immutable records and notebook bounds, duplicate/filter logic, local references, synthetic scope, CSP and canonical sitemap/404.

The browser suite includes eight native responsive scenarios (1280, 768, 390 and 320 widths × normal/reduced motion), actual keyboard activation of the repair, invalid color recovery, declared metadata changes, proof snapshots, duplicate/filter/undo/clear, impossible AAA repair, changing fixtures, plus HTTP configuration error/retry and 404. Local Chromium was unavailable; browser execution remains **unverified locally**. No browser download or network workaround was attempted. At exact source commit `ced749182133644579ae64dacd671984115680ca`, [the hosted Pages and native browser workflow](https://github.com/brajesh31-dev/proofline-workshop/actions/runs/52230799471) and [CodeQL](https://github.com/brajesh31-dev/proofline-workshop/actions/runs/52230799452) passed. Direct public checks matched exact home, sitemap, robots, custom 404 and fictional fixture JSON bytes; an unknown route returned genuine HTTP 404. A live synthetic interaction verified #777777 on white measured 4.4781:1, below 4.5:1; applying #767676 produced 4.5422:1 and met the selected fixture threshold. All four actual open security alert lists were zero.

The pinned GitHub Actions Pages workflow uses the existing runner's Chrome, installs only an explicitly versioned QA library, gates deployment on both suites and publishes only site/ on main. Pinned CodeQL workflow definitions analyze JavaScript and Actions. Actual scan findings and hosted checks must be verified separately. No release or registry workflow is present, no license grant is made, and source/preview authorization should not be mistaken for permission to release or redistribute.

## Documentation

[Primary-source provenance](docs/DATA.md) · [Exact contrast and bounded repair](docs/MODEL.md) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Verification](docs/TESTING.md) · [Security](SECURITY.md) · [Contribution](CONTRIBUTING.md) · [Privacy](PRIVACY.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md).
