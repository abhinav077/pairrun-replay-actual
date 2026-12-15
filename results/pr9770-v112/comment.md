<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ❔ | budget-months | Server CPU | 39 ms | 41 ms | +2% (+1 ms) (−2% … +11%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/index.BQlu-o_2.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/index.BQlu-o_2.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/index.BQlu-o_2.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−18% … +23%) | 42.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | +4% (±0 ms) (−8% … +19%) | 29.7% |
| ✅ | all-accounts | Main-thread CPU | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−5 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | −9% (±0 ms) (−19% … +4%) | 20.2% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1d5fa25298c458389a1fc346c4b416b94b5d9fec` at merge base `1d5fa25`; PR: `cab9c742942464203eab6b5758bb2082a2842d30` at `cab9c74`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
