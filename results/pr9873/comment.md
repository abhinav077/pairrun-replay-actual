<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.DmdKDlLY.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.DmdKDlLY.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.cNpvjcXs.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.cNpvjcXs.chunk.js` | Not compressed |

…and 41 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.QJibY-EA.chunk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:17` *(likely)*
…and 6 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−8% … +12%) | 22.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−3% … +12%) | 14.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−6% … +7%) | 10.4% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−5% … +17%) | 22.0% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−6% … +8%) | 10.6% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c76b7d8661ea737d04f7f18b4056cc78ef36d42a` at merge base `c76b7d8`; PR: `9942594bfc52046ae36ddca2ba96abf5be7421a8` at `9942594`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
