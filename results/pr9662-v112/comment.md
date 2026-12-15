<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ℹ️ | budget-months · create demo budget | Requests | 1× | 0× | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | Removed request |
| ℹ️ | all-accounts · create demo budget | Requests | 1× | 0× | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | Removed request |
| ℹ️ | reports · create demo budget | Requests | 1× | 0× | `GET /static/js/NotesTagFormatter.DwvtmF-T.chunk.js` | Removed request |

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−10 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−12% … +13%) | 22.8% |
| ✅ | budget-months | Main-thread CPU | −1% (−11 ms) (−2% … ±0%) | 5.0% |
| 🟢 | budget-months | Server CPU | −11% (−7 ms) (−16% … −5%) | 11.1% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−1% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +4% (±0 ms) (−5% … +14%) | 17.6% |
| ✅ | all-accounts | Main-thread CPU | +1% (+26 ms) (−1% … +4%) | 5.0% |
| 🟢 | all-accounts | Server CPU | −11% (−8 ms) (−16% … −6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+3 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−5 ms) (−5% … +2%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−11% … +9%) | 17.1% |
| ✅ | reports | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−4 ms) (−11% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `323f5591964cbfbb2cd0302cfecdabc1d744e64a` at merge base `323f559`; PR: `610d9f727875fe1e49b3438c73167674c5ffc76c` at `610d9f7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
