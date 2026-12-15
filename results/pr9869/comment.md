<!-- pairrun -->
## pairrun · ⚠️ 28 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.ncgv-jxb.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.ncgv-jxb.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.BQxQQfSC.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.BQxQQfSC.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.Cmh-TPTA.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.Cmh-TPTA.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.CLM_Jlyk.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.CLM_Jlyk.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.ncgv-jxb.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.ncgv-jxb.js` | Not compressed |

…and 33 more in the raw results.

ℹ️ LCP in "budget-months" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "budget-months" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "reports" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −3% (−8 ms) (−5% … ±0%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−8% … +8%) | 12.3% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−14% … +21%) | 34.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−7 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−2 ms) (−9% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−12% … +19%) | 25.3% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−7% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/schedules/MobileScheduleEditPage.tsx`, `packages/loot-core/src/server/aql/compiler.ts`, `packages/loot-core/src/server/forecast/forecast-filters.ts`, `packages/loot-core/src/server/transactions/transaction-rules.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eae8b11cbd45e6a59e570b4b4325bb2e201874a0` at merge base `eae8b11`; PR: `1f2d6f379ea3db1390716ec05315505768e7cd0b` at `1f2d6f3`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 30 s · raw samples: `result.json in the pairrun-results artifact`
</details>
