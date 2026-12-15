<!-- pairrun -->
## pairrun · ⚠️ 7 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/bootstrapHyperFormula.C_LDgZiu.chunk.js` | New request |
| ❔ | all-accounts | Server CPU | 38 ms | 40 ms | +1% (±0 ms) (−3% … +14%) | Inconclusive |
| ℹ️ | reports · open reports | Requests | 1× | 0× | `GET /static/js/bootstrapHyperFormula.DudwhJE-.chunk.js` | Removed request |

📍 **budget-months · open app** · New request `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **reports · open app** · New request `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/dist.:hash.chunk.js` → `packages/desktop-client/src/payees/location-adapters.ts:31` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−18% … +17%) | 30.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +3% (+1 ms) (−4% … +10%) | 10.3% |
| ✅ | budget-months | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−18% … +20%) | 35.6% |
| ✅ | all-accounts | Main-thread CPU | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +3% (+8 ms) (+1% … +6%) | 10.0% |
| ✅ | reports | TTFB | +10% (±0 ms) (−3% … +25%) | 29.8% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−8% … +7%) | 16.1% |
| ✅ | reports | Requests in all | 92 → 93 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eb62cbdd3afe3e41425c9c29a09c118ed93e4a2b` at merge base `eb62cbd`; PR: `12f2d182e84b0a6451f8a0170e65d91914dcd721` at `12f2d18`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 1 s · raw samples: `result.json in the pairrun-results artifact`
</details>
