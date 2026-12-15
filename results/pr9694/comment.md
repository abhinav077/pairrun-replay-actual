<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DcarBiFm.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DcarBiFm.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.BPrdgfzO.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.BPrdgfzO.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.bjBHhOVe.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.bjBHhOVe.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |

…and 39 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.BPrdgfzO.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.BPrdgfzO.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.BPrdgfzO.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.BPrdgfzO.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **reports · open app** · New request `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/columns.DcarBiFm.chunk.js` → `packages/desktop-client/src/browser-preload.js:19` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −7% (±0 ms) (−29% … +13%) | 45.4% |
| ✅ | budget-months | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (±0% … +11%) | 11.3% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−4% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−1% … +11%) | 11.1% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−6% … +19%) | 19.9% |
| ✅ | reports | Main-thread CPU | −1% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+2 ms) (−5% … +10%) | 12.2% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `068834b9c495a7afdfac8e749db1a34f52bc4060` at merge base `068834b`; PR: `89df8a13c74f8b38118f3fbb791aadfdc08bc68c` at `89df8a1`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
