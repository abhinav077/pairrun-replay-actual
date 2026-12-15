<!-- pairrun -->
## pairrun · ❔ 4 inconclusive · ✅ 17 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | TTFB | 1 ms | 1 ms | +8% (±0 ms) (−5% … +22%) | Inconclusive |
| ❔ | budget-months | Server CPU | 46 ms | 49 ms | +5% (+2 ms) (+1% … +13%) | Inconclusive |
| ❔ | all-accounts | TTFB | 1 ms | 2 ms | +19% (±0 ms) (−1% … +48%) | Inconclusive |
| ❔ | all-accounts | Server CPU | 48 ms | 52 ms | +6% (+3 ms) (−1% … +15%) | Inconclusive |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>17 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +4% (+11 ms) (+2% … +6%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+12 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−16% … +24%) | 34.6% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/loot-core/src/server/api.ts`, `packages/loot-core/src/server/budget/app.ts`, `packages/loot-core/src/server/budget/cleanup-groups.ts`, `packages/loot-core/src/server/budget/cleanup-template-notes.ts`, `packages/loot-core/src/server/budget/cleanup-template.ts`, `packages/loot-core/src/server/budget/goal-template.ts`, `packages/loot-core/src/server/budget/statements.ts`, `packages/loot-core/src/server/budget/template-migration.ts`, `packages/loot-core/src/server/budget/template-notes.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4b70cb0e3a2fae310b378896886301ada887671a` at merge base `4b70cb0`; PR: `3d1d8b7e49d655fab745db336dd8c21371b3ecdf` at `3d1d8b7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
