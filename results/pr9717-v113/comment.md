<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +15% (±0 ms) (+1% … +47%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−17% … +6%) | 20.4% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−9% … +1%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−5% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −14% (±0 ms) (−31% … +5%) | 36.6% |
| ✅ | all-accounts | Main-thread CPU | +1% (+16 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−1 ms) (−8% … +1%) | 10.3% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−7% … +4%) | 10.5% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4823ae6fdbbce280dd4b9700541c6b2208976618` at merge base `4823ae6`; PR: `118e0facb6157548cb9eea3db6d31749e76ae1ea` at `118e0fa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
