<!-- pairrun -->
## pairrun · ⚠️ 25 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Text.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Text.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index._vDsetPp.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index._vDsetPp.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.wzaLGE-6.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.wzaLGE-6.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/BackgroundImage.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/BackgroundImage.:hash.chunk.js` | Not compressed |

…and 28 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index._vDsetPp.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index._vDsetPp.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/BackgroundImage.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Text.:hash.chunk.js` → `packages/component-library/src/themes/accent.ts:165` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Environment drift: LCP in "budget-months" fell with run order on both sides (τ −0.53 base, −0.58 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ FCP in "budget-months" fell with run order on base only (τ −0.52), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.60), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ LCP in "reports" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−3% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−16% … +9%) | 25.6% |
| ✅ | budget-months | Main-thread CPU | +1% (+14 ms) (±0% … +4%) | 5.0% |
| ✅ | budget-months | Server CPU | −3% (−1 ms) (−8% … +1%) | 10.0% |
| ✅ | budget-months | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−6 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−5% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −3% (±0 ms) (−14% … +10%) | 21.0% |
| ✅ | all-accounts | Main-thread CPU | −2% (−36 ms) (−4% … −1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −4% (−2 ms) (−8% … ±0%) | 10.0% |
| ✅ | all-accounts | Requests in all | 89, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | −1% (−13 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−6% … +5%) | 13.0% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−5% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 93, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `1763dd6e3cf458fc1368354c0dca03e9f22af7a7` at merge base `1763dd6`; PR: `ee28ecbe038bd11587db823d727707f76f68abe1` at `ee28ecb`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 44 s · raw samples: `result.json in the pairrun-results artifact`
</details>
