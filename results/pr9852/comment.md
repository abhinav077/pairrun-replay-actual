<!-- pairrun -->
## pairrun · ⚠️ 34 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.:hash.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.BJnYexpt.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.BJnYexpt.chunk.js` | Not compressed |

…and 42 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−6 ms) (−4% … ±0%) | 10.0% |
| ✅ | budget-months | TTFB | −9% (±0 ms) (−18% … ±0%) | 15.0% |
| ✅ | budget-months | Main-thread CPU | −1% (−8 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +5% (+3 ms) (+2% … +9%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−3% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−10% … +11%) | 23.9% |
| ✅ | all-accounts | Main-thread CPU | −1% (−16 ms) (−3% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−11 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+2 ms) (−1% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/loot-core/src/server/budget/schedule-template.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `12ab09c203fe3fd662cc9f09990199297be42468` at merge base `12ab09c`; PR: `187a4507247586ba5917384e7cc7775240961990` at `187a450`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 13 s · raw samples: `result.json in the pairrun-results artifact`
</details>
