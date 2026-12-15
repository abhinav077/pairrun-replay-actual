<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.D-EtiXDd.chunk.js` | Not compressed |
| ❔ | all-accounts | Server CPU | 47 ms | 49 ms | +1% (±0 ms) (−3% … +12%) | Inconclusive |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Removed request |
| ℹ️ | reports · create demo budget | Requests | 1× | 0× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−13% … +6%) | 14.2% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−1% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−13 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−8% … +24%) | 30.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −8% (±0 ms) (−20% … +4%) | 17.3% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−7% … +6%) | 13.7% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/budget/actions.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `9e1c11b26bf6879c11c8ca1b23cb6ab4b9eefaf4` at merge base `9e1c11b`; PR: `aea75ee69cfcfea8d252b4774b4bc003b558a858` at `aea75ee`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 25 s · raw samples: `result.json in the pairrun-results artifact`
</details>
