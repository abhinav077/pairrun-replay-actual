<!-- pairrun -->
## pairrun · ⚠️ 44 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.DANDFzsU.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.DANDFzsU.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.ehWnozaM.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.ehWnozaM.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 57 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.DANDFzsU.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.DANDFzsU.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.ehWnozaM.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.ehWnozaM.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
…and 14 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−13 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−6% … +12%) | 15.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−12% … +9%) | 15.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−10 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−6% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−9% … +8%) | 36.1% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+2 ms) (±0% … +11%) | 12.2% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `266c00d45496f6557fd0ca5d06748c75b10126e3` at merge base `266c00d`; PR: `689aec4b673aa83dce2b35202b10b04b6de89a76` at `689aec4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
