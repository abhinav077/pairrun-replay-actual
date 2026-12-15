<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| 🟢 | budget-months | Server CPU | −9% (−6 ms) (−13% … −4%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−8% … +15%) | 44.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−31 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −5% (−3 ms) (−10% … −1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−6% … +11%) | 33.1% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −5% (−3 ms) (−11% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `32d8f09efdcc49967914e38a1eb4b1f04be86e29` at merge base `32d8f09`; PR: `424caff4f12bba8a60bddc3def80a2c84d944e6a` at `424caff`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 0 s · raw samples: `result.json in the pairrun-results artifact`
</details>
