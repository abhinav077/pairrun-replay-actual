<!-- pairrun -->
## pairrun · ⚠️ 24 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.DkGPVmF-.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.DkGPVmF-.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.zUVJoB_Z.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.zUVJoB_Z.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.BSMS_Flf.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.BSMS_Flf.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.DIPuSe-8.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.DIPuSe-8.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.DkGPVmF-.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.DkGPVmF-.chunk.js` | Not compressed |

…and 27 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.zUVJoB_Z.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.zUVJoB_Z.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/AutomaticSyncSettings.BSMS_Flf.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/AutomaticSyncSettings.BSMS_Flf.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/TransactionList.DIPuSe-8.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/TransactionList.DIPuSe-8.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
…and 14 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +2% (+16 ms) (+1% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−3% … +8%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −5% (±0 ms) (−19% … +10%) | 22.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+5 ms) (±0% … +5%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−11% … +11%) | 16.1% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +3%) | 11.2% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/encryption/app.ts`, `packages/loot-core/src/server/encryption/encryption-internals.ts`, `packages/loot-core/src/server/encryption/index.ts`, `packages/loot-core/src/server/encryption/kdf.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cc6a0b05a68a5cfbd5e62337dcb4e00511499e46` at merge base `cc6a0b0`; PR: `e9e3e50e00c39dc65ad7795ef534e56d20d37b0a` at `e9e3e50`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 23 s · raw samples: `result.json in the pairrun-results artifact`
</details>
