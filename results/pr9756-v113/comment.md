<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−10% … +4%) | 11.7% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −4% (−2 ms) (−8% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−6% … +13%) | 14.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −9% (−6 ms) (−15% … −4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−14 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−11% … +3%) | 12.5% |
| ✅ | reports | Main-thread CPU | −1% (−14 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−3 ms) (−10% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d9569b94b7c56667974ab34ac6d05d4608c9b45c` at merge base `d9569b9`; PR: `06194fdb31003dce3b5c4f7b8434ce02ecff10f6` at `06194fd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
