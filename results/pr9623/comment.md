<!-- pairrun -->
## pairrun · ⚠️ 30 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DgZzd_by.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DgZzd_by.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.Cpag-dRB.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.Cpag-dRB.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.zHWjKPwe.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.zHWjKPwe.chunk.js` | Not compressed |

…and 35 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.DgZzd_by.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.DgZzd_by.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.DgZzd_by.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.DgZzd_by.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.BOMuhKCa.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −9% (±0 ms) (−19% … +5%) | 23.4% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (±0% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−17% … +12%) | 22.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−7% … +6%) | 12.8% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+3 ms) (−4% … +4%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−13% … +17%) | 22.9% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−3% … +10%) | 12.7% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1db97c0992762193e616f3fbbb3f7ca28b30a003` at merge base `1db97c0`; PR: `a4d90126d285403d5bff790f28b3e7d2e967dcb5` at `a4d9012`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
