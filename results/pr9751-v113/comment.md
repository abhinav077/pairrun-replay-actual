<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−11 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−5 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−13% … +11%) | 27.3% |
| ✅ | budget-months | Main-thread CPU | −1% (−13 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−3% … +9%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+5 ms) (±0% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−5% … +17%) | 20.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−5% … +9%) | 11.3% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | −4% (±0 ms) (−10% … +4%) | 22.5% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−6% … +7%) | 11.5% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b3a24ece8e6262d43825bc6118e319d9252ee8f6` at merge base `b3a24ec`; PR: `49c2e40632619d9227b8a86e3e12c987249e245d` at `49c2e40`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
