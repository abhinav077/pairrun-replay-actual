<!-- pairrun -->
## pairrun · ⚠️ 39 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.DSeopkUr.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.DSeopkUr.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/TransactionList.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/TransactionList.:hash.chunk.js` | Not compressed |

…and 49 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −5% (−50 ms) (−5% … −3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | budget-months | FCP | −12% (−42 ms) (−14% … −11%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−6% … +11%) | 11.9% |
| ✅ | budget-months | Main-thread CPU | −4% (−41 ms) (−5% … −3%) | 5.0% |
| ✅ | budget-months | Server CPU | −5% (−2 ms) (−12% … +3%) | 12.5% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −4% (−43 ms) (−5% … −3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| 🟢 | all-accounts | FCP | −12% (−42 ms) (−14% … −11%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−4% … +16%) | 28.9% |
| ✅ | all-accounts | Main-thread CPU | −2% (−36 ms) (−3% … −1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −6% (−3 ms) (−11% … +7%) | 12.7% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −4% (−44 ms) (−5% … −3%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| 🟢 | reports | FCP | −13% (−43 ms) (−13% … −11%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−2% … +6%) | 10.0% |
| ✅ | reports | Main-thread CPU | −2% (−26 ms) (−3% … −1%) | 5.0% |
| ✅ | reports | Server CPU | −6% (−3 ms) (−9% … −3%) | 10.0% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/formula/FormulaEditor.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0a4f85504102ebd978fbd255acc691ce077111cc` at merge base `0a4f855`; PR: `0aac10b0fd41104d02f32b0e3e8c32dd4a076a82` at `0aac10b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 18 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
