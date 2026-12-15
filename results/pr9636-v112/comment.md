<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−16% … +6%) | 17.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+5 ms) (±0% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−5% … +25%) | 26.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−14% … +13%) | 24.0% |
| ✅ | reports | Main-thread CPU | −1% (−11 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−6% … +9%) | 17.3% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b302f794f73cc9c9b7318b0bd8b4fc820da08088` at merge base `b302f79`; PR: `bdc4c2185e76e634604d2c249992e7e6f2711d55` at `bdc4c21`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 52 s · raw samples: `result.json in the pairrun-results artifact`
</details>
