<!-- pairrun -->
## pairrun · ⚠️ 32 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.:hash.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.HkVQucRg.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.HkVQucRg.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |

…and 40 more in the raw results.

📍 **budget-months · open app** · New request `GET /kcab/kcab.worker.:hash.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /kcab/kcab.worker.:hash.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.HkVQucRg.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.HkVQucRg.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **all-accounts · open app** · New request `GET /kcab/kcab.worker.:hash.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /kcab/kcab.worker.:hash.js` → `packages/desktop-client/src/components/rules/RuleEditor.tsx:1075` *(likely)*
…and 14 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−6% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−12 ms) (−3% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−6% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−15% … +26%) | 29.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−10% … +6%) | 14.1% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−2 ms) (−8% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/forecast/app.ts`, `packages/loot-core/src/server/forecast/forecast-accounts.ts`, `packages/loot-core/src/server/transactions/transaction-rules.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5e913dc996d224bee455bfe91f0f20c054575c0b` at merge base `5e913dc`; PR: `cad84dc6ef7528212a5ccd5b2b54aa4ebf1b72f6` at `cad84dc`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 29 s · raw samples: `result.json in the pairrun-results artifact`
</details>
