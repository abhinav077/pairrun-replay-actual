<!-- pairrun -->
## pairrun · ⚠️ 26 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.CSjGAJRE.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.CSjGAJRE.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.CHjeqNRV.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.CHjeqNRV.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` | Not compressed |

…and 29 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.CSjGAJRE.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.CSjGAJRE.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.CSjGAJRE.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.CSjGAJRE.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.xFDqBgVj.chunk.js` → `packages/desktop-client/src/components/modals/GoCardlessExternalMsgModal.tsx:87` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +3% (±0 ms) (−11% … +23%) | 27.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−5% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−3% … ±0%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−10% … +21%) | 27.6% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−2% … +5%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−12% … +36%) | 50.0% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−5% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `36213472e2c1f6a204677328f9989d20e38104a2` at merge base `3621347`; PR: `47b46ca3e88fe1269838a68643ea4050b4f60115` at `47b46ca`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
