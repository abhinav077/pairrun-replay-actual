<!-- pairrun -->
## pairrun · ⚠️ 40 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value._rkeTS-D.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value._rkeTS-D.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.BqdZPUIE.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.BqdZPUIE.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.BTuUjUkn.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.BTuUjUkn.chunk.js` | Not compressed |

…and 51 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.BTuUjUkn.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.BTuUjUkn.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/wide.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/wide.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.OUajbeTF.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/TransactionList.BTuUjUkn.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/TransactionList.BTuUjUkn.chunk.js` → `packages/desktop-client/src/components/sidebar/BudgetName.tsx:74` *(likely)*
…and 12 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | +1% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−8% … +8%) | 11.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−4% … ±0%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−12 ms) (−4% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−5% … +11%) | 14.4% |
| ✅ | reports | Main-thread CPU | −1% (−12 ms) (−3% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−6% … +6%) | 10.3% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `952d48ff9d67ba807bfabd1545e88cc798441886` at merge base `952d48f`; PR: `0f9108e0a84a7f0e2b433820f75fc3fe36588d5b` at `0f9108e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 5 s · raw samples: `result.json in the pairrun-results artifact`
</details>
