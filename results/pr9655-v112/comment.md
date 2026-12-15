<!-- pairrun -->
## pairrun · ⚠️ 14 warnings · ❔ 4 inconclusive · ✅ 17 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |

…and 15 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **reports · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/loot-core/src/platform/client/browser-preload/worker-bridge.ts:14` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>17 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−7 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−21% … +10%) | 25.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/platform/client/browser-server/coordinator.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4a8763eb1c7bc9d4efe332341c0dfff4f802b7f8` at merge base `4a8763e`; PR: `33a5e6b63520daead959d15f4a5c283dc023e82d` at `33a5e6b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
