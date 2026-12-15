<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | Server CPU | 67 ms | 74 ms | +5% (+3 ms) (−1% … +12%) | Inconclusive |

ℹ️ FCP in "budget-months" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "reports" fell with run order on base only (τ −0.62), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (±0% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−8% … +9%) | 12.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−6% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−13% … +12%) | 23.3% |
| ✅ | all-accounts | Main-thread CPU | −1% (−12 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−7% … +18%) | 19.5% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−6% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `41a7f361bc44a7b31f3ecc1ae810741a61f9b72f` at merge base `41a7f36`; PR: `ab38dd3fcac168a31f1de6492f9fde620d3d4fe4` at `ab38dd3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 58 s · raw samples: `result.json in the pairrun-results artifact`
</details>
