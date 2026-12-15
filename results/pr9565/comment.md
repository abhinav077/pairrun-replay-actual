<!-- pairrun -->
## pairrun · ⚠️ 22 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.DWlRELUi.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.DWlRELUi.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.DWlRELUi.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.DWlRELUi.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |

…and 23 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−6% … +12%) | 24.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +5% (+2 ms) (±0% … +11%) | 11.3% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−11% … +12%) | 19.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−2% … +9%) | 11.8% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−14% … +3%) | 28.1% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−11% … +8%) | 11.7% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c5cc177695f08f3e8da39c333846bfe0495d32d0` at merge base `c5cc177`; PR: `517b55d465b61b1ab39b7ea5e893aa9d248c1579` at `517b55d`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
