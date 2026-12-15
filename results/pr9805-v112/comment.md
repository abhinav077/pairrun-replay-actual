<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−5% … +8%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+18 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−8% … +4%) | 10.4% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−9 ms) (−3% … −1%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−11% … +9%) | 19.6% |
| ✅ | all-accounts | Main-thread CPU | −1% (−34 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−2 ms) (−10% … +6%) | 13.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−9 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−6% … +10%) | 14.3% |
| ✅ | reports | Main-thread CPU | −1% (−23 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−4% … +9%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `27b24df5fbcf7785a03eca7bef521d6e5b568a93` at merge base `27b24df`; PR: `57ef0d7a20605077557285ca66c8fc9a79a6889f` at `57ef0d7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
