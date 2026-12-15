<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−7% … +7%) | 11.4% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −6% (−4 ms) (−11% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−17 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−16% … +8%) | 30.2% |
| ✅ | all-accounts | Main-thread CPU | −1% (−21 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−2 ms) (−8% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−10% … +15%) | 26.0% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −5% (−4 ms) (−10% … +2%) | 10.9% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ed0381a539d0a15796223bc20012cd3f9a31d2e1` at merge base `ed0381a`; PR: `910662cfbf874c7c548cb818d5998ed1e1bddc67` at `910662c`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
