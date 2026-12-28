# Exact contrast mathematics and bounded repair

## Color and threshold contract

All colors are opaque sRGB 8-bit triples encoded as #RRGGBB. Accept exactly six hexadecimal digits after #, case-normalize the value, and reject shorthand, named colors, alpha channels, gradients, CSS expressions and malformed text. For each channel c in 0..255 define u=c/255. Linearize with u/12.92 for u≤0.04045, otherwise ((u+0.055)/1.055)^2.4. Relative luminance L=0.2126R+0.7152G+0.0722B using linearized channels, per the [W3C recommendation](https://www.w3.org/TR/WCAG22/). Contrast ratio is (max(L1,L2)+0.05)/(min(L1,L2)+0.05). Black/white gives 21, identical colors give 1 and the ratio is symmetric under swapping foreground/background.

The four available educational thresholds are 4.5 (AA normal), 3 (AA large), 7 (AAA normal), and 4.5 (AAA large). A result is evaluated using ratio ≥ threshold with the full calculated numerical value, not the display's rounded string. For example #777777 against white is approximately 4.478089, just below 4.5; displaying 4.48 does not make it pass. #767676 against white reaches the threshold. The visual swatch is illustrative, and actual text size/weight category is assumed rather than computed. Other content and user-agent rendering are outside this calculation.

## Discrete candidate repair

Keep background fixed. For each endpoint e in {0,255} and step k∈[0,255], interpolate each original encoded channel c_i toward e: c'_i = round(c_i + (e−c_i)k/255). The pair of discrete straight paths produces at most 512 enumerated triplets, with duplicates allowed. Compute contrast for each and discard those below the selected threshold. For passing candidates, calculate squared encoded-RGB Euclidean distance D² = sum_i(c'_i−c_i)². Pick smallest D²; for ties pick lexicographically lower lowercase hex string. If original passes, its zero distance wins. If no tested candidate passes, return null and do not change the proof.

This is a bounded search, not unrestricted optimization of all 16.7 million colors. Encoded-channel Euclidean distance is not a perceptual difference metric. The result does not guarantee brand hue, aesthetic preference, contrast in gradients, graphics, images, alpha blending or real antialiasing. Holding a middle gray background fixed may yield no passing candidate at 7:1 (e.g. #777777). This is a legitimate no-suggestion case, not an error requiring invented output. The user must explicitly apply the suggested foreground; changing the inputs only recalculates it.

Tests independently enumerate these candidate paths using an alternative interpolation expression for 216 combinations of foreground, background and threshold. They sort passing candidates by distance and hex, and compare with the production repair output. This validates the declared bounded selection and tie behavior over that test domain. It is not proof that the result is nearest over all colors.

## Five fictional review checks

The first check is strictly mathematical and compares one opaque color pair to one threshold. The other four checks inspect declared synthetic modes:

1. **Label in name:** matching mode says the fixed visible label is included; different or missing mode yields review. It deliberately does not implement the accessible name and description computation, whitespace/punctuation matching, language context, or full semantics.
2. **Status cue:** text mode declares both a color and a fixed “Available” text cue. Color-only mode yields review. Real presentation may have noncolor visual alternatives; this rule is a teaching simplification, not definitive conformance.
3. **Heading-level sequence:** ordered mode declares H1→H2→H3; skip mode declares H1→H3 and raises a hierarchy review prompt, not an automatic WCAG failure.
4. **Keyboard action:** present mode declares an equivalent; missing mode raises review. Real keyboard operation, timing, focus management, escape behavior and exceptions require actual testing.

The before/current comparison counts these five fixture findings at the same selected color threshold. Five passing fixture rules do not establish that a real website meets WCAG, that a fictional organization is accessible, or that a person will be able to use a product. The app never audits a DOM, renders an intentionally keyboard-inoperable control, computes a legal result or compares actual organizations.

A stored proof snapshots all declared fields and findings, deduplicates exact field sets, and limits the session notebook to six. Existing records are immutable with respect to later edits. Filters show subsets without mutating records. One-step undo restores the immediately previous list after a successful change. No actual report is created or sent.
