<!-- pairrun -->
## pairrun · ⚠️ 39 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.B-JnoUZr.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.B-JnoUZr.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/definitions.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.DfRLnTMk.chunk.js` | New request |

…and 45 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.B-JnoUZr.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.B-JnoUZr.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/definitions.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.B-JnoUZr.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:98` *(likely)*
…and 11 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −10% (±0 ms) (−19% … +1%) | 22.1% |
| ✅ | budget-months | Main-thread CPU | +1% (+5 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−13% … +3%) | 13.8% |
| ✅ | budget-months | Requests in all | 89 → 91 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−6% … +1%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−5% … +6%) | 11.9% |
| ✅ | all-accounts | Requests in all | 89 → 91 (see the table above) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | reports | TTFB | −10% (±0 ms) (−21% … −2%) | 22.6% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−3% … +8%) | 10.7% |
| ✅ | reports | Requests in all | 93 → 95 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `afb52d6ffa20ab3882995d1466e755e14d67b5b8` at merge base `afb52d6`; PR: `3e87807516cbd4d63b10da342493684eccc96a85` at `3e87807`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
