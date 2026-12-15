<!-- pairrun -->
## pairrun · ⚠️ 18 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.C-okVccJ.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.C-okVccJ.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 19 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/wide.C-okVccJ.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/wide.C-okVccJ.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/wide.C-okVccJ.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/wide.C-okVccJ.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **reports · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **reports · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −7% (±0 ms) (−16% … +2%) | 15.3% |
| ✅ | budget-months | Main-thread CPU | +1% (+13 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−7% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+5 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | −2% (−33 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−3% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−13 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−8% … +8%) | 11.0% |
| ✅ | reports | Main-thread CPU | −1% (−19 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `952d48ff9d67ba807bfabd1545e88cc798441886` at merge base `952d48f`; PR: `0f9108e0a84a7f0e2b433820f75fc3fe36588d5b` at `0f9108e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 2 s · raw samples: `result.json in the pairrun-results artifact`
</details>
