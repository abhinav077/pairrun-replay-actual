<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.DVDCfdo_.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.DVDCfdo_.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.DVDCfdo_.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.DVDCfdo_.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.DVDCfdo_.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.DVDCfdo_.chunk.js` | Not compressed |
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +4% (±0 ms) (−3% … +11%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |

📍 **budget-months · open app** · New request `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*
📍 **reports · open app** · New request `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/Value.DVDCfdo_.chunk.js` → `packages/desktop-client/src/components/warnings/useSyncHistoryWarning.tsx:17` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (±0% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (+1% … +9%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +6% (±0 ms) (−2% … +16%) | 18.5% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−3% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−1% … +1%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−5% … +13%) | 13.7% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−7% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/sync/app.ts`, `packages/loot-core/src/server/sync/index.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5b62cc1060b6f052bb3250d0a7b6a0f95444c8cc` at merge base `5b62cc1`; PR: `e003034d3bf6ad3f1f658079c091034fb845a5e4` at `e003034`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 28 s · raw samples: `result.json in the pairrun-results artifact`
</details>
