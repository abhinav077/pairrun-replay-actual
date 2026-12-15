<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.LBzLmgTO.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.LBzLmgTO.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.BhkMmSFM.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.BhkMmSFM.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.LBzLmgTO.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.LBzLmgTO.js` | Not compressed |

…and 30 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.BhkMmSFM.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.BhkMmSFM.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.DyEyNdaX.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/hooks/useResizeObserver.ts:29` *(likely)*
…and 10 more causes in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−11% … +10%) | 22.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+2 ms) (−2% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+16 ms) (±0% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (−2% … +6%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−14 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | +5% (±0 ms) (−8% … +18%) | 20.0% |
| ✅ | reports | Main-thread CPU | ±0% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `04eae7131bfcf1572fe7124642be9da0e1360c08` at merge base `04eae71`; PR: `c6369c309621d816bfaa2629705eb7355a96df8f` at `c6369c3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
