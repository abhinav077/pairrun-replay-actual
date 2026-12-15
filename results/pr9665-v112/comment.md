<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BaH-HMCy.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BaH-HMCy.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BaH-HMCy.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BaH-HMCy.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |

…and 9 more in the raw results.

ℹ️ TTFB in "budget-months" fell with run order on base only (τ −0.64), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | +4% (±0 ms) (−4% … +10%) | 11.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−3% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +4%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+18 ms) (−1% … +3%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+1 ms) (±0% … +10%) | 12.4% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+3 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−3% … +10%) | 11.4% |
| ✅ | reports | Main-thread CPU | −1% (−9 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−3% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e45488c21562a540df36cd7f458b84fbeeda2c3c` at merge base `e45488c`; PR: `67164c165d5dff9233e82c903a289980e009a66f` at `67164c1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 8 s · raw samples: `result.json in the pairrun-results artifact`
</details>
