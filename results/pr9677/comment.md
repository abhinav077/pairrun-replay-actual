<!-- pairrun -->
## pairrun · ⚠️ 33 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.CkpLsbmS.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.CkpLsbmS.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/theme.ClegShsY.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/theme.ClegShsY.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |

…and 41 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.CkpLsbmS.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.CkpLsbmS.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/theme.ClegShsY.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/theme.ClegShsY.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
…and 14 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−13% … +11%) | 22.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−9% … ±0%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−13% … +9%) | 19.1% |
| ✅ | reports | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−8% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1763dd6e3cf458fc1368354c0dca03e9f22af7a7` at merge base `1763dd6`; PR: `ee28ecbe038bd11587db823d727707f76f68abe1` at `ee28ecb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
