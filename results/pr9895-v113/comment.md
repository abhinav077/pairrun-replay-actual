<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +11% (±0 ms) (+2% … +25%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−9% … +4%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −4% (−3 ms) (−20% … +1%) | 21.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (±0% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−6% … +12%) | 13.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (−1 ms) (−10% … +6%) | 12.5% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | +1% (+13 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +4%) | 11.3% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/sync/index.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `891a9ef807e7550a435449aadd567009659a9e84` at merge base `891a9ef`; PR: `72c2eeaf60032633cfa49378a732f1f1e48704bd` at `72c2eea`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
