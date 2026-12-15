<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 1 ms | 2 ms | +20% (±0 ms) (+3% … +34%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −8% (±0 ms) (−22% … +4%) | 22.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−1 ms) (−5% … ±0%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+6 ms) (−1% … +6%) | 10.0% |
| ✅ | reports | TTFB | −11% (±0 ms) (−26% … +5%) | 28.8% |
| ✅ | reports | Main-thread CPU | +1% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c76b7d8661ea737d04f7f18b4056cc78ef36d42a` at merge base `c76b7d8`; PR: `9942594bfc52046ae36ddca2ba96abf5be7421a8` at `9942594`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
