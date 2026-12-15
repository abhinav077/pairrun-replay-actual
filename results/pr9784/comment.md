<!-- pairrun -->
## pairrun · ⚠️ 18 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.DpWdxAgF.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.DpWdxAgF.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DpxrKjHS.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DpxrKjHS.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.bbscNCMU.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.bbscNCMU.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.DpWdxAgF.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.DpWdxAgF.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.DpxrKjHS.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.DpxrKjHS.chunk.js` | Not compressed |

…and 17 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−1% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−6% … +11%) | 12.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (−1 ms) (−5% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−12% … +2%) | 11.1% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−6% … +8%) | 11.8% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `16cf314519bd30424381e030405bdc0b13a2d7a2` at merge base `16cf314`; PR: `318ee29760084666d3aba1a561ae986cf133fe29` at `318ee29`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
