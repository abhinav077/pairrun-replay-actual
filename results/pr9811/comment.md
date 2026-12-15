<!-- pairrun -->
## pairrun · ⚠️ 16 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.WfZt-Quu.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.WfZt-Quu.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.WfZt-Quu.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.WfZt-Quu.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` | Not compressed |

…and 14 more in the raw results.

📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.WfZt-Quu.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.WfZt-Quu.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · New request `GET /static/js/TransactionList.WfZt-Quu.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **all-accounts · create demo budget** · Not compressed `GET /static/js/TransactionList.WfZt-Quu.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **reports · create demo budget** · New request `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
📍 **reports · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.BfXCmtor.chunk.js` → `packages/desktop-client/src/components/warnings/TitlebarWarnings.tsx:21` *(likely)*
…and 6 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−3% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−9% … +11%) | 14.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−7% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −3% (−7 ms) (−4% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | +3% (±0 ms) (−12% … +18%) | 27.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−1 ms) (−7% … +3%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−12% … +16%) | 21.9% |
| ✅ | reports | Main-thread CPU | +1% (+11 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−5% … ±0%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/auth/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c3291cb5fa375244814616e370e8c13ab4414eb5` at merge base `c3291cb`; PR: `a9176472fda91a31c74ced829c31324a36cef4a8` at `a917647`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
