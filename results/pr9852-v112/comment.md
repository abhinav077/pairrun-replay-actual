<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.:hash.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index._om_r-68.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index._om_r-68.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.:hash.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.:hash.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index._om_r-68.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index._om_r-68.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.:hash.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.:hash.js` | Not compressed |

…and 8 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+6 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−8% … +13%) | 15.7% |
| ✅ | budget-months | Main-thread CPU | +2% (+21 ms) (+1% … +3%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−6% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+11 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −4% (±0 ms) (−15% … +4%) | 16.7% |
| ✅ | all-accounts | Main-thread CPU | +1% (+20 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | +7% (±0 ms) (−5% … +16%) | 19.2% |
| ✅ | reports | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−4 ms) (−9% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/budget/schedule-template.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `12ab09c203fe3fd662cc9f09990199297be42468` at merge base `12ab09c`; PR: `187a4507247586ba5917384e7cc7775240961990` at `187a450`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 55 s · raw samples: `result.json in the pairrun-results artifact`
</details>
