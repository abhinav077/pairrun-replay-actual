<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.BenWLm-A.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.BenWLm-A.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.BenWLm-A.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.BenWLm-A.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/columns.BenWLm-A.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/columns.BenWLm-A.chunk.js` | Not compressed |
| ❔ | budget-months | Server CPU | 59 ms | 61 ms | +4% (+2 ms) (−2% … +11%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/columns.:hash.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−14% … +3%) | 22.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (±0% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−7% … +15%) | 29.9% |
| ✅ | all-accounts | Main-thread CPU | −1% (−18 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−5% … +9%) | 11.9% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−9 ms) (−4% … −1%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−29% … +10%) | 31.0% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+2 ms) (−2% … +10%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `895f0bc8f7f43abc460da7b1fd9f10047a9854a3` at merge base `895f0bc`; PR: `d7fabcbf728351b40eb966ef2057494beac2419f` at `d7fabcb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
