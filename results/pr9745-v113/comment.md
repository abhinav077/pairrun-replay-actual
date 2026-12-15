<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +3% (±0 ms) (−9% … +36%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −12% (±0 ms) (−22% … +3%) | 41.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (−2% … +8%) | 11.1% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | −4% (±0 ms) (−19% … +16%) | 29.9% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−6% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `36213472e2c1f6a204677328f9989d20e38104a2` at merge base `3621347`; PR: `47b46ca3e88fe1269838a68643ea4050b4f60115` at `47b46ca`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
