<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +9% (±0 ms) (±0% … +18%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+9 ms) (±0% … +6%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −6% (−4 ms) (−12% … +1%) | 10.4% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−11 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −8% (±0 ms) (−15% … −2%) | 10.6% |
| ✅ | all-accounts | Main-thread CPU | −1% (−26 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−2 ms) (−9% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−5% … +9%) | 14.6% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−7% … +6%) | 11.1% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/forecast/app.ts`, `packages/loot-core/src/server/forecast/forecast-accounts.ts`, `packages/loot-core/src/server/transactions/transaction-rules.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5e913dc996d224bee455bfe91f0f20c054575c0b` at merge base `5e913dc`; PR: `cad84dc6ef7528212a5ccd5b2b54aa4ebf1b72f6` at `cad84dc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 34 s · raw samples: `result.json in the pairrun-results artifact`
</details>
