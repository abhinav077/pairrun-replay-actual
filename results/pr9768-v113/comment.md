<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−12% … +5%) | 29.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−2 ms) (−8% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−9% … ±0%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+15 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−2% … +10%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9d8b87deb5a6c6ff7db980292f15962b632378b4` at merge base `9d8b87d`; PR: `9bb762056f026080658f17234a56ecb578af9f76` at `9bb7620`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 42 s · raw samples: `result.json in the pairrun-results artifact`
</details>
