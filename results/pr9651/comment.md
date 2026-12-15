<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ❔ 3 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CunsLXxG.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CunsLXxG.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BPsBQdWa.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BPsBQdWa.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.CgwOsweM.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.CgwOsweM.chunk.js` | Not compressed |

…and 41 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−2% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−16% … +16%) | 29.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (−1% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+1 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−19% … +24%) | 35.4% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (−2% … +9%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c72f376fcc2e096904fb06173f8912a42d634a02` at merge base `c72f376`; PR: `6ffd2c713ecf6187c7e0c2e0836e76e2400f5ea0` at `6ffd2c7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 35 s · raw samples: `result.json in the pairrun-results artifact`
</details>
