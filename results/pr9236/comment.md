<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |

…and 8 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*
📍 **reports · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/loot-core/src/shared/formulas/customFunctions.ts:646` *(likely)*

ℹ️ LCP in "budget-months" rose with run order on base only (τ +0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ FCP in "budget-months" rose with run order on base only (τ +0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "all-accounts" rose with run order on base only (τ +0.62), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "reports" rose with run order on PR only (τ +0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "reports" rose with run order on PR only (τ +0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−15% … ±0%) | 12.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−5% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−8% … +10%) | 28.5% |
| ✅ | all-accounts | Main-thread CPU | +1% (+14 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−7% … +11%) | 12.9% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/formula/formulaCatalog.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `08ff5701a61d4863e2d7af84044ca0988074e803` at merge base `08ff570`; PR: `69013e5e35790a18f1c71cb704398fae7f25d582` at `69013e5`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 53 s · raw samples: `result.json in the pairrun-results artifact`
</details>
