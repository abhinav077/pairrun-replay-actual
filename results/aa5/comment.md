<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +18% (±0 ms) (−2% … +45%) | Inconclusive |
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +7% (±0 ms) (−8% … +28%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−15% … +27%) | 41.0% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−1% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0be42e5d3cb947cd59472f48f54a9078484eaeb8` at merge base `0be42e5`; PR: `0be42e5d3cb947cd59472f48f54a9078484eaeb8` at `0be42e5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
