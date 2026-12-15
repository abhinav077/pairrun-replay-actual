<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.:hash.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.:hash.chunk.js` | Not compressed |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/wide.l_gn-cDu.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/wide.l_gn-cDu.chunk.js` | Removed request |
| ℹ️ | reports · create demo budget | Requests | 1× | 0× | `GET /static/js/wide.l_gn-cDu.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−11 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−6% … +11%) | 12.8% |
| ✅ | budget-months | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−7% … +6%) | 10.3% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+7 ms) (+1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−9% … +11%) | 20.8% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−3% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−7 ms) (−6% … +1%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−13% … ±0%) | 10.3% |
| ✅ | reports | Main-thread CPU | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−4% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/accounts/app.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `36213472e2c1f6a204677328f9989d20e38104a2` at merge base `3621347`; PR: `47b46ca3e88fe1269838a68643ea4050b4f60115` at `47b46ca`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
