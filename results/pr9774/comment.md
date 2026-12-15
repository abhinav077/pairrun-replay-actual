<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −13% (±0 ms) (−25% … +3%) | 25.8% |
| ✅ | budget-months | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −4% (−1 ms) (−8% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−12% … +10%) | 21.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−19% … +18%) | 39.5% |
| ✅ | reports | Main-thread CPU | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−7% … +5%) | 12.4% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/sync.ts`, `packages/loot-core/src/server/aql/schema/executors.ts`, `packages/loot-core/src/server/budget/actions.ts`, `packages/loot-core/src/server/budget/app.ts`, `packages/loot-core/src/server/db/index.ts`, `packages/loot-core/src/server/models.ts`, `packages/loot-core/src/server/tools/app.ts`, `packages/loot-core/src/server/transactions/merge.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9350b7a15bda2fa344843b71db9c5e6f888832a5` at merge base `9350b7a`; PR: `1dc78c6355c0a299019f93ed865d44d0ba18be00` at `1dc78c6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
