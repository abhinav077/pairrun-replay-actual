<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +6% (±0 ms) (−4% … +19%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−16% … +5%) | 14.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−7% … +8%) | 10.9% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +9% (±0 ms) (+1% … +24%) | 24.7% |
| ✅ | all-accounts | Main-thread CPU | +1% (+19 ms) (±0% … +3%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−5% … +12%) | 14.1% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+3 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `25015afffd33a0285db88600d7f0ed4d0c50ce38` at merge base `25015af`; PR: `6cc8261245c7b0f3c7dcb20c37ec77d4492fc0af` at `6cc8261`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
