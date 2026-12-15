<!-- pairrun -->
## pairrun · ⚠️ 21 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 23 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **reports · open app** · New request `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (−3% … +12%) | 13.2% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−6% … +12%) | 13.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−19% … +16%) | 30.0% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `db83aa6f11ff3eb26c80c4359b626869cbce800a` at merge base `db83aa6`; PR: `bdc69d6f42c96c8606bf853dd6ac3615d44a415a` at `bdc69d6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 52 s · raw samples: `result.json in the pairrun-results artifact`
</details>
