<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ LCP in "budget-months" fell with run order on base only (τ −0.60), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "budget-months" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−12% … +8%) | 16.4% |
| ✅ | budget-months | Main-thread CPU | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−1% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−8% … +9%) | 18.2% |
| ✅ | all-accounts | Main-thread CPU | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−5% … +7%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/api-automations.ts`, `packages/loot-core/src/server/api.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `14fd70e2bf325b1a876970cf1265956d06c18db0` at merge base `14fd70e`; PR: `27b92cd62e25931fe56003b8b5a779bcbd2f04e8` at `27b92cd`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 42 s · raw samples: `result.json in the pairrun-results artifact`
</details>
