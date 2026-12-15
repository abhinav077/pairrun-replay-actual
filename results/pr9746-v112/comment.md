<!-- pairrun -->
## pairrun · ⚠️ 15 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |

…and 13 more in the raw results.

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−2% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−10% … +9%) | 15.6% |
| ✅ | budget-months | Main-thread CPU | +1% (+8 ms) (−1% … +3%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−4% … +7%) | 11.4% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−3 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−25% … +12%) | 36.1% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+2 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−2% … +10%) | 10.3% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (±0 ms) (−3% … +2%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−11% … +2%) | 10.4% |
| ✅ | reports | Main-thread CPU | +1% (+10 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | +6% (+3 ms) (−1% … +11%) | 11.7% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `736c4a061dc21c48bd29cd064afaa14c9ad681f4` at merge base `736c4a0`; PR: `ab28529b2dd65f64a7caab46e3d263712fcbaa0c` at `ab28529`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 11 s · raw samples: `result.json in the pairrun-results artifact`
</details>
