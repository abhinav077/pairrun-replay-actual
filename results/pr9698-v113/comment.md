<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+12 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+6 ms) (+1% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−14% … +8%) | 16.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−2% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−4% … −1%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−19% … +16%) | 32.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−5% … +6%) | 13.6% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−12% … +24%) | 29.6% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−4% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a68c0e6c43f0552d7800f30b530dfe005a2df44f` at merge base `a68c0e6`; PR: `b412a8be63419024ba1a6a75116391740a81bbbf` at `b412a8b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 58 s · raw samples: `result.json in the pairrun-results artifact`
</details>
