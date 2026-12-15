<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +8% (±0 ms) (−7% … +16%) | 25.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−6% … +8%) | 10.2% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−10% … +9%) | 20.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (−4% … +10%) | 11.6% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−6% … +15%) | 15.5% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−5% … +9%) | 11.6% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/budget/actions.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9e1c11b26bf6879c11c8ca1b23cb6ab4b9eefaf4` at merge base `9e1c11b`; PR: `aea75ee69cfcfea8d252b4774b4bc003b558a858` at `aea75ee`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
