<!-- pairrun -->
## pairrun · ⚠️ 12 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |

…and 8 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −4% (−43 ms) (−6% … −3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | budget-months | FCP | −12% (−40 ms) (−14% … −10%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−27% … +11%) | 37.3% |
| ✅ | budget-months | Main-thread CPU | −4% (−40 ms) (−5% … −3%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.8% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −4% (−41 ms) (−5% … −3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | all-accounts | FCP | −12% (−37 ms) (−13% … −9%) | 10.0% |
| ✅ | all-accounts | TTFB | +7% (±0 ms) (−7% … +22%) | 24.4% |
| ✅ | all-accounts | Main-thread CPU | −2% (−40 ms) (−4% … −1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −4% (−43 ms) (−6% … −3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | reports | FCP | −12% (−38 ms) (−13% … −9%) | 10.0% |
| ✅ | reports | TTFB | +6% (±0 ms) (−13% … +22%) | 27.3% |
| ✅ | reports | Main-thread CPU | −3% (−30 ms) (−4% … −2%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−3% … +8%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/formula/FormulaEditor.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0a4f85504102ebd978fbd255acc691ce077111cc` at merge base `0a4f855`; PR: `0aac10b0fd41104d02f32b0e3e8c32dd4a076a82` at `0aac10b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 7 s · raw samples: `result.json in the pairrun-results artifact`
</details>
