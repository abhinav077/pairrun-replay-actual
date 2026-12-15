<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | reports | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−5% … +18%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−2% … +7%) | 11.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−8% … +24%) | 31.7% |
| ✅ | all-accounts | Main-thread CPU | −1% (−13 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−10% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−7 ms) (−5% … ±0%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/transactions/import/parse-file.ts`, `packages/loot-core/src/server/transactions/import/xlsx2csv.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c7fa6fdd05dc0a13c52aa373e61dacd6562ef891` at merge base `c7fa6fd`; PR: `6337daad43c52db82792db102196126f9a013b5c` at `6337daa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
