<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−18% … +13%) | 25.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (−2% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−8% … +29%) | 30.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−5% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −3% (−7 ms) (−5% … ±0%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−11% … +12%) | 20.9% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−6% … +8%) | 10.2% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/transactions/import/ofx2json.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b13eec4012e7b57bdab15815b3673a605a194409` at merge base `b13eec4`; PR: `dc34ccb96abf77c81e7e9f19b69c9fd28df9ddf1` at `dc34ccb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
