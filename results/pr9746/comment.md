<!-- pairrun -->
## pairrun · ⚠️ 39 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.DC-sRfHd.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.DC-sRfHd.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.BGNbgfDi.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.BGNbgfDi.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.DlwOZXHK.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.DlwOZXHK.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |

…and 50 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−1% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−13% … +9%) | 29.7% |
| ✅ | all-accounts | Main-thread CPU | +1% (+12 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (−1% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−8% … +11%) | 15.7% |
| ✅ | reports | Main-thread CPU | ±0% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−4 ms) (−11% … −1%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `736c4a061dc21c48bd29cd064afaa14c9ad681f4` at merge base `736c4a0`; PR: `ab28529b2dd65f64a7caab46e3d263712fcbaa0c` at `ab28529`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 39 s · raw samples: `result.json in the pairrun-results artifact`
</details>
