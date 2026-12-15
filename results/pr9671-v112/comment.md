<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BLTfvyR-.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BLTfvyR-.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.B_FXWqYW.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.B_FXWqYW.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.BLTfvyR-.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.BLTfvyR-.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |

…and 21 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.BLTfvyR-.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.BLTfvyR-.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.B_FXWqYW.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.B_FXWqYW.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.BLTfvyR-.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.BLTfvyR-.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:123` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −4% (−2 ms) (−10% … +3%) | 11.3% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−16% … +5%) | 18.4% |
| ✅ | all-accounts | Main-thread CPU | −1% (−14 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −7% (−3 ms) (−13% … −1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−5 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−14% … +13%) | 26.1% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−9% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `f0fa738ecc12a45f8da5b61f4d7e8853a143856e` at merge base `f0fa738`; PR: `af209a9637cfca5c1248eb9c415c006138d89960` at `af209a9`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
