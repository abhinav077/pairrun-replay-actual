<!-- pairrun -->
## pairrun · ✅ 21 passed

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "reports" rose with run order on base only (τ +0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−8% … +8%) | 20.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+2 ms) (+1% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−11% … +14%) | 19.2% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/encryption/app.ts`, `packages/loot-core/src/server/encryption/encryption-internals.ts`, `packages/loot-core/src/server/encryption/index.ts`, `packages/loot-core/src/server/encryption/kdf.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cc6a0b05a68a5cfbd5e62337dcb4e00511499e46` at merge base `cc6a0b0`; PR: `e9e3e50e00c39dc65ad7795ef534e56d20d37b0a` at `e9e3e50`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
