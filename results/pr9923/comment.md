<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ❔ 2 inconclusive · ✅ 17 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months | Main-thread CPU | 964 ms | 1,032 ms | +6% (+62 ms) (+6% … +7%) | Slower |
| ⚠️ | reports | Main-thread CPU | 1,013 ms | 1,072 ms | +6% (+65 ms) (+5% … +7%) | Slower |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.GmoyJoWN.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.GmoyJoWN.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.CKXnZcaZ.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.CKXnZcaZ.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |

…and 42 more in the raw results.

📍 **budget-months** · Main-thread CPU +6% (+62 ms) (+6% … +7%) → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*
📍 **reports** · Main-thread CPU +6% (+65 ms) (+5% … +7%) → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.GmoyJoWN.chunk.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.GmoyJoWN.chunk.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.CKXnZcaZ.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.CKXnZcaZ.js` → `packages/desktop-client/src/components/sidebar/Sidebar.tsx:15` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*
…and 22 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>17 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +5% (±0 ms) (−13% … +24%) | 32.3% |
| ✅ | budget-months | Server CPU | +4% (+2 ms) (−3% … +8%) | 11.9% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+5 ms) (−1% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−10% … +16%) | 19.1% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (±0% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−4 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−20% … +14%) | 26.5% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/accounts/AccountsPage.tsx`
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- budget-months · open app: base `diagnostics/budget-months-base-126.step-1.png`, PR `diagnostics/budget-months-pr-127.step-1.png`
- budget-months · create demo budget: base `diagnostics/budget-months-base-126.step-2.png`, PR `diagnostics/budget-months-pr-127.step-2.png`
- budget-months · next month: base `diagnostics/budget-months-base-126.step-3.png`, PR `diagnostics/budget-months-pr-127.step-3.png`
- budget-months · previous months: base `diagnostics/budget-months-base-126.step-4.png`, PR `diagnostics/budget-months-pr-127.step-4.png`
- reports · open app: base `diagnostics/reports-base-134.step-1.png`, PR `diagnostics/reports-pr-135.step-1.png`
- reports · create demo budget: base `diagnostics/reports-base-134.step-2.png`, PR `diagnostics/reports-pr-135.step-2.png`
- reports · open reports: base `diagnostics/reports-base-134.step-3.png`, PR `diagnostics/reports-pr-135.step-3.png`
- reports · open net worth: base `diagnostics/reports-base-134.step-4.png`, PR `diagnostics/reports-pr-135.step-4.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `555bab0266075cada9c99f19a795fa473525ddcc` at merge base `555bab0`; PR: `5b86812e0422ed763163ba23df846c4cb9eb1757` at `5b86812`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 56 s · raw samples: `result.json in the pairrun-results artifact`
</details>
