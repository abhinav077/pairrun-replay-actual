<!-- pairrun -->
## pairrun · ⚠️ 11 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/definitions.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/definitions.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/definitions.:hash.chunk.js` | New request |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/TransactionList.fcSByp-S.chunk.js` | New request |

…and 2 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/definitions.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/definitions.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **reports · open app** · New request `GET /static/js/definitions.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−14% … +15%) | 23.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−4% … +9%) | 22.0% |
| ✅ | budget-months | Requests in all | 89 → 91 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−8% … +19%) | 26.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−6% … +8%) | 11.7% |
| ✅ | all-accounts | Requests in all | 89 → 91 (see the table above) | any change in every run |
| ✅ | reports | LCP | −1% (−12 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−18% … +17%) | 35.7% |
| ✅ | reports | Main-thread CPU | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−1 ms) (−10% … +11%) | 15.8% |
| ✅ | reports | Requests in all | 93 → 95 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `afb52d6ffa20ab3882995d1466e755e14d67b5b8` at merge base `afb52d6`; PR: `3e87807516cbd4d63b10da342493684eccc96a85` at `3e87807`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
