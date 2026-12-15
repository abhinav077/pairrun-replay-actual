<!-- pairrun -->
## pairrun · ⚠️ 20 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.KioinNgK.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.KioinNgK.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/Value.vzfdxERe.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/Value.vzfdxERe.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.IDMZTosB.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.IDMZTosB.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.KioinNgK.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.KioinNgK.chunk.js` | Not compressed |
| ⚠️ | all-accounts · open app | Requests | 0× | 1× | `GET /static/js/Value.vzfdxERe.chunk.js` | New request |
| ⚠️ | all-accounts · open app | Compression | not requested | not compressed | `GET /static/js/Value.vzfdxERe.chunk.js` | Not compressed |

…and 20 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/Value.vzfdxERe.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/Value.vzfdxERe.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/Value.vzfdxERe.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/Value.vzfdxERe.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **reports · open app** · New request `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
📍 **reports · open app** · Not compressed `GET /static/js/TransactionEdit.KioinNgK.chunk.js` → `packages/desktop-client/src/components/manager/ServerCertificatePrompt.tsx:12` *(likely)*
…and 2 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | +1% (+10 ms) (±0% … +3%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | +2% (+5 ms) (−1% … +5%) | 10.0% |
| ✅ | budget-months | TTFB | −1% (±0 ms) (−14% … +14%) | 21.2% |
| ✅ | budget-months | Main-thread CPU | ±0% (+3 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | +1% (+1 ms) (−4% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+9 ms) (−1% … +3%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +1% (+2 ms) (−2% … +3%) | 10.0% |
| ✅ | all-accounts | TTFB | +5% (±0 ms) (−5% … +21%) | 21.4% |
| ✅ | all-accounts | Main-thread CPU | ±0% (−1 ms) (−1% … ±0%) | 5.0% |
| ✅ | all-accounts | Server CPU | −6% (−3 ms) (−15% … ±0%) | 12.6% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (−1 ms) (−2% … +2%) | 10.0% |
| ✅ | reports | TTFB | −3% (±0 ms) (−16% … +12%) | 33.5% |
| ✅ | reports | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `272211fda5e301dca53bbcedfc3e0721b14ef320` at merge base `272211f`; PR: `49d5fc7a1551fa41b7bc2d1816a6801b36927141` at `49d5fc7`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 21 s · raw samples: `result.json in the pairrun-results artifact`
</details>
