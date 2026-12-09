# What to Expect — owner request

Authority: Discord message 1580027546043551744 and attached ronnie.txt (cache/documents/doc_a67ae39399c0_ronnie.txt). Scope: one homepage entry and one mobile-friendly informational page, then test; no broader redesign or clinical-review prerequisite.

## Accepted requirements
- Exactly one homepage What to Expect button, requested after Top 5 Tips and before Potential Setbacks.
- Page title: What to Expect on Your Path to Rise.
- Subtitle: The Good, the Bad, and the Ugly of the 28-Day Nervous System Reset.
- Before You Begin always at top: explain actual current routine counts/durations/optional activities; morning means after waking, including 4 p.m.; breaks and wind-down accommodate shifts.
- Four downward-expanding sections: The Good — Small shifts you might notice; The Bad — When the plan meets real life; The Ugly — When something hits closer to home; How the Four Weeks Unfold.
- Preserve supplied examples, autonomy to skip/stop/return, no requirement to describe calls/revisit memories, and Support navigation.
- Return-after-missed-day and shortened-practice completion wording must describe actual current app behavior, not invent partial credit or change tracking.
- Preserve supplied four-week descriptions and exact closing sentence: By Day 28, choose one thing that helped you and decide when you’ll use it again in your everyday life.
- Short paragraphs, readable text, large tap targets, Back to Home, and actual mobile expansion checks.

## Placement dependency
Inspected current GitHub Pages functioning homepage and the separate ChatGPT-hosted design reference. Neither shows Top 5 Tips or Potential Setbacks. Current source/docs search found neither label and no existing homepage What to Expect page. GitHub Pages source baseline at inspection: d88d316 (later than the earlier functionality inventory; routine and support details must be re-read before writing copy).

Owner clarified through the choice prompt: **Use the working app; place it below Within reach.** This replaces the unavailable Top 5 Tips / Potential Setbacks placement requirement. The implementation uses the existing GitHub Pages app and does not invent additional homepage sections. Existing unrelated worktree modifications remain untouched.

## Implementation
- `src/WhatToExpect.tsx` and `src/whatToExpect.css`: exact requested title/subtitle, visible introduction, four downward disclosures, Support and home actions. Routine counts derive from the actual model; durations cite actual Day 1 and Day 28 instructions rather than unreliable short duration labels.
- `src/App.tsx`: single entry after Within reach, secondary `#what-to-expect` route, preserved four-tab navigation and persistence behavior.
- `tests/browser/what-to-expect.spec.ts` and `playwright.what-to-expect.config.ts`: regression coverage for placement, content, mobile geometry, keyboard, history/reload, navigation and unchanged storage; reusable production-build/hosted checks.
- Verification and release status: `evidence/what-to-expect/README.md`. Published and live-verified at https://guysmileysells.github.io/path-to-rise-prototype/#what-to-expect. All 118 CI browser tests and 12 public-app checks passed; deployment run 48206621362 succeeded. Final evidence and prototype limits are tracked there. No clinical approval or physical-device acceptance is implied.
