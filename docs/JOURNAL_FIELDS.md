# Journal field saving and deletion

30 December 2026 · Local change based on `38c596d`

## What changed

The journal previously wrote one progress object per field, each built from the same starting state. A single click could save only the fifth gratitude entry or remove only that entry when deleting all five.

`src/App.tsx` now prepares every change for the selected task and writes the complete progress object once. Drafts and the saved view update only after that write succeeds. The existing progress key, field IDs, 5,000-character group limit, task counts and completion controls are unchanged.

- Saving a partial group ignores unused fields. Clearing previously saved entries while editing prompts once before applying the whole change.
- **Delete saved fields** asks once and clears the selected group, including its drafts. Cancelling preserves edits and saved text. For an entirely empty group, use the delete button to remove the stored entries.
- Failed writes leave the previous saved version and current on-screen drafts in place. An unsaved draft can still be lost on reload.

## Verification

The regression cases in `tests/browser/journal-fields.spec.ts` cover saving all five distinct entries, reloading, confirming a group deletion and reloading again. A separate case starts with five existing values so a broken save cannot hide a deletion defect. Additional checks cover cancellation, partial edits, empty fields, failed writes, other saved writing and progress.

With locked dependencies and the matching Playwright Chromium installed, run `npx playwright test journal-fields.spec.ts --project mobile --project desktop` from a disposable project copy. The default browser configuration writes to the existing evidence directory. Use synthetic data.

All eight focused browser checks passed locally. An additional production-build check entered 252 synthetic values across 28 days. It verified every value after reload, deleted each of the 84 groups with one confirmation and verified all fields were empty after a second reload. Each save and confirmed deletion made one progress write.

This change does not recover overwritten text, alter startup when storage reads are denied, migrate data, or publish a release. The handoff and earlier hosted verification describe the pre-fix version.
