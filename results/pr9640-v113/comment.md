<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−7% … +12%) | 23.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −9% (−5 ms) (−18% … −1%) | 12.4% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−20% … +1%) | 30.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−8 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −6% (−3 ms) (−13% … +3%) | 12.7% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−7 ms) (−4% … ±0%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−9% … +6%) | 15.8% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −5% (−3 ms) (−10% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ea060dcbd25d00c43fff1c0acfc692517b1a9cc5` at merge base `ea060dc`; PR: `06e627e0bcc4de0118dbec1ee05ff5b5297d4152` at `06e627e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
