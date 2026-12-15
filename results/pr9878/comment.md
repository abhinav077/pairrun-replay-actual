<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BpnTEJhG.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BpnTEJhG.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BpnTEJhG.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BpnTEJhG.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` | Not compressed |

…and 10 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/wide.BpnTEJhG.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/wide.BpnTEJhG.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/wide.BpnTEJhG.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/wide.BpnTEJhG.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **reports · create demo budget** · New request `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
📍 **reports · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BNyp_ZQt.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:26` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−15% … +2%) | 28.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+2 ms) (−5% … +10%) | 11.9% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+7 ms) (±0% … +5%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−5% … +16%) | 21.3% |
| ✅ | reports | Main-thread CPU | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−6% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/sync/app.ts`, `packages/loot-core/src/server/sync/index.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5b62cc1060b6f052bb3250d0a7b6a0f95444c8cc` at merge base `5b62cc1`; PR: `e003034d3bf6ad3f1f658079c091034fb845a5e4` at `e003034`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
