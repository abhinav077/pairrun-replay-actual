<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.BcXTOt-7.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.BcXTOt-7.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.BcXTOt-7.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.BcXTOt-7.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.BcXTOt-7.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.BcXTOt-7.js` | Not compressed |
| ❔ | reports | TTFB | 1 ms | 2 ms | +13% (±0 ms) (+1% … +27%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /kcab/kcab.worker.:hash.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /kcab/kcab.worker.:hash.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /kcab/kcab.worker.:hash.js` | Removed request |

📍 **budget-months · open app** · New request `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*
📍 **all-accounts · open app** · New request `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*
📍 **reports · open app** · New request `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*
📍 **reports · open app** · Not compressed `GET /kcab/kcab.worker.BcXTOt-7.js` → `packages/desktop-client/src/components/modals/CreateLocalAccountModal.tsx:50` *(likely)*

ℹ️ LCP in "budget-months" fell with run order on base only (τ −0.58), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +5% (±0 ms) (−11% … +22%) | 25.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−12% … +23%) | 32.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+6 ms) (−1% … +5%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4916fb94d10d2c5e00004c86dbefb5c88cffd06e` at merge base `4916fb9`; PR: `2803f08ca77e174223351f1d6c528912996f0b84` at `2803f08`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
