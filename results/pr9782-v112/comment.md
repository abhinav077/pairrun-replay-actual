<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 1 ms | 2 ms | +9% (±0 ms) (−4% … +40%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−17% … +20%) | 29.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (−1% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−6% … +7%) | 11.5% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−9% … +16%) | 25.3% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +7%) | 11.7% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `47d339c04ec422740dbbdbc6d51df1fa16d493fb` at merge base `47d339c`; PR: `312c8e8871dffea334e13f19674b611bd9a38591` at `312c8e8`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
