<!-- pairrun -->
## pairrun · ⚠️ 30 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.rckLQqBe.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.rckLQqBe.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.VvwHLDzW.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.VvwHLDzW.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.CMCRtIML.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.CMCRtIML.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.C-pCxTSh.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.C-pCxTSh.chunk.js` | Not compressed |

…and 35 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*
📍 **reports · open app** · New request `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/index.rckLQqBe.js` → `packages/desktop-client/src/components/mobile/transactions/CalculatorAmountInput.tsx:359` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−2% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | +6% (±0 ms) (−7% … +26%) | 26.7% |
| ✅ | budget-months | Main-thread CPU | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−5% … +10%) | 10.4% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−11% … +16%) | 21.1% |
| ✅ | all-accounts | Main-thread CPU | +1% (+15 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−4% … +8%) | 10.6% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−9% … +21%) | 22.5% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (−1% … +9%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `fb5e5ae961e380cdd9a19de7114d4c64d4a9eee3` at merge base `fb5e5ae`; PR: `13944c6fccbc5d25090d5212cd81383f6241e2d7` at `13944c6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 46 s · raw samples: `result.json in the pairrun-results artifact`
</details>
