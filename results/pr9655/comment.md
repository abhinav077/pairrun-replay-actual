<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.BeStFTeL.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.BeStFTeL.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.DUpZh-66.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.DUpZh-66.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.CNS-bCji.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.CNS-bCji.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.BeStFTeL.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.BeStFTeL.js` | Not compressed |

…and 29 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **reports · open app** · New request `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/index.BeStFTeL.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*

ℹ️ LCP in "all-accounts" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "reports" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−12% … +8%) | 19.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−7% … +3%) | 10.6% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−20% … +13%) | 50.3% |
| ✅ | all-accounts | Main-thread CPU | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −4% (±0 ms) (−16% … +14%) | 25.9% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−7% … +7%) | 15.1% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/platform/client/browser-server/coordinator.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4a8763eb1c7bc9d4efe332341c0dfff4f802b7f8` at merge base `4a8763e`; PR: `33a5e6b63520daead959d15f4a5c283dc023e82d` at `33a5e6b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
