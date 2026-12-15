<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | Server CPU | 48 ms | 56 ms | +7% (+3 ms) (+3% … +23%) | Inconclusive |
| ❔ | all-accounts | Server CPU | 51 ms | 52 ms | +5% (+3 ms) (+1% … +11%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−10% … +2%) | 11.9% |
| ✅ | budget-months | Main-thread CPU | +2% (+30 ms) (+2% … +3%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−10% … +9%) | 15.7% |
| ✅ | all-accounts | Main-thread CPU | +2% (+37 ms) (+1% … +3%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | −7% (±0 ms) (−14% … +1%) | 11.8% |
| ✅ | reports | Main-thread CPU | +2% (+28 ms) (+1% … +3%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (−1% … +10%) | 11.8% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/desktop-client/src/components/mobile/budget/ExpenseGroupListItem.tsx`, `packages/desktop-client/src/components/mobile/budget/GroupBudgetCell.tsx`, `packages/desktop-client/src/components/mobile/budget/IncomeGroup.tsx`, `packages/loot-core/src/server/budget/actions.ts`, `packages/loot-core/src/server/budget/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b63e148edb0e9ee469c4b4c594be8d05a0416baa` at merge base `b63e148`; PR: `b27d26fec4653999362db8fea1af676530f9f31f` at `b27d26f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
