<!-- pairrun -->
## pairrun · ⚠️ 24 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.C_IDcEwH.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.C_IDcEwH.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/preload-helper.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/preload-helper.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.Cucm-Xzw.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.Cucm-Xzw.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |

…and 23 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.C_IDcEwH.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.C_IDcEwH.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.Cucm-Xzw.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.Cucm-Xzw.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
…and 14 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−14% … +7%) | 20.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−6% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90 → 91 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−5% … +6%) | 10.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−2% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90 → 91 (see the table above) | any change in every run |
| ✅ | reports | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−3% … ±0%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−5% … +10%) | 13.7% |
| ✅ | reports | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−4 ms) (−11% … −1%) | 10.0% |
| ✅ | reports | Requests in all | 94 → 95 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `29d49dc44be69e1803b913f47fe618412a86fcce` at merge base `29d49dc`; PR: `139f1f6873b720ca4bb57e9e304e1cdf03335c11` at `139f1f6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
