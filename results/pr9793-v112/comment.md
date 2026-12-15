<!-- pairrun -->
## pairrun · ⚠️ 6 warnings · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ⚠️ | reports · open app | Requests | 0× | 1× | `GET /static/js/index.:hash.js` | New request |
| ⚠️ | reports · open app | Compression | not requested | not compressed | `GET /static/js/index.:hash.js` | Not compressed |
| ❔ | all-accounts | Server CPU | 74 ms | 80 ms | +4% (+3 ms) (−2% … +14%) | Inconclusive |
| ℹ️ | budget-months · open app | Requests | 1× | 0× | `GET /static/js/index._om_r-68.js` | Removed request |
| ℹ️ | all-accounts · open app | Requests | 1× | 0× | `GET /static/js/index._om_r-68.js` | Removed request |
| ℹ️ | reports · open app | Requests | 1× | 0× | `GET /static/js/index._om_r-68.js` | Removed request |

📍 **budget-months · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **reports · open app** · New request `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/index.:hash.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−4 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −6% (±0 ms) (−28% … +8%) | 29.9% |
| ✅ | budget-months | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−6% … +5%) | 12.2% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | −1% (−10 ms) (−2% … ±0%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−2 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−13% … +9%) | 20.9% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−5 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+3 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−2 ms) (−2% … +1%) | 10.0% |
| ✅ | reports | TTFB | −7% (±0 ms) (−16% … +8%) | 21.2% |
| ✅ | reports | Main-thread CPU | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `272211fda5e301dca53bbcedfc3e0721b14ef320` at merge base `272211f`; PR: `49d5fc7a1551fa41b7bc2d1816a6801b36927141` at `49d5fc7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 49 s · raw samples: `result.json in the pairrun-results artifact`
</details>
