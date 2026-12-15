<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/DateSelect.BoMgnD-x.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |

…and 20 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/DateSelect.BoMgnD-x.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:84` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−17% … +13%) | 32.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−4% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−10% … +19%) | 32.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−10% … +12%) | 15.3% |
| ✅ | reports | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−9% … ±0%) | 13.7% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `db83aa6f11ff3eb26c80c4359b626869cbce800a` at merge base `db83aa6`; PR: `bdc69d6f42c96c8606bf853dd6ac3615d44a415a` at `bdc69d6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 17 s · raw samples: `result.json in the pairrun-results artifact`
</details>
