<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−14% … +1%) | 14.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.2% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−12% … +13%) | 23.5% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+2 ms) (−3% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+8 ms) (±0% … +4%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−12% … +7%) | 19.6% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `80ed6c96ed1ee0560a4382a8ec17f73a488bc1fc` at merge base `80ed6c9`; PR: `02758471df7b73566212a8acc19c951b2dc85f20` at `0275847`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
