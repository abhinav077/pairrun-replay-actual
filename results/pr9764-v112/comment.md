<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.BVXya_OA.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |

…and 8 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/sidebar/redesign/AccountsSection.tsx:21` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−14% … +18%) | 28.5% |
| ✅ | budget-months | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +3% (+7 ms) (−1% … +6%) | 10.0% |
| ✅ | all-accounts | TTFB | −5% (±0 ms) (−20% … +13%) | 26.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−5% … ±0%) | 10.0% |
| ✅ | reports | TTFB | −7% (±0 ms) (−18% … +5%) | 17.8% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−2% … +9%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `e261164f9b4b619de6df88437ea1df5d7c8d985d` at merge base `e261164`; PR: `0a2d7efdd9cc01644f02b881d6dc25690f912fc7` at `0a2d7ef`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 22 s · raw samples: `result.json in the pairrun-results artifact`
</details>
