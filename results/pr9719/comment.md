<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +9% (±0 ms) (−1% … +18%) | Inconclusive |

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +3% (+8 ms) (±0% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−20% … +3%) | 31.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−2 ms) (−9% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −7% (±0 ms) (−28% … ±0%) | 50.4% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−2 ms) (−10% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `07379fbac009e3417e539afe8e1d908ab46aa7d1` at merge base `07379fb`; PR: `9d7245a344f5d600aea281026051efcfe8f513a2` at `9d7245a`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
