<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | Server CPU | 56 ms | 62 ms | +2% (+1 ms) (−2% … +13%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +3% (±0 ms) (−6% … +12%) | 14.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +6% (±0 ms) (−3% … +25%) | 24.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2e0102fafcba76b6c8d681d764168b32eb2d0ff7` at merge base `2e0102f`; PR: `a9a7d99188c3805d9df06a03ce275b153688d148` at `a9a7d99`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
