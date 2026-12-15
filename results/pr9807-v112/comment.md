<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +2% (±0 ms) (−6% … +15%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−14% … +22%) | 31.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −8% (−7 ms) (−13% … −2%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−11 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+13 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | TTFB | −15% (±0 ms) (−22% … −5%) | 16.8% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−3 ms) (−14% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c6811a3820834f4e58c13dbd390dec1214c292e6` at merge base `c6811a3`; PR: `e1662176b506e2cd6168efbf5dccb47cf0bf7ebd` at `e166217`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
