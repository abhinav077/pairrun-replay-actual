<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−19% … +7%) | 27.6% |
| ✅ | budget-months | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−6% … +7%) | 15.3% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −10% (±0 ms) (−23% … +2%) | 23.6% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−8 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−13% … +2%) | 13.7% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −2% (−23 ms) (−4% … −1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−8% … +21%) | 22.4% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−7% … +2%) | 11.4% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ef071901610a8744a1a9ec37a9f0a9bffeee33f1` at merge base `ef07190`; PR: `ca2729978b64610d50f6f51c5a148ad805c0c6f5` at `ca27299`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
