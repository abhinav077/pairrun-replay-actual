<!-- pairrun -->
## pairrun · ⚠️ 8 warnings · ❔ 2 inconclusive · ✅ 19 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | Not compressed |
| ⚠️ | all-accounts · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | New request |
| ⚠️ | all-accounts · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | Not compressed |
| ⚠️ | reports · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | New request |
| ⚠️ | reports · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.DZh-QIHX.chunk.js` | Not compressed |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/ReportRouter.CIEUDNm_.chunk.js` | New request |
| ⚠️ | reports · open reports | Compression | not requested | not compressed | `GET /static/js/ReportRouter.CIEUDNm_.chunk.js` | Not compressed |
| ❔ | budget-months | TTFB | 1 ms | 2 ms | +4% (±0 ms) (−11% … +31%) | Inconclusive |
| ❔ | budget-months | Server CPU | 38 ms | 40 ms | +6% (+2 ms) (+1% … +12%) | Inconclusive |

…and 4 more in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>19 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | Main-thread CPU | +1% (+8 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +9% (±0 ms) (−7% … +30%) | 31.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−2% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+5 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−4 ms) (−4% … +1%) | 10.0% |
| ✅ | reports | TTFB | −2% (±0 ms) (−12% … +11%) | 17.6% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−2% … +8%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/budget/BalanceCell.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `21156a2fbe046072090e0de7d0a38eee067bdfd5` at merge base `21156a2`; PR: `41273df86b06f3e5b0b7357530194d876f8fc26f` at `41273df`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 32 s · raw samples: `result.json in the pairrun-results artifact`
</details>
