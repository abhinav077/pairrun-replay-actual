<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−2% … +43%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/Value.CDuDII_6.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/Value.CDuDII_6.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/Value.CDuDII_6.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−11% … +11%) | 34.4% |
| ✅ | budget-months | Main-thread CPU | +3% (+36 ms) (+2% … +3%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−4% … +7%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+6 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+13 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−7% … +6%) | 10.8% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | −9% (±0 ms) (−19% … +1%) | 17.2% |
| ✅ | reports | Main-thread CPU | +2% (+31 ms) (+2% … +3%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−6% … +2%) | 11.5% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/desktop-client/src/components/mobile/budget/ExpenseGroupListItem.tsx`, `packages/desktop-client/src/components/mobile/budget/GroupBudgetCell.tsx`, `packages/desktop-client/src/components/mobile/budget/IncomeGroup.tsx`, `packages/loot-core/src/server/budget/actions.ts`, `packages/loot-core/src/server/budget/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b63e148edb0e9ee469c4b4c594be8d05a0416baa` at merge base `b63e148`; PR: `b27d26fec4653999362db8fea1af676530f9f31f` at `b27d26f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 51 s · raw samples: `result.json in the pairrun-results artifact`
</details>
