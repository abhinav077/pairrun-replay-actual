<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−16% … +10%) | 19.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −3% (−10 ms) (−5% … −1%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−17% … +14%) | 26.6% |
| ✅ | all-accounts | Main-thread CPU | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−1 ms) (−7% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−10% … +16%) | 18.3% |
| ✅ | reports | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `895f0bc8f7f43abc460da7b1fd9f10047a9854a3` at merge base `895f0bc`; PR: `d7fabcbf728351b40eb966ef2057494beac2419f` at `d7fabcb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
