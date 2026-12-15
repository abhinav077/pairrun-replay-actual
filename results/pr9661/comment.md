<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.lOeGuKVL.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.lOeGuKVL.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.CLcjjLsm.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.CLcjjLsm.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.CQbbMvqF.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.CQbbMvqF.chunk.js` | Not compressed |

…and 38 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.:hash.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.:hash.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/wide.CQbbMvqF.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/wide.CQbbMvqF.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.eKHupXOn.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/TransactionList.:hash.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/TransactionList.:hash.chunk.js` → `packages/component-library/src/Tooltip.tsx:21` *(likely)*
…and 10 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−15% … +16%) | 19.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−8% … +7%) | 17.4% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−18% … +26%) | 56.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−5% … +8%) | 10.8% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+11 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−12% … +11%) | 17.0% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−3 ms) (−12% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `895f0bc8f7f43abc460da7b1fd9f10047a9854a3` at merge base `895f0bc`; PR: `d7fabcbf728351b40eb966ef2057494beac2419f` at `d7fabcb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
