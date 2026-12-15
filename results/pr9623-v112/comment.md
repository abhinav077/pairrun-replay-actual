<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.BxU-Vlnk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.BxU-Vlnk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.BxU-Vlnk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.BxU-Vlnk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/index.BxU-Vlnk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/index.BxU-Vlnk.js` | Not compressed |

…and 8 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **reports · open app** · New request `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/index.BxU-Vlnk.js` → `packages/desktop-client/src/hooks/useFeatureFlag.ts:18` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −7% (±0 ms) (−16% … +2%) | 16.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−8% … +4%) | 10.9% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−9% … +16%) | 20.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−7% … ±0%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−1 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−6% … +10%) | 11.3% |
| ✅ | reports | Main-thread CPU | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−7% … +4%) | 13.9% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1db97c0992762193e616f3fbbb3f7ca28b30a003` at merge base `1db97c0`; PR: `a4d90126d285403d5bff790f28b3e7d2e967dcb5` at `a4d9012`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 20 s · raw samples: `result.json in the pairrun-results artifact`
</details>
