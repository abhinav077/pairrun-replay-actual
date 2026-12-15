<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/ReportRouter.LtKqH_cb.chunk.js` | New request |
| ⚠️ | reports · open reports | Compression | not requested | not compressed | `GET /static/js/ReportRouter.LtKqH_cb.chunk.js` | Not compressed |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/Value.Djngiowz.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/Value.Djngiowz.chunk.js` | Removed request |

…and 2 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+13 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−2% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−9% … +10%) | 26.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−4% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+4 ms) (−1% … +4%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−9% … +8%) | 15.9% |
| ✅ | all-accounts | Main-thread CPU | +1% (+9 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +4% (+3 ms) (−2% … +10%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+2 ms) (−2% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+6 ms) (±0% … +5%) | 10.0% |
| ✅ | reports | TTFB | +2% (±0 ms) (−4% … +8%) | 11.2% |
| ✅ | reports | Main-thread CPU | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +4% (+2 ms) (−1% … +8%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/rules/rule.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `2791e1950eda32c548b74656a6af0f542802cd67` at merge base `2791e19`; PR: `35664ce1f9d5fd25bf939d884b311904fed9c309` at `35664ce`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
