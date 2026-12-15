<!-- pairrun -->
## pairrun · ⚠️ 43 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.QILxmPLe.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.QILxmPLe.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.CymInHJW.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.CymInHJW.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.BHpAskBC.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.BHpAskBC.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/dist.GKYEOKKx.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/dist.GKYEOKKx.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |

…and 52 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Text.QILxmPLe.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.QILxmPLe.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.CymInHJW.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.CymInHJW.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.BHpAskBC.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.BHpAskBC.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/dist.GKYEOKKx.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/dist.GKYEOKKx.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
…and 20 more causes in the raw results.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.54), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−15% … +7%) | 33.9% |
| ✅ | budget-months | Main-thread CPU | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −7% (−3 ms) (−14% … +4%) | 14.2% |
| ✅ | budget-months | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+4 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −9% (±0 ms) (−20% … +3%) | 19.8% |
| ✅ | all-accounts | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | −6% (−3 ms) (−11% … −2%) | 11.0% |
| ✅ | all-accounts | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | reports | LCP | −1% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−13% … +5%) | 14.9% |
| ✅ | reports | Main-thread CPU | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−2% … +11%) | 11.9% |
| ✅ | reports | Requests in all | 92 → 93 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eb62cbdd3afe3e41425c9c29a09c118ed93e4a2b` at merge base `eb62cbd`; PR: `12f2d182e84b0a6451f8a0170e65d91914dcd721` at `12f2d18`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
