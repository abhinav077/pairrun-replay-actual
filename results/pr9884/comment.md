<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BqlaH-ww.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BqlaH-ww.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.DSJ-BaMH.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.DSJ-BaMH.chunk.js` | Not compressed |

…and 38 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.BqlaH-ww.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.BqlaH-ww.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.BqlaH-ww.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.BqlaH-ww.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/util/haptics.ts:8` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−10% … +8%) | 13.7% |
| ✅ | budget-months | Main-thread CPU | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−6% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−5% … +17%) | 23.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−8 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | +8% (±0 ms) (±0% … +15%) | 23.7% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−6% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/ActionableGridListItem.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `55edcaf2040bd9bfa8427a4674c705acc353c018` at merge base `55edcaf`; PR: `f4d9be1829ac62cbfe511717343d1210ac94f750` at `f4d9be1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
