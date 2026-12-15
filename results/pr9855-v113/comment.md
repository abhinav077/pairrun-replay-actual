<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ LCP in "reports" fell with run order on base only (τ −0.57), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−5 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−19% … +8%) | 28.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−2% … +6%) | 11.1% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | −3% (−8 ms) (−6% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | −10% (±0 ms) (−28% … +12%) | 40.9% |
| ✅ | all-accounts | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+2 ms) (−2% … +9%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | TTFB | +5% (±0 ms) (−10% … +20%) | 27.7% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−9% … +5%) | 12.3% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3357b8c480744c46d7baee417db4093d4f3454d8` at merge base `3357b8c`; PR: `ce3479664d2c6751b74d12c9a3dea76e1ab459fe` at `ce34796`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
