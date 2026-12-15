<!-- pairrun -->
## pairrun · ⚠️ 7 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.sLv-Qp_H.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.sLv-Qp_H.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.sLv-Qp_H.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.sLv-Qp_H.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/Value.sLv-Qp_H.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/Value.sLv-Qp_H.chunk.js` | Not compressed |
| ⚠️ | reports · open reports | Requests | 0× | 1× | `GET /static/js/bootstrapHyperFormula.XSZLF_ee.chunk.js` | New request |
| ❔ | reports | TTFB | 1 ms | 1 ms | +5% (±0 ms) (−1% … +14%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/Value.:hash.chunk.js` | Removed request |

…and 2 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*
📍 **reports · open app** · New request `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/Value.sLv-Qp_H.chunk.js` → `packages/component-library/src/themes/source/colors.ts:244` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−5% … +13%) | 15.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (−2% … +3%) | 5.0% |
| ✅ | budget-months | Server CPU | −2% (−1 ms) (−7% … +5%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −7% (±0 ms) (−16% … +5%) | 20.7% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+2 ms) (−4% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | Main-thread CPU | −1% (−9 ms) (−2% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−2 ms) (−9% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `ed0381a539d0a15796223bc20012cd3f9a31d2e1` at merge base `ed0381a`; PR: `910662cfbf874c7c548cb818d5998ed1e1bddc67` at `910662c`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
