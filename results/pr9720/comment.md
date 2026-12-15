<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−15 ms) (−3% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−12% … +3%) | 13.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−16 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −6% (−4 ms) (−11% … +4%) | 13.5% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −2% (−20 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−12% … +10%) | 19.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−5% … +10%) | 10.4% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +2% (+23 ms) (+1% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | +2% (+7 ms) (−1% … +4%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−7% … +13%) | 13.7% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+2 ms) (−6% … +9%) | 13.1% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `70e2d7357fa39ba79c5c4ab732dc7fc7ae8fb727` at merge base `70e2d73`; PR: `16f138a0d26f982257f1779a3a8d136e02ccde71` at `16f138a`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 0 s · raw samples: `result.json in the pairrun-results artifact`
</details>
