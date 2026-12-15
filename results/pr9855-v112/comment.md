<!-- pairrun -->
## pairrun · ⚠️ 24 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.b-_OiMfY.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.b-_OiMfY.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.DK-ODnFX.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.DK-ODnFX.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.ClpXnx_d.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.ClpXnx_d.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.CdxPol_Q.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.CdxPol_Q.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.b-_OiMfY.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.b-_OiMfY.chunk.js` | Not compressed |

…and 26 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.b-_OiMfY.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.b-_OiMfY.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.DK-ODnFX.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.DK-ODnFX.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.ClpXnx_d.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.ClpXnx_d.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.CdxPol_Q.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:75` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.CdxPol_Q.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:75` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.b-_OiMfY.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.b-_OiMfY.chunk.js` → `packages/desktop-client/src/components/manager/subscribe/common.tsx:73` *(likely)*
…and 14 more causes in the raw results.

ℹ️ TTFB in "budget-months" fell with run order on PR only (τ −0.51), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −10% (±0 ms) (−21% … −2%) | 19.6% |
| ✅ | budget-months | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−11% … +1%) | 10.5% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−11% … +3%) | 10.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+9 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−5% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+7 ms) (±0% … +3%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−9% … +8%) | 13.1% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−2 ms) (−6% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `3357b8c480744c46d7baee417db4093d4f3454d8` at merge base `3357b8c`; PR: `ce3479664d2c6751b74d12c9a3dea76e1ab459fe` at `ce34796`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
