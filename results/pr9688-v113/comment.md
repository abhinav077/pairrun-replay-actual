<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/dist.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/dist.:hash.chunk.js` | Not compressed |
| ❔ | budget-months | Server CPU | 37 ms | 40 ms | +7% (+3 ms) (−2% … +17%) | Inconclusive |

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
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−19% … +14%) | 28.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+12 ms) (±0% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +5% (+12 ms) (+1% … +8%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−21% … +10%) | 22.9% |
| ✅ | all-accounts | Main-thread CPU | +1% (+12 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+1 ms) (−3% … +10%) | 10.5% |
| ✅ | all-accounts | Requests in all | 88 → 89 (see the table above) | any change in every run |
| ✅ | reports | LCP | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−15% … +22%) | 55.3% |
| ✅ | reports | Main-thread CPU | +2% (+18 ms) (±0% … +3%) | 5.0% |
| ✅ | reports | Server CPU | +5% (+2 ms) (−1% … +12%) | 14.0% |
| ✅ | reports | Requests in all | 92 → 93 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `eb62cbdd3afe3e41425c9c29a09c118ed93e4a2b` at merge base `eb62cbd`; PR: `12f2d182e84b0a6451f8a0170e65d91914dcd721` at `12f2d18`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 40 s · raw samples: `result.json in the pairrun-results artifact`
</details>
