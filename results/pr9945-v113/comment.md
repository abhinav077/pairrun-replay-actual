<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | Server CPU | 50 ms | 53 ms | +4% (+2 ms) (−1% … +23%) | Inconclusive |
| ❔ | all-accounts | Server CPU | 49 ms | 52 ms | +3% (+1 ms) (−7% … +15%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−14% … +11%) | 19.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (−1% … +6%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−12% … +15%) | 19.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+5 ms) (±0% … +4%) | 10.0% |
| ✅ | reports | TTFB | +9% (±0 ms) (−11% … +30%) | 30.6% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+3 ms) (−1% … +10%) | 12.5% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/rules/rule.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2791e1950eda32c548b74656a6af0f542802cd67` at merge base `2791e19`; PR: `35664ce1f9d5fd25bf939d884b311904fed9c309` at `35664ce`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
