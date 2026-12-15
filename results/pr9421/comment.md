<!-- pairrun -->
## pairrun · ⚠️ 40 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/kcab.worker.DYyLDXFy.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /kcab/kcab.worker.DYyLDXFy.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.CGZtnhEP.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.CGZtnhEP.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |

…and 50 more in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+10 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | ±0% (±0 ms) (−6% … +10%) | 11.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (−3 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +4% (±0 ms) (−4% … +12%) | 12.7% |
| ✅ | all-accounts | Main-thread CPU | +1% (+20 ms) (±0% … +3%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (−4% … +10%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−7 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−15% … +21%) | 37.7% |
| ✅ | reports | Main-thread CPU | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +6% (+4 ms) (+2% … +9%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `89e4eaa202e17c503d17c64535e060827e182edd` at merge base `89e4eaa`; PR: `0337199514996f8f705e322fbc07c217aca798d9` at `0337199`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 24 s · raw samples: `result.json in the pairrun-results artifact`
</details>
