<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−5% … +8%) | 16.2% |
| ✅ | budget-months | Main-thread CPU | −1% (−10 ms) (−3% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +3% (+23 ms) (+1% … +4%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−13% … +27%) | 32.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−13 ms) (−4% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | TTFB | −14% (±0 ms) (−26% … −7%) | 28.3% |
| ✅ | reports | Main-thread CPU | −1% (−9 ms) (−5% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−10% … +6%) | 13.8% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `dbedc5bfa1ca549356da81c5783d5299f713d830` at merge base `dbedc5b`; PR: `26034b19cb7da7c4e47c02076f84504e4e478e66` at `26034b1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
