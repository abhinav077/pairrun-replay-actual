<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−17% … +9%) | 21.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−9% … +7%) | 13.9% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +3% (+9 ms) (−2% … +6%) | 10.0% |
| ✅ | all-accounts | TTFB | +4% (±0 ms) (−8% … +22%) | 28.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−22% … +14%) | 37.9% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−6% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b7eb188dd257430b5e0cef1928cad9bea301afe8` at merge base `b7eb188`; PR: `86a6de3c62b91ec6eaa821f24592485340b5e0b3` at `86a6de3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
