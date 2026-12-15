<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−5% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−14% … +12%) | 22.5% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/budget/schedule-template.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `12ab09c203fe3fd662cc9f09990199297be42468` at merge base `12ab09c`; PR: `187a4507247586ba5917384e7cc7775240961990` at `187a450`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
