<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DzB_IkOa.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DzB_IkOa.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.DzB_IkOa.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.DzB_IkOa.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/columns.DzB_IkOa.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/columns.DzB_IkOa.chunk.js` | Not compressed |
| ❔ | reports | TTFB | 1 ms | 1 ms | +9% (±0 ms) (−5% … +24%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−4 ms) (−3% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | +4% (±0 ms) (−10% … +23%) | 23.2% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (−2% … +6%) | 10.0% |
| ✅ | all-accounts | TTFB | +6% (±0 ms) (−10% … +25%) | 30.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−7% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `80ed6c96ed1ee0560a4382a8ec17f73a488bc1fc` at merge base `80ed6c9`; PR: `02758471df7b73566212a8acc19c951b2dc85f20` at `0275847`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
