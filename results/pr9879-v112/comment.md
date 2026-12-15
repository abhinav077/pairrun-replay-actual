<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.Cssw-GwJ.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.Cssw-GwJ.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.Cssw-GwJ.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.Cssw-GwJ.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.Cssw-GwJ.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.Cssw-GwJ.chunk.js` | Not compressed |
| ❔ | budget-months | Server CPU | 46 ms | 52 ms | +4% (+2 ms) (±0% … +14%) | Inconclusive |
| ❔ | reports | TTFB | 1 ms | 2 ms | +8% (±0 ms) (−4% … +20%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |

…and 1 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **reports · open app** · New request `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/Value.Cssw-GwJ.chunk.js` → `packages/desktop-client/src/hooks/useTemplateMigration.ts:19` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −3% (−7 ms) (−5% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −12% (±0 ms) (−22% … −1%) | 19.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−4% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | −8% (±0 ms) (−19% … +7%) | 32.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−7% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BudgetPage.tsx`, `packages/loot-core/src/server/api.ts`, `packages/loot-core/src/server/budget/app.ts`, `packages/loot-core/src/server/budget/cleanup-groups.ts`, `packages/loot-core/src/server/budget/cleanup-template-notes.ts`, `packages/loot-core/src/server/budget/cleanup-template.ts`, `packages/loot-core/src/server/budget/goal-template.ts`, `packages/loot-core/src/server/budget/statements.ts`, `packages/loot-core/src/server/budget/template-migration.ts`, `packages/loot-core/src/server/budget/template-notes.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4b70cb0e3a2fae310b378896886301ada887671a` at merge base `4b70cb0`; PR: `3d1d8b7e49d655fab745db336dd8c21371b3ecdf` at `3d1d8b7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 31 s · raw samples: `result.json in the pairrun-results artifact`
</details>
