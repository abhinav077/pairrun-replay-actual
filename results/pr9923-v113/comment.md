<!-- pairrun -->
## pairrun · ⚠️ 2 warnings · ❔ 1 inconclusive · ✅ 18 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months | Main-thread CPU | 1,052 ms | 1,119 ms | +6% (+67 ms) (+5% … +7%) | Slower |
| ⚠️ | reports | Main-thread CPU | 1,085 ms | 1,160 ms | +6% (+69 ms) (+5% … +7%) | Slower |
| ❔ | all-accounts | Main-thread CPU | 1,626 ms | 1,710 ms | +4% (+72 ms) (+4% … +5%) | Inconclusive |

📍 **budget-months** · Main-thread CPU +6% (+67 ms) (+5% … +7%) → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*
📍 **reports** · Main-thread CPU +6% (+69 ms) (+5% … +7%) → `packages/desktop-client/src/components/sidebar/AccountsHeaderRow.tsx:96` *(likely)*

ℹ️ Environment drift: LCP in "all-accounts" fell with run order on both sides (τ −0.58 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ TTFB in "all-accounts" fell with run order on PR only (τ −0.56), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>18 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−3 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−3 ms) (−4% … +2%) | 10.0% |
| ✅ | budget-months | TTFB | +1% (±0 ms) (−8% … +14%) | 15.6% |
| ✅ | budget-months | Server CPU | +1% (±0 ms) (−2% … +3%) | 10.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | +1% (+7 ms) (±0% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | ±0% (+1 ms) (−2% … +2%) | 10.0% |
| ✅ | all-accounts | TTFB | −1% (±0 ms) (−11% … +11%) | 19.5% |
| ✅ | all-accounts | Server CPU | −1% (−1 ms) (−4% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | +1% (+9 ms) (−1% … +4%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (−0.001 … ±0.000) | 0.020 |
| ✅ | reports | FCP | ±0% (+1 ms) (−3% … +5%) | 10.0% |
| ✅ | reports | TTFB | +4% (±0 ms) (−11% … +18%) | 22.5% |
| ✅ | reports | Server CPU | −2% (−1 ms) (−6% … +2%) | 10.2% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/accounts/AccountsPage.tsx`
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- budget-months · open app: base `diagnostics/budget-months-base-126.step-1.png`, PR `diagnostics/budget-months-pr-127.step-1.png`
- budget-months · create demo budget: base `diagnostics/budget-months-base-126.step-2.png`, PR `diagnostics/budget-months-pr-127.step-2.png`
- budget-months · next month: base `diagnostics/budget-months-base-126.step-3.png`, PR `diagnostics/budget-months-pr-127.step-3.png`
- budget-months · previous months: base `diagnostics/budget-months-base-126.step-4.png`, PR `diagnostics/budget-months-pr-127.step-4.png`
- reports · open app: base `diagnostics/reports-base-134.step-1.png`, PR `diagnostics/reports-pr-135.step-1.png`
- reports · create demo budget: base `diagnostics/reports-base-134.step-2.png`, PR `diagnostics/reports-pr-135.step-2.png`
- reports · open reports: base `diagnostics/reports-base-134.step-3.png`, PR `diagnostics/reports-pr-135.step-3.png`
- reports · open net worth: base `diagnostics/reports-base-134.step-4.png`, PR `diagnostics/reports-pr-135.step-4.png`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `555bab0266075cada9c99f19a795fa473525ddcc` at merge base `555bab0`; PR: `5b86812e0422ed763163ba23df846c4cb9eb1757` at `5b86812`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 17 min 34 s · raw samples: `result.json in the pairrun-results artifact`
</details>
