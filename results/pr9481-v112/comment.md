<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.Dwz-ayIw.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.Dwz-ayIw.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.Dwz-ayIw.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.Dwz-ayIw.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/columns.Dwz-ayIw.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/columns.Dwz-ayIw.chunk.js` | Not compressed |

…and 9 more in the raw results.

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+5 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+14 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−2% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (±0% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−12% … ±0%) | 11.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−5% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −2% (−18 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | TTFB | −6% (±0 ms) (−13% … +1%) | 17.4% |
| ✅ | reports | Main-thread CPU | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −5% (−4 ms) (−10% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/transactions/import/parse-file.ts`, `packages/loot-core/src/server/transactions/import/xlsx2csv.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c7fa6fdd05dc0a13c52aa373e61dacd6562ef891` at merge base `c7fa6fd`; PR: `6337daad43c52db82792db102196126f9a013b5c` at `6337daa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
