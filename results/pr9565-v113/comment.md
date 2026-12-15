<!-- pairrun -->
## pairrun · ❔ 3 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−11% … +50%) | Inconclusive |
| ❔ | all-accounts | Server CPU | 40 ms | 44 ms | +4% (+1 ms) (−1% … +11%) | Inconclusive |
| ❔ | reports | Server CPU | 42 ms | 47 ms | +5% (+2 ms) (+1% … +11%) | Inconclusive |

ℹ️ LCP in "reports" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−2% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −9% (±0 ms) (−16% … +1%) | 15.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−11% … +13%) | 18.8% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c5cc177695f08f3e8da39c333846bfe0495d32d0` at merge base `c5cc177`; PR: `517b55d465b61b1ab39b7ea5e893aa9d248c1579` at `517b55d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
