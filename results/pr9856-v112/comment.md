<!-- pairrun -->
## pairrun · ⚠️ 18 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.D_-ldVmI.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.D_-ldVmI.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.Bt_j-ZND.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.Bt_j-ZND.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.D_-ldVmI.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.D_-ldVmI.chunk.js` | Not compressed |

…and 20 more in the raw results.

ℹ️ TTFB in "reports" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−15% … +13%) | 26.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−10% … +7%) | 15.2% |
| ✅ | budget-months | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−13 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−21% … +6%) | 23.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+1 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−10% … +4%) | 11.5% |
| ✅ | all-accounts | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−13% … +13%) | 26.1% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−8% … +6%) | 11.6% |
| ✅ | reports | Requests in all | 95 → 94 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1a168f6239aebc71aaf1f89ca5f2b6342b019b87` at merge base `1a168f6`; PR: `656a7afae1e16f553eadaf0d5a3320d12c69ca27` at `656a7af`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 16 s · raw samples: `result.json in the pairrun-results artifact`
</details>
