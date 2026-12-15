<!-- pairrun -->
## pairrun · ⚠️ 39 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.DgULgSAf.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.DgULgSAf.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.CrlHOWQA.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.CrlHOWQA.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.CgWznPFW.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.CgWznPFW.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/months.BmWEWUOq.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/months.BmWEWUOq.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/theme.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/theme.:hash.chunk.js` | Not compressed |

…and 49 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.DgULgSAf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.DgULgSAf.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.CrlHOWQA.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.CrlHOWQA.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.CgWznPFW.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.CgWznPFW.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/months.BmWEWUOq.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/months.BmWEWUOq.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/theme.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/theme.:hash.chunk.js` → `packages/component-library/src/themes/source/colors.ts:114` *(likely)*
…and 20 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −4% (±0 ms) (−17% … +4%) | 17.3% |
| ✅ | budget-months | Main-thread CPU | ±0% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | Server CPU | −5% (−4 ms) (−17% … ±0%) | 18.7% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−9 ms) (−4% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−23% … +8%) | 33.5% |
| ✅ | all-accounts | Main-thread CPU | +2% (+40 ms) (±0% … +4%) | 5.0% |
| 🟢 | all-accounts | Server CPU | −14% (−11 ms) (−26% … −7%) | 16.1% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+17 ms) (±0% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+5 ms) (±0% … +4%) | 10.0% |
| ✅ | reports | TTFB | −5% (±0 ms) (−18% … +4%) | 20.4% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −8% (−6 ms) (−20% … −3%) | 20.1% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `4823ae6fdbbce280dd4b9700541c6b2208976618` at merge base `4823ae6`; PR: `118e0facb6157548cb9eea3db6d31749e76ae1ea` at `118e0fa`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 21 min 48 s · raw samples: `result.json in the pairrun-results artifact`
</details>
