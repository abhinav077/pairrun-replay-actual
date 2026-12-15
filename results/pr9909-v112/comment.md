<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.TsDRw-nS.chunk.js` | Not compressed |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.:hash.chunk.js` | Removed request |
| ℹ️ | reports · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.:hash.chunk.js` | Removed request |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−8 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−14% … +3%) | 14.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−4% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+13 ms) (−1% … +4%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+6 ms) (±0% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +4% (±0 ms) (−11% … +16%) | 23.8% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +2% (+18 ms) (±0% … +4%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +5% (+15 ms) (±0% … +9%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−6% … +13%) | 16.4% |
| ✅ | reports | Main-thread CPU | +1% (+11 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6973P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0a54221289c7383742136526744f0f020e3ba09d` at merge base `0a54221`; PR: `7835f98c351fc50cbe3d7b092982a8c4a2b3f7d7` at `7835f98`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
