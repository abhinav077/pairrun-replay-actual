<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−13% … +7%) | 16.4% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−7% … +1%) | 11.8% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−5 ms) (−4% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−9% … +10%) | 13.6% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−6% … +11%) | 15.5% |
| ✅ | reports | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−7% … +5%) | 11.2% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/platform/server/sqlite/index.ts`, `packages/loot-core/src/platform/server/sqlite/storage/config.ts`, `packages/loot-core/src/platform/server/sqlite/storage/errors.ts`, `packages/loot-core/src/platform/server/sqlite/storage/idb-memory.ts`, `packages/loot-core/src/server/budgetfiles/app.ts`, `packages/loot-core/src/server/storage/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `61881bdffa154041f9176a1b15fd5be4a046ff26` at merge base `61881bd`; PR: `85c9c22e3f3793e31b6cf8c6fda7da9fcb90692d` at `85c9c22`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
