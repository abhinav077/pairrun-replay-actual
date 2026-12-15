<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−4% … +38%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+6 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +3% (±0 ms) (−21% … +14%) | 28.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−7% … +3%) | 15.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−2 ms) (−19% … ±0%) | 13.6% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−4% … +3%) | 10.0% |
| ✅ | reports | TTFB | +7% (±0 ms) (−4% … +17%) | 18.6% |
| ✅ | reports | Main-thread CPU | +1% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−3 ms) (−12% … −2%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/api.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a6573f457fcab0ab39e38d0d503017bf14ba3207` at merge base `a6573f4`; PR: `670cd3839e038d191d3d0c7e46384413e9e59690` at `670cd38`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
