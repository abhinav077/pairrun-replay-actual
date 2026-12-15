<!-- pairrun -->
## pairrun · ⚠️ 18 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.DdBtK-gY.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.DdBtK-gY.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |

…and 17 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **reports · open app** · New request `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/MonthPicker.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:340` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (±0% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−14% … +14%) | 24.2% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−3% … +11%) | 14.1% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+5 ms) (±0% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−17% … +33%) | 39.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−5% … +4%) | 10.1% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| 🟢 | reports | TTFB | −21% (±0 ms) (−33% … −8%) | 25.8% |
| ✅ | reports | Main-thread CPU | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d9569b94b7c56667974ab34ac6d05d4608c9b45c` at merge base `d9569b9`; PR: `06194fdb31003dce3b5c4f7b8434ce02ecff10f6` at `06194fd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
