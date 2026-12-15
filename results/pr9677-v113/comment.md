<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | +4% (±0 ms) (−5% … +9%) | 12.1% |
| ✅ | budget-months | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (−1% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+11 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −5% (±0 ms) (−21% … +10%) | 32.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−6% … +10%) | 13.8% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −7% (±0 ms) (−14% … ±0%) | 37.0% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−7% … +4%) | 12.1% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1763dd6e3cf458fc1368354c0dca03e9f22af7a7` at merge base `1763dd6`; PR: `ee28ecbe038bd11587db823d727707f76f68abe1` at `ee28ecb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
