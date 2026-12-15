<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | Server CPU | 74 ms | 77 ms | +3% (+3 ms) (−3% … +10%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−10% … +5%) | 13.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−8 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−7% … +6%) | 12.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+14 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−11% … +17%) | 24.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+3 ms) (±0% … +9%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−15% … +11%) | 19.4% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0be42e5d3cb947cd59472f48f54a9078484eaeb8` at merge base `0be42e5`; PR: `0be42e5d3cb947cd59472f48f54a9078484eaeb8` at `0be42e5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
