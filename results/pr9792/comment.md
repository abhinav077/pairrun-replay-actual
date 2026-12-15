<!-- pairrun -->
## pairrun · ⚠️ 38 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.DkGPVmF-.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.DkGPVmF-.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.UnroJGPz.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.UnroJGPz.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BdLVqDeX.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BdLVqDeX.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |

…and 47 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.DkGPVmF-.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.UnroJGPz.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.UnroJGPz.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.BdLVqDeX.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.BdLVqDeX.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.:hash.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.:hash.chunk.js` → `packages/desktop-client/src/components/warnings/useEncryptionKeyWarning.tsx:15` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
📍 **budget-months · create demo budget** · Not compressed `GET /static/js/NotesTagFormatter.:hash.chunk.js` → `packages/desktop-client/src/components/Titlebar.tsx:349` *(likely)*
…and 28 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +10% (±0 ms) (−1% … +26%) | 26.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−6% … +8%) | 11.1% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−8% … +8%) | 13.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (±0% … +2%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−4% … +10%) | 10.7% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−7% … +7%) | 13.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/encryption/app.ts`, `packages/loot-core/src/server/encryption/encryption-internals.ts`, `packages/loot-core/src/server/encryption/index.ts`, `packages/loot-core/src/server/encryption/kdf.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cc6a0b05a68a5cfbd5e62337dcb4e00511499e46` at merge base `cc6a0b0`; PR: `e9e3e50e00c39dc65ad7795ef534e56d20d37b0a` at `e9e3e50`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 50 s · raw samples: `result.json in the pairrun-results artifact`
</details>
