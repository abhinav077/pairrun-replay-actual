<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | Server CPU | 41 ms | 46 ms | +6% (+3 ms) (+2% … +12%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−17% … +16%) | 24.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +5% (+2 ms) (±0% … +10%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−21% … +20%) | 38.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−4% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−13% … +28%) | 30.5% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `068834b9c495a7afdfac8e749db1a34f52bc4060` at merge base `068834b`; PR: `89df8a13c74f8b38118f3fbb791aadfdc08bc68c` at `89df8a1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
