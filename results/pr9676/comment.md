<!-- pairrun -->
## pairrun · ⚠️ 45 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.igAaIgU_.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.igAaIgU_.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.DaUziEkP.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.DaUziEkP.chunk.js` | Not compressed |

…and 58 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.BCCx-fDf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.igAaIgU_.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.DaUziEkP.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.DaUziEkP.chunk.js` → `packages/component-library/src/themes/source/colors.ts:46` *(likely)*
…and 20 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−5 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−4% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−17% … +12%) | 22.9% |
| ✅ | budget-months | Main-thread CPU | −1% (−5 ms) (−2% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−8% … +2%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−8 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−6 ms) (−5% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | −5% (±0 ms) (−16% … +9%) | 19.1% |
| ✅ | all-accounts | Main-thread CPU | −1% (−15 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+8 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +3% (+7 ms) (±0% … +5%) | 10.0% |
| ✅ | reports | TTFB | +3% (±0 ms) (−9% … +18%) | 21.0% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +1% (±0 ms) (−5% … +8%) | 11.1% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `654f51f78ca113f0ae547c74284067ac1130bc2d` at merge base `654f51f`; PR: `801130eb38737c4ef5611c44c7c530b547b4848f` at `801130e`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 38 s · raw samples: `result.json in the pairrun-results artifact`
</details>
