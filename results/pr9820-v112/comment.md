<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.Dxv-MAoq.chunk.js` | Not compressed |
| ❔ | budget-months | TTFB | 2 ms | 2 ms | +9% (±0 ms) (−5% … +16%) | Inconclusive |
| ❔ | all-accounts | TTFB | 2 ms | 2 ms | +6% (±0 ms) (±0% … +12%) | Inconclusive |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Removed request |

…and 1 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−7 ms) (−3% … −1%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−7% … +7%) | 12.5% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+2 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (−2% … +9%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | reports | TTFB | +1% (±0 ms) (−5% … +9%) | 10.0% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/api.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `cffc09f0a4c8be55192c044272f0bf62ba75aee7` at merge base `cffc09f`; PR: `74d84ed4b30847fcdc49ce3bb47d3a5883f8559d` at `74d84ed`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 41 s · raw samples: `result.json in the pairrun-results artifact`
</details>
