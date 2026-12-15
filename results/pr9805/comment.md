<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.dWgE--Hg.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.dWgE--Hg.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.dWgE--Hg.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.dWgE--Hg.chunk.js` | Not compressed |

…and 20 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.CQSYly_Q.chunk.js` → `packages/desktop-client/src/components/select/DateSelect.tsx:135` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−5 ms) (−3% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−15% … +5%) | 16.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+2 ms) (−3% … +11%) | 12.1% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−8% … +9%) | 24.1% |
| ✅ | all-accounts | Main-thread CPU | +1% (+13 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +5% (+4 ms) (+1% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−12% … +8%) | 15.2% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−5 ms) (−12% … +1%) | 10.3% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `27b24df5fbcf7785a03eca7bef521d6e5b568a93` at merge base `27b24df`; PR: `57ef0d7a20605077557285ca66c8fc9a79a6889f` at `57ef0d7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
