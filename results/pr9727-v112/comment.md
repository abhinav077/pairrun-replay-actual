<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 3 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` | Not compressed |
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +5% (±0 ms) (−1% … +12%) | Inconclusive |
| ❔ | all-accounts | Server CPU | 52 ms | 62 ms | +11% (+6 ms) (+2% … +29%) | Inconclusive |
| ❔ | reports | Server CPU | 57 ms | 63 ms | +6% (+4 ms) (±0% … +17%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/TransactionEdit.:hash.chunk.js` | Removed request |

…and 2 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.CkFAC_QQ.chunk.js` → `packages/component-library/src/themes/source/colors.ts:235` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+11 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +8% (+4 ms) (±0% … +21%) | 27.2% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−11% … +4%) | 12.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | reports | TTFB | +7% (±0 ms) (−7% … +22%) | 28.3% |
| ✅ | reports | Main-thread CPU | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `266c00d45496f6557fd0ca5d06748c75b10126e3` at merge base `266c00d`; PR: `689aec4b673aa83dce2b35202b10b04b6de89a76` at `689aec4`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 45 s · raw samples: `result.json in the pairrun-results artifact`
</details>
