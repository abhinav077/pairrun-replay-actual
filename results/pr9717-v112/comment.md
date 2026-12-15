<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.Bjr_OOMa.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.Bjr_OOMa.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.cLd_hszM.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.cLd_hszM.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.Bjr_OOMa.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.Bjr_OOMa.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 21 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **reports · open app** · New request `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/index.Bjr_OOMa.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +2% (+14 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−12% … +17%) | 23.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−6% … +7%) | 11.6% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −3% (−7 ms) (−5% … ±0%) | 10.0% |
| 🟢 | all-accounts | TTFB | −17% (±0 ms) (−27% … −7%) | 21.1% |
| ✅ | all-accounts | Main-thread CPU | +1% (+15 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−4% … +4%) | 10.0% |
| ✅ | reports | TTFB | +8% (±0 ms) (−15% … +26%) | 39.4% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4823ae6fdbbce280dd4b9700541c6b2208976618` at merge base `4823ae6`; PR: `118e0facb6157548cb9eea3db6d31749e76ae1ea` at `118e0fa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
