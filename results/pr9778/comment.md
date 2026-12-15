<!-- pairrun -->
## pairrun · ⚠️ 31 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.CBcTABPY.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.CBcTABPY.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.iHEWVnWN.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.iHEWVnWN.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |

…and 39 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.CBcTABPY.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.CBcTABPY.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.iHEWVnWN.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.iHEWVnWN.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
…and 21 more causes in the raw results.

ℹ️ LCP in "budget-months" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.56), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.49), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "reports" fell with run order on base only (τ −0.49), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "reports" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−2 ms) (−11% … +6%) | 14.4% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−15% … +4%) | 20.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −10% (−6 ms) (−19% … −1%) | 14.9% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−15 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +3%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+6 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −7% (−5 ms) (−13% … −1%) | 11.9% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ef071901610a8744a1a9ec37a9f0a9bffeee33f1` at merge base `ef07190`; PR: `ca2729978b64610d50f6f51c5a148ad805c0c6f5` at `ca27299`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 18 s · raw samples: `result.json in the pairrun-results artifact`
</details>
