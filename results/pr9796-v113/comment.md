<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/preload-helper.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/preload-helper.:hash.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/preload-helper.:hash.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/preload-helper.:hash.chunk.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/preload-helper.:hash.chunk.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/preload-helper.:hash.chunk.js` | Not compressed |

📍 **budget-months · open app** · New request `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **reports · open app** · New request `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/preload-helper.:hash.chunk.js` → `packages/desktop-client/src/components/App.tsx:52` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +1% (+2 ms) (−3% … +4%) | 10.0% |
| ✅ | budget-months | TTFB | +2% (±0 ms) (−18% … +17%) | 30.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +2% (+1 ms) (−5% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 90 → 91 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −2% (−5 ms) (−4% … +1%) | 10.0% |
| 🟢 | all-accounts | TTFB | −15% (±0 ms) (−23% … −6%) | 15.6% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+7 ms) (±0% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−2% … +7%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90 → 91 (see the table above) | any change in every run |
| ✅ | reports | LCP | +1% (+7 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +3% (+7 ms) (±0% … +5%) | 10.0% |
| ✅ | reports | TTFB | +5% (±0 ms) (−7% … +19%) | 20.2% |
| ✅ | reports | Main-thread CPU | +1% (+5 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +2% (+1 ms) (−5% … +5%) | 10.0% |
| ✅ | reports | Requests in all | 94 → 95 (see the table above) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `29d49dc44be69e1803b913f47fe618412a86fcce` at merge base `29d49dc`; PR: `139f1f6873b720ca4bb57e9e304e1cdf03335c11` at `139f1f6`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
