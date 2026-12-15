<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +20% (±0 ms) (+8% … +61%) | Inconclusive |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | Removed request |
| ℹ️ | reports · create demo budget | Requests | 1× | 0× | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | Removed request |

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−7% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−12% … +22%) | 40.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−2% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−13 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | −9% (±0 ms) (−20% … +2%) | 20.3% |
| ✅ | reports | Main-thread CPU | −1% (−6 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−6% … +6%) | 13.4% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1b39a0ab14d2b99bc7747cd0a0de09309f37bfcb` at merge base `1b39a0a`; PR: `e74d5836ca0ab7d619c251b6ab35187360de6509` at `e74d583`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 34 s · raw samples: `result.json in the pairrun-results artifact`
</details>
