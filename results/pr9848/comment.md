<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.Df-GmFbK.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.Df-GmFbK.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/wide.BrFYKlwT.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/wide.BrFYKlwT.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.Df-GmFbK.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.Df-GmFbK.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |

…and 21 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −1% (−7 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−1% … +6%) | 28.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (±0 ms) (−2% … +1%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −3% (−2 ms) (−8% … +1%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−2% … +10%) | 10.7% |
| ✅ | reports | Main-thread CPU | −1% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −3% (−2 ms) (−7% … +1%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/accounts/AccountsPage.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `7360bafaaec4b5e44b45ffc1443ff5a2c1cfb9b0` at merge base `7360baf`; PR: `937e3906b8e320d3b148b4f8ac3329b4d3cfa9e0` at `937e390`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 24 s · raw samples: `result.json in the pairrun-results artifact`
</details>
