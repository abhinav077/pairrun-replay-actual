<!-- pairrun -->
## pairrun · ⚠️ 27 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.DCq_ZRUT.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.DCq_ZRUT.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.DvunLyzc.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.DvunLyzc.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BcepFumb.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BcepFumb.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.DCq_ZRUT.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.DCq_ZRUT.chunk.js` | Not compressed |

…and 33 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.DvunLyzc.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.DvunLyzc.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.DvunLyzc.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.DvunLyzc.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+13 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−12% … +7%) | 17.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−11% … +3%) | 13.1% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0d5edd0ca1dc407433d2f07fdc4d5ac7674350f6` at merge base `0d5edd0`; PR: `8f61828e2d2489dfb8103d3feab911b50b3c91ea` at `8f61828`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
