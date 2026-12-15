<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +8% (±0 ms) (±0% … +22%) | Inconclusive |
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +1% (±0 ms) (−7% … +23%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −7% (−6 ms) (−12% … −3%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −5% (−4 ms) (−13% … +1%) | 11.4% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +2% (+21 ms) (+1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−8% … +5%) | 11.8% |
| ✅ | reports | Main-thread CPU | +1% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −5% (−4 ms) (−9% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `52ccacdfe3394ecb6426af40dd28a986d544a374` at merge base `52ccacd`; PR: `79394f06f89073ed530fba91ecd917633f4f017b` at `79394f0`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
