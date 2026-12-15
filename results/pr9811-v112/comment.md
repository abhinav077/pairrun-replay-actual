<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +8% (±0 ms) (+2% … +18%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−13% … +10%) | 16.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−10% … +3%) | 11.4% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−5% … +12%) | 23.9% |
| ✅ | all-accounts | Main-thread CPU | +1% (+13 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −5% (−4 ms) (−10% … −1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+5 ms) (±0% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−7% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/auth/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c3291cb5fa375244814616e370e8c13ab4414eb5` at merge base `c3291cb`; PR: `a9176472fda91a31c74ced829c31324a36cef4a8` at `a917647`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
