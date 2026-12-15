<!-- pairrun -->
## pairrun · ⚠️ 38 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.CUyoO-_a.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.CUyoO-_a.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.rKhRiams.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.rKhRiams.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.DWBGmxzx.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.DWBGmxzx.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.DwdZLJaY.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.DwdZLJaY.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.DAxOYWIM.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.DAxOYWIM.chunk.js` | Not compressed |

…and 51 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.CUyoO-_a.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.CUyoO-_a.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.rKhRiams.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.rKhRiams.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.DWBGmxzx.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.DWBGmxzx.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.CUyoO-_a.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.CUyoO-_a.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.rKhRiams.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.rKhRiams.chunk.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorKeyboard.tsx:20` *(likely)*
…and 8 more causes in the raw results.

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −4% (−11 ms) (−7% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−15% … +2%) | 20.4% |
| ✅ | budget-months | Main-thread CPU | −1% (−12 ms) (−3% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−3% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+5 ms) (−3% … +6%) | 10.0% |
| ✅ | all-accounts | TTFB | +1% (±0 ms) (−3% … +7%) | 10.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−9% … +6%) | 11.1% |
| ✅ | all-accounts | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | reports | LCP | +1% (+10 ms) (±0% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−3% … +11%) | 15.0% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | Requests in all | 95 → 94 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1a168f6239aebc71aaf1f89ca5f2b6342b019b87` at merge base `1a168f6`; PR: `656a7afae1e16f553eadaf0d5a3320d12c69ca27` at `656a7af`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 42 s · raw samples: `result.json in the pairrun-results artifact`
</details>
