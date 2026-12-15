<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.BZtydIhB.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.BZtydIhB.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CUzbeVdx.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CUzbeVdx.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.RBetfUBC.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.RBetfUBC.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |

…and 38 more in the raw results.

ℹ️ FCP in "reports" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−9% … +11%) | 13.6% |
| ✅ | budget-months | Main-thread CPU | +1% (+9 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−9% … +3%) | 12.8% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +2% (+19 ms) (+1% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (±0% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−12% … +5%) | 16.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (−1 ms) (−9% … +3%) | 10.6% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−10% … +11%) | 19.5% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−6% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/api-automations.ts`, `packages/loot-core/src/server/api.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `14fd70e2bf325b1a876970cf1265956d06c18db0` at merge base `14fd70e`; PR: `27b92cd62e25931fe56003b8b5a779bcbd2f04e8` at `27b92cd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
