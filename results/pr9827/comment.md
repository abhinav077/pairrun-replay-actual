<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.CclfCSfn.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.CclfCSfn.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.BxSwNZac.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.BxSwNZac.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.BKKHtyPI.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.BKKHtyPI.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.DaMZOQom.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.DaMZOQom.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.CclfCSfn.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.CclfCSfn.chunk.js` | Not compressed |

…and 30 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−5 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−17% … +11%) | 21.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−4% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (±0% … +5%) | 10.2% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−15% … +22%) | 24.0% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `20ad3b448e4aeb3359cb541a5332b6344cf6fd38` at merge base `20ad3b4`; PR: `9cf115c75da2ee41cb3908f7f3a0413d1405817d` at `9cf115c`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 26 s · raw samples: `result.json in the pairrun-results artifact`
</details>
