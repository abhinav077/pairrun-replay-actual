<!-- pairrun -->
## pairrun · ⚠️ 213 warnings · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months | Server CPU | 39 ms | 53 ms | +33% (+13 ms) (+28% … +44%) | Slower |
| ⚠️ | all-accounts | Server CPU | 44 ms | 51 ms | +20% (+9 ms) (+13% … +27%) | Slower |
| ⚠️ | reports | Server CPU | 43 ms | 55 ms | +27% (+11 ms) (+21% … +37%) | Slower |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /kcab/sqlite3.wasm` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/default-db.sqlite` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/migrations/1548957970627_remove-db-version.sql` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/migrations/1550601598648_payees.sql` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/migrations/1555786194328_remove_category_group_unique.sql` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/migrations/1561751833510_indexes.sql` | New request |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /data/migrations/1567699552727_budget.sql` | New request |

…and 395 more in the raw results.

📍 **budget-months · open app** · New request `GET /kcab/sqlite3.wasm` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:16` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/default-db.sqlite` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1548957970627_remove-db-version.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1550601598648_payees.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1555786194328_remove_category_group_unique.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1561751833510_indexes.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1567699552727_budget.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1582384163573_cleared.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1597756566448_rules.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
📍 **budget-months · create demo budget** · New request `GET /data/migrations/1608652596043_parent_field.sql` → `packages/desktop-client/src/components/StorageFallbackWarning.tsx:27` *(likely)*
…and 200 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | −3% (−25 ms) (−4% … −2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … +0.001) | 0.020 |
| ✅ | budget-months | FCP | +3% (+8 ms) (±0% … +6%) | 10.0% |
| ✅ | budget-months | TTFB | +10% (±0 ms) (−7% … +29%) | 30.8% |
| ✅ | budget-months | Main-thread CPU | −3% (−33 ms) (−4% … −2%) | 5.0% |
| ✅ | budget-months | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | all-accounts | LCP | −3% (−24 ms) (−4% … −1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (−1 ms) (−3% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | +7% (±0 ms) (−28% … +21%) | 43.1% |
| ✅ | all-accounts | Main-thread CPU | −4% (−73 ms) (−5% … −4%) | 5.0% |
| ✅ | all-accounts | Requests in all | 91 → 90 (see the table above) | any change in every run |
| ✅ | reports | LCP | −2% (−16 ms) (−3% … ±0%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +3% (+8 ms) (−1% … +7%) | 10.0% |
| ✅ | reports | TTFB | ±0% (±0 ms) (−14% … +16%) | 22.5% |
| 🟢 | reports | Main-thread CPU | −5% (−53 ms) (−6% … −4%) | 5.0% |
| ✅ | reports | Requests in all | 95 → 94 (see the table above) | any change in every run |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- budget-months · open app: base `diagnostics/budget-months-base-126.step-1.png`, PR `diagnostics/budget-months-pr-127.step-1.png`
- budget-months · create demo budget: base `diagnostics/budget-months-base-126.step-2.png`, PR `diagnostics/budget-months-pr-127.step-2.png`
- budget-months · next month: base `diagnostics/budget-months-base-126.step-3.png`, PR `diagnostics/budget-months-pr-127.step-3.png`
- budget-months · previous months: base `diagnostics/budget-months-base-126.step-4.png`, PR `diagnostics/budget-months-pr-127.step-4.png`
- all-accounts · open app: base `diagnostics/all-accounts-base-130.step-1.png`, PR `diagnostics/all-accounts-pr-131.step-1.png`
- all-accounts · create demo budget: base `diagnostics/all-accounts-base-130.step-2.png`, PR `diagnostics/all-accounts-pr-131.step-2.png`
- all-accounts · open all accounts: base `diagnostics/all-accounts-base-130.step-3.png`, PR `diagnostics/all-accounts-pr-131.step-3.png`
- all-accounts · scroll: base `diagnostics/all-accounts-base-130.step-4.png`, PR `diagnostics/all-accounts-pr-131.step-4.png`
- all-accounts · search: base `diagnostics/all-accounts-base-130.step-5.png`, PR `diagnostics/all-accounts-pr-131.step-5.png`
- reports · open app: base `diagnostics/reports-base-134.step-1.png`, PR `diagnostics/reports-pr-135.step-1.png`
- reports · create demo budget: base `diagnostics/reports-base-134.step-2.png`, PR `diagnostics/reports-pr-135.step-2.png`
- reports · open reports: base `diagnostics/reports-base-134.step-3.png`, PR `diagnostics/reports-pr-135.step-3.png`
- reports · open net worth: base `diagnostics/reports-base-134.step-4.png`, PR `diagnostics/reports-pr-135.step-4.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `683aea3e925021c28af490b452928807eececa11` at merge base `683aea3`; PR: `894c3f9b67eaf16fd80cd8ab7b349c88279ac748` at `894c3f9`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
