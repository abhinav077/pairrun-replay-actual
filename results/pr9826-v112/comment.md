<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.BSgzFO-Z.chunk.js` | Not compressed |

…and 8 more in the raw results.

ℹ️ CLS in "reports" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−2% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | +10% (±0 ms) (−14% … +26%) | 33.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−13% … +23%) | 26.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−13% … +6%) | 15.5% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−11% … +15%) | 20.9% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−9% … +5%) | 11.4% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/platform/server/sqlite/index.ts`, `packages/loot-core/src/platform/server/sqlite/storage/config.ts`, `packages/loot-core/src/platform/server/sqlite/storage/errors.ts`, `packages/loot-core/src/platform/server/sqlite/storage/idb-memory.ts`, `packages/loot-core/src/server/budgetfiles/app.ts`, `packages/loot-core/src/server/storage/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `61881bdffa154041f9176a1b15fd5be4a046ff26` at merge base `61881bd`; PR: `85c9c22e3f3793e31b6cf8c6fda7da9fcb90692d` at `85c9c22`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
