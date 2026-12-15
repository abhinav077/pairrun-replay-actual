<!-- pairrun -->
## pairrun · ⚠️ 19 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/MonthPicker.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/MonthPicker.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |

…and 20 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −2% (−20 ms) (−3% … −1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −7% (−20 ms) (−9% … −5%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−19% … +18%) | 30.3% |
| ✅ | budget-months | Main-thread CPU | −4% (−42 ms) (−5% … −3%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−7% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −4% (−35 ms) (−5% … −3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| 🟢 | all-accounts | FCP | −10% (−31 ms) (−13% … −8%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−17% … +21%) | 30.0% |
| ✅ | all-accounts | Main-thread CPU | −2% (−37 ms) (−4% … −1%) | 5.0% |
| ✅ | all-accounts | Server CPU | ±0% (±0 ms) (−4% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −3% (−33 ms) (−5% … −2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| 🟢 | reports | FCP | −11% (−34 ms) (−13% … −9%) | 10.0% |
| ✅ | reports | Main-thread CPU | −3% (−32 ms) (−5% … −2%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−6% … +12%) | 12.5% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/formula/FormulaEditor.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0a4f85504102ebd978fbd255acc691ce077111cc` at merge base `0a4f855`; PR: `0aac10b0fd41104d02f32b0e3e8c32dd4a076a82` at `0aac10b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 47 s · raw samples: `result.json in the pairrun-results artifact`
</details>
