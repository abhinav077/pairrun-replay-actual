<!-- pairrun -->
## pairrun · ⚠️ 38 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DqBEvGPh.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DqBEvGPh.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.CFXkrZLu.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.CFXkrZLu.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.MjWKHr-E.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.MjWKHr-E.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.D-jH-bKV.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.D-jH-bKV.chunk.js` | Not compressed |

…and 47 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−18% … +14%) | 26.5% |
| ✅ | budget-months | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +6%) | 12.8% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −2% (−14 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−5% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−12% … +11%) | 20.3% |
| ✅ | all-accounts | Main-thread CPU | +1% (+14 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −2% (−16 ms) (−3% … −1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −3% (−9 ms) (−7% … −2%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−20% … +7%) | 26.2% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `323f5591964cbfbb2cd0302cfecdabc1d744e64a` at merge base `323f559`; PR: `610d9f727875fe1e49b3438c73167674c5ffc76c` at `610d9f7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
