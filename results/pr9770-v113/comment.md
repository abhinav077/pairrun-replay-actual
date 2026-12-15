<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−2% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | +4% (±0 ms) (−11% … +23%) | 37.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (−1% … +9%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −2% (−16 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−14% … +13%) | 21.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−4% … +10%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−10% … +8%) | 16.3% |
| ✅ | reports | Main-thread CPU | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (±0% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1d5fa25298c458389a1fc346c4b416b94b5d9fec` at merge base `1d5fa25`; PR: `cab9c742942464203eab6b5758bb2082a2842d30` at `cab9c74`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 2 s · raw samples: `result.json in the pairrun-results artifact`
</details>
