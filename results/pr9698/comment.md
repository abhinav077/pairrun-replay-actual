<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.HSuUF_bA.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.HSuUF_bA.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DiXeARcz.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DiXeARcz.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.HSuUF_bA.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.HSuUF_bA.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.DiXeARcz.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.DiXeARcz.chunk.js` | Not compressed |

…and 20 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−16% … +8%) | 20.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (±0% … +7%) | 11.3% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−3% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−15% … +10%) | 37.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (+1% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−6% … +18%) | 34.8% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (−4% … +9%) | 10.9% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `a68c0e6c43f0552d7800f30b530dfe005a2df44f` at merge base `a68c0e6`; PR: `b412a8be63419024ba1a6a75116391740a81bbbf` at `b412a8b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
