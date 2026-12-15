<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | Server CPU | 47 ms | 49 ms | +4% (+2 ms) (−3% … +11%) | Inconclusive |
| ❔ | reports | TTFB | 1 ms | 2 ms | +5% (±0 ms) (−3% … +13%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−7% … +11%) | 13.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −7% (−3 ms) (−14% … +1%) | 12.2% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−5% … +17%) | 16.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−14 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−10% … +4%) | 13.4% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ed8f934d61ac06d7ab4be8eea71a8eee547b42ba` at merge base `ed8f934`; PR: `740f2a5ab014c9b27d08129e90984129108dfe34` at `740f2a5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
