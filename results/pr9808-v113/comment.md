<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +11% (±0 ms) (−1% … +25%) | Inconclusive |
| ❔ | reports | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−5% … +18%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−12 ms) (−3% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−7% … +8%) | 12.3% |
| ✅ | budget-months | Main-thread CPU | −2% (−16 ms) (−3% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−6% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−7% … −1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−9% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `24d8a009ee7bc3ca8cff92bd954b3995c232f906` at merge base `24d8a00`; PR: `ceccfe5d0099e2c9c9b3cb0145865970a7e34939` at `ceccfe5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
