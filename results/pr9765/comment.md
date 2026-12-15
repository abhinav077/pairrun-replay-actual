<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +7% (±0 ms) (−7% … +34%) | Inconclusive |
| ❔ | reports | TTFB | 1 ms | 2 ms | +11% (±0 ms) (−4% … +32%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −3% (−8 ms) (−6% … −1%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−20% … +6%) | 22.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−7 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +3% (+7 ms) (−1% … +6%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3a28e3b9a152d9eebb7e0bcea587b606431f2a72` at merge base `3a28e3b`; PR: `57afac33a0aef4503f7942ad10cb43500e26cce1` at `57afac3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
