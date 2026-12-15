<!-- pairrun -->
## pairrun · ⚠️ 49 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.CMqNSnlt.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.CMqNSnlt.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.DCq_ZRUT.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.DCq_ZRUT.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.BOavrSOj.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.BOavrSOj.chunk.js` | Not compressed |

…and 65 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.CMqNSnlt.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.CMqNSnlt.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.DCq_ZRUT.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.BOavrSOj.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.BOavrSOj.chunk.js` → `packages/component-library/src/themes/source/colors.ts:68` *(likely)*
…and 20 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+10 ms) (±0% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+3 ms) (−1% … +3%) | 10.0% |
| ✅ | budget-months | TTFB | −7% (±0 ms) (−20% … +5%) | 22.0% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | −6% (±0 ms) (−18% … +5%) | 19.5% |
| ✅ | all-accounts | Main-thread CPU | +1% (+9 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | Server CPU | +1% (+1 ms) (−3% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+6 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +2% (+7 ms) (−1% … +5%) | 10.0% |
| ✅ | reports | TTFB | +12% (±0 ms) (−7% … +21%) | 28.2% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −1% (±0 ms) (−7% … +7%) | 10.3% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `0d5edd0ca1dc407433d2f07fdc4d5ac7674350f6` at merge base `0d5edd0`; PR: `8f61828e2d2489dfb8103d3feab911b50b3c91ea` at `8f61828`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 36 s · raw samples: `result.json in the pairrun-results artifact`
</details>
