<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` | Not compressed |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/MonthPicker.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/MonthPicker.:hash.chunk.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/MonthPicker.:hash.chunk.js` | Removed request |

📍 **budget-months · open app** · New request `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **reports · open app** · New request `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/MonthPicker.-5-qtpLE.chunk.js` → `packages/desktop-client/src/components/common/Link.tsx:136` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+4 ms) (−1% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−8% … +10%) | 13.5% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −6% (−4 ms) (−11% … ±0%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+16 ms) (−1% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +13% (±0 ms) (+3% … +35%) | 35.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −8% (−6 ms) (−16% … ±0%) | 13.3% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−9% … +5%) | 10.7% |
| ✅ | reports | Main-thread CPU | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| 🟢 | reports | Server CPU | −11% (−7 ms) (−14% … −3%) | 10.6% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ef071901610a8744a1a9ec37a9f0a9bffeee33f1` at merge base `ef07190`; PR: `ca2729978b64610d50f6f51c5a148ad805c0c6f5` at `ca27299`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 6 s · raw samples: `result.json in the pairrun-results artifact`
</details>
