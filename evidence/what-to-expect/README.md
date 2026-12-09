# What to Expect — verification

## Scope and placement
- Source request: `ronnie.txt`, Discord message `1580027546043551744`.
- Owner clarified: place the single button **below Within reach** in the working app, since Top 5 Tips / Potential Setbacks are absent. No extra homepage sections were invented.
- Added `#what-to-expect` as a secondary page, not a fifth navigation tab.
- Before You Begin stays visible; Good / Bad / Ugly / Four Weeks use the existing shared downward disclosure behavior.
- Back to Home restores focus to the single homepage entry. Support uses the existing Support page.

## Content and behavior grounding
- Current canonical model: every day has 16 required actions (5 morning-routine, 6 daily, 5 evening). The actual chronology interleaves these categories; wording does not promise five actions in each rendered time-of-day group.
- Timings come from actual task instructions, not parser duration labels: Day 1 walk 15 + stretch 5, breathing 5, reset 10 = 35 timed minutes before untimed tasks; Day 28 activation 15 + walk 20 + stretch 10. No invented fixed daily total.
- Existing behavior: first unfinished day resumes, no calendar-based reset, manual Mark as Done stores a full completion tick, no duration verification/partial credit. Standalone use does not complete a program task.
- Source content, IDs, persistence, saved writing, routine order, and original Support tools are unchanged. See `preservation.json`.
- No clinical-review prerequisite was added to this bounded informational change; no clinical approval claim is made.

## Checks completed
- `red.txt`: homepage entry test failed because the button was absent.
- `entry-green.txt`: 2 mobile/desktop entry/return tests passed.
- `sections-red.txt`: disclosure test failed because the four sections were absent.
- `green.txt`: 12 focused development-server checks passed.
- `built-green.txt` / `built-results.json`: the same 12 checks passed against the production build, with reduced and normal motion; 320/390/1280px geometry, open/collapse, 44px minimum tap targets, no horizontal overflow, keyboard, browser back/forward, reload/direct links, unchanged storage, Support and home navigation.
- `aggregate.txt`: full `npm test` including source/model contracts, state scenarios, typecheck and production build passed. Existing Node experimental-type and Vite large-bundle warnings remain; not a new production-readiness claim.
- `lint.txt`: 0 warnings, 0 errors.
- Visual inspection: `mobile-top.png`, `mobile-bad-open.png`, and collapsed section screenshot; readable wrapping and downward content, no horizontal clipping. Screenshots capture the app's internally scrolling screen, not a stitched long page.
- `preservation.json`: key existing curriculum/model/support files match baseline d88d316; no new storage writes, network calls, unsafe HTML/eval or debug logging in added production code.

## Review and regression gates
- `full-browser.txt`: **118 / 118** existing and new mobile/desktop browser tests passed against unchanged final production source.
- Independent read-only review passed with no security or logic findings (`independent-review.txt`, delegation `deleg_074a3697`). Its one non-blocking suggestion was implemented: screenshot names now include the project, avoiding mobile/desktop overwrites. All 12 focused production-build tests and lint passed again after that test-only change.
- `state-results.json` / `verify-state.mjs`: synthetic saved writing and partial task completion survived the expectation page, all disclosures, Real-Time Support overlay, Support navigation and missed-day resume. No captured page errors.
- `cross-browser.json`: all four disclosures and return home passed in WebKit and Firefox at 390px, with no page errors. These are desktop-engine mobile viewport checks, not physical-phone acceptance.

## Publication
Deployment and live checks pending. Physical-phone and real screen-reader testing are NOT VERIFIED. This is a prototype feature acceptance, not a production/clinical release certification.
