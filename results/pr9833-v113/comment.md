<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 1 ms | 1 ms | +12% (±0 ms) (−1% … +26%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−14% … +15%) | 23.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (±0% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−11% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−14% … +14%) | 20.0% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d47b9e796c8c187b7861647ce33d0ddaad43e2f6` at merge base `d47b9e7`; PR: `318a37787406e0d915a8fbe80a8f3c4318ba4952` at `318a377`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 27 s · raw samples: `result.json in the pairrun-results artifact`
</details>
