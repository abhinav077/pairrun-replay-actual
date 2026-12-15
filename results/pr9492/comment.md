<!-- pairrun -->
## pairrun · ⚠️ 24 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.DYyGegVE.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.DYyGegVE.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.JQlqZEkA.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.JQlqZEkA.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.DYyGegVE.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.DYyGegVE.js` | Not compressed |

…and 27 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*
📍 **reports · create demo budget** · New request `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*
📍 **reports · create demo budget** · Not compressed `GET /static/js/TransactionList.:hash.chunk.js` → `packages/desktop-client/src/budget/mutations.ts:812` *(likely)*

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−8% … +5%) | 10.5% |
| ✅ | budget-months | Main-thread CPU | +3% (+31 ms) (+1% … +4%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−7% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−15% … −1%) | 14.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | Main-thread CPU | +2% (+21 ms) (+1% … +3%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (±0% … +8%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/desktop-client/src/components/mobile/budget/ExpenseGroupListItem.tsx`, `packages/desktop-client/src/components/mobile/budget/GroupBudgetCell.tsx`, `packages/desktop-client/src/components/mobile/budget/IncomeGroup.tsx`, `packages/loot-core/src/server/budget/actions.ts`, `packages/loot-core/src/server/budget/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `b63e148edb0e9ee469c4b4c594be8d05a0416baa` at merge base `b63e148`; PR: `b27d26fec4653999362db8fea1af676530f9f31f` at `b27d26f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 19 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
