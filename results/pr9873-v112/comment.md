<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/ReportRouter.QXQMNjK_.chunk.js` | New request |
| ⚠️ | reports · open reports | Compression | not requested | not compressed | `GET /static/js/ReportRouter.QXQMNjK_.chunk.js` | Not compressed |
| ❔ | reports | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−9% … +24%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/TransactionEdit.CfhlAU_7.chunk.js` | Removed request |

…and 3 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **reports · open reports** · New request `GET /static/js/ReportRouter.QXQMNjK_.chunk.js` → `packages/desktop-client/src/components/reports/Overview.tsx:646` *(likely)*
📍 **reports · open reports** · Not compressed `GET /static/js/ReportRouter.QXQMNjK_.chunk.js` → `packages/desktop-client/src/components/reports/Overview.tsx:646` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−16% … +10%) | 18.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +9% (±0 ms) (−10% … +24%) | 28.8% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−2% … +8%) | 10.4% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | +1% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c76b7d8661ea737d04f7f18b4056cc78ef36d42a` at merge base `c76b7d8`; PR: `9942594bfc52046ae36ddca2ba96abf5be7421a8` at `9942594`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
