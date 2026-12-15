<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.BvkP_puX.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.BvkP_puX.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.BvkP_puX.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.BvkP_puX.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/columns.BvkP_puX.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/columns.BvkP_puX.chunk.js` | Not compressed |
| ❔ | budget-months | Server CPU | 37 ms | 40 ms | +2% (+1 ms) (−1% … +13%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +4% (±0 ms) (−9% … +23%) | 39.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−20% … +14%) | 52.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−3% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | +5% (±0 ms) (−5% … +16%) | 26.2% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−6% … +6%) | 12.2% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ea060dcbd25d00c43fff1c0acfc692517b1a9cc5` at merge base `ea060dc`; PR: `06e627e0bcc4de0118dbec1ee05ff5b5297d4152` at `06e627e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
