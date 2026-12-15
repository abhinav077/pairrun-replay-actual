<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−2% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−14% … +25%) | 44.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−9% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−14% … +26%) | 29.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−1% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−13% … +8%) | 25.2% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e9ba174dbbb9924e565f9850acc60387d49796cd` at merge base `e9ba174`; PR: `37cc89d16fb49155de3329e98c5f5c35f18121d1` at `37cc89d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 39 s · raw samples: `result.json in the pairrun-results artifact`
</details>
