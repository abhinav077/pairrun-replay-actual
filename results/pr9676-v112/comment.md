<!-- pairrun -->
## pairrun · ⚠️ 19 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.igAaIgU_.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.igAaIgU_.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.Cnoxnhap.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.Cnoxnhap.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.igAaIgU_.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.igAaIgU_.chunk.js` | Not compressed |

…and 19 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **reports · open app** · New request `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | +3% (±0 ms) (−12% … +19%) | 31.9% |
| ✅ | budget-months | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−8% … +6%) | 11.4% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−8% … +26%) | 30.2% |
| ✅ | all-accounts | Main-thread CPU | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−6% … +7%) | 16.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−11% … +20%) | 37.3% |
| ✅ | reports | Main-thread CPU | +1% (+13 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+2 ms) (−1% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `654f51f78ca113f0ae547c74284067ac1130bc2d` at merge base `654f51f`; PR: `801130eb38737c4ef5611c44c7c530b547b4848f` at `801130e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
