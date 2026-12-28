# Challenge, source references and fictional fixtures

The official public organizer's [2026 Open Hackathon Greece theme/challenges page](https://open-hackathon.gr/theme/) was inspected on 2026-12-28 UTC. Its Challenge #6 is titled **Accessibility Reporting Platform**, a challenge concerning trustworthy reporting of accessibility barriers and discovery of accessible organizations/services. Proofline borrows only the broad educational idea of preparing understandable evidence. It is an independent practice workshop and deliberately avoids a public map, reporting pipeline, organization review, legal assessment, private access profile, personal identity, accessibility rating or actual service recommendation. There is no challenge entry/submission, participation, affiliation, award or claim that the original organizer endorsed the project.

## Primary standards references

The authoritative numerical and conceptual references are W3C WAI materials; we link the standard and explanatory pages, not copy their wording or represent this workshop as a compliance tool.

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/): relative-luminance definition, contrast ratio and thresholds, reviewed 2026-12-28.
- [Understanding 1.4.3 Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum): AA thresholds for normal and qualifying large text.
- [Understanding 1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced): AAA contrast thresholds. Actual large text is defined by size/weight criteria and must be determined in the real context; the app's selector uses an explicit assumption, not a computed typography audit.
- [Understanding 2.5.3 Label in Name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html): for relevant controls with visible textual labels, the accessible name should include that label. Proofline uses three predefined name declarations, not a general accessible name calculation.
- [Understanding 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color): information should not rely on hue alone. Our selected synthetic status modes either state a textual cue or not. Real cases may have additional distinctions and require context review.
- [Technique G141, heading organization](https://www.w3.org/WAI/WCAG21/Techniques/general/G141): nested semantic headings can support page navigation. An H1→H3 fixture is a hierarchy review prompt; this technique is not a blanket WCAG requirement forbidding every skipped level.
- [Understanding 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard): actual functionality normally requires a keyboard equivalent with the criterion's exceptions. This app checks fictional metadata only; a declared equivalent never proves an actual interface operates correctly.
- [WAI Testing and Evaluating Accessibility](https://www.w3.org/WAI/test-evaluate/): actual evaluations require more context than the example rules.

## Original configurations

The bundled site/data/fixtures.json contains three wholly invented civic-themed patterns: Fictional reading room, Fictional community gallery and Fictional town notice. Their titles, labels, descriptions, opaque sRGB color pairs and predefined metadata choices are original examples, not captured from an actual website. No organization identifiers, personal access needs, locations, accessibility complaints, URLs of target services, disability information, posts, screenshots or real browsing records are collected.

The schema marks all fixtures synthetic and declares exactly three preset IDs. It includes an initial foreground/background, illustrative fixed visible label, and four enumerated metadata modes. The loader validates expected IDs, bounded string lengths, exact mode sets and opaque six-digit hex syntax. User input may modify only six-character RGB values prefixed with # and the fixed control modes. Invalid colors are rejected before evaluation/saving, including CSS color expressions, alpha channels and arbitrary text. No file upload or real page HTML is accepted.

The ratio is a real mathematical calculation from selected colors. The remaining checks are fictional metadata exercises, not measurements obtained from actual accessibility APIs or live website interactions. No statistical data, public organization ratings or service claims derive from the results. Notebook records describe only the current hypothetical proof state and are never persisted or submitted.

The proof-sheet poster, emblem and visual sample are originally authored vector graphics, not official W3C or hackathon branding or screenshots. No participant code, third-party art, photographs, sound or protected media is copied. Reference links are ordinary attribution, not external runtime integration. See [NOTICE.md](../NOTICE.md).
