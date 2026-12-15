<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ LCP in "reports" fell with run order on base only (τ −0.53), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−20% … +20%) | 30.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−11% … +18%) | 21.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−14% … ±0%) | 13.2% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−5% … +2%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−12% … +18%) | 29.9% |
| ✅ | reports | Main-thread CPU | +1% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−7% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c72f376fcc2e096904fb06173f8912a42d634a02` at merge base `c72f376`; PR: `6ffd2c713ecf6187c7e0c2e0836e76e2400f5ea0` at `6ffd2c7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
