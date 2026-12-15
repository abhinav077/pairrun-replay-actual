<!-- pairrun -->
## pairrun · ⚠️ 46 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.BsIYLogd.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.BsIYLogd.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BeHpZVRV.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BeHpZVRV.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.CszxJnCt.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.CszxJnCt.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 60 more in the raw results.

📍 **budget-months · open app** · New request `GET /kcab/kcab.worker.BsIYLogd.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /kcab/kcab.worker.BsIYLogd.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.BeHpZVRV.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.BeHpZVRV.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.CszxJnCt.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.CszxJnCt.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/FinancesApp.tsx:124` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/FinancesApp.tsx:124` *(likely)*
…and 36 more causes in the raw results.

ℹ️ TTFB in "budget-months" fell with run order on base only (τ −0.55), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−8% … +8%) | 13.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−1% … +9%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+13 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−5% … +15%) | 19.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −1% (±0 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/loot-core/src/server/api.ts`, `packages/loot-core/src/server/budget/app.ts`, `packages/loot-core/src/server/budget/cleanup-groups.ts`, `packages/loot-core/src/server/budget/cleanup-template-notes.ts`, `packages/loot-core/src/server/budget/cleanup-template.ts`, `packages/loot-core/src/server/budget/goal-template.ts`, `packages/loot-core/src/server/budget/statements.ts`, `packages/loot-core/src/server/budget/template-migration.ts`, `packages/loot-core/src/server/budget/template-notes.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4b70cb0e3a2fae310b378896886301ada887671a` at merge base `4b70cb0`; PR: `3d1d8b7e49d655fab745db336dd8c21371b3ecdf` at `3d1d8b7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 24 s · raw samples: `result.json in the pairrun-results artifact`
</details>
