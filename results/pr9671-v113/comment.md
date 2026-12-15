<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−5% … +25%) | Inconclusive |
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +13% (±0 ms) (±0% … +33%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … ±0%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−7% … +6%) | 11.3% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−1 ms) (−8% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−12% … +22%) | 25.4% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−1 ms) (−7% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f0fa738ecc12a45f8da5b61f4d7e8853a143856e` at merge base `f0fa738`; PR: `af209a9637cfca5c1248eb9c415c006138d89960` at `af209a9`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
