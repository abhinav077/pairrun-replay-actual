<!-- pairrun -->
## pairrun · ⚠️ 30 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.BmKNFdpX.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.BmKNFdpX.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.DsoCCunQ.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.DsoCCunQ.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BAhGawib.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BAhGawib.chunk.js` | Not compressed |

…and 35 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−5% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−15% … +17%) | 44.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−7% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +2% (±0 ms) (−14% … +23%) | 28.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−15% … −1%) | 11.1% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−12 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | +8% (±0 ms) (−3% … +26%) | 37.2% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−10% … +5%) | 11.6% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/transactions/import/xmlcamt2json.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `5a0c6f0c5910c4e4a039986fb4e805ed54379330` at merge base `5a0c6f0`; PR: `fe219346a65ec63dd5dbd78c8a970f52304623a9` at `fe21934`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
