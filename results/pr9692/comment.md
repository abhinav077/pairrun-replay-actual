<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | all-accounts | TTFB | 1 ms | 1 ms | +10% (±0 ms) (+1% … +20%) | Inconclusive |

ℹ️ LCP in "budget-months" fell with run order on base only (τ −0.54), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ LCP in "all-accounts" fell with run order on PR only (τ −0.57), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "all-accounts" fell with run order on PR only (τ −0.59), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: TTFB in "all-accounts" fell with run order on both sides (τ −0.51 base, −0.51 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "reports" fell with run order on both sides (τ −0.57 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −2% (−5 ms) (−5% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −3% (±0 ms) (−24% … +9%) | 44.7% |
| ✅ | budget-months | Main-thread CPU | ±0% (−2 ms) (−2% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | −1% (±0 ms) (−6% … +4%) | 10.0% |
| ✅ | budget-months | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−2 ms) (−3% … +3%) | 10.0% |
| ✅ | all-accounts | Main-thread CPU | −1% (−9 ms) (−2% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | −2% (−1 ms) (−7% … +2%) | 10.0% |
| ✅ | all-accounts | Requests in all | 88, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (−3 ms) (−2% … +1%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −1% (−2 ms) (−3% … +1%) | 10.0% |
| ✅ | reports | TTFB | −8% (±0 ms) (−24% … +10%) | 30.3% |
| ✅ | reports | Main-thread CPU | +1% (+8 ms) (−1% … +1%) | 5.0% |
| ✅ | reports | Server CPU | −4% (−2 ms) (−11% … +2%) | 10.4% |
| ✅ | reports | Requests in all | 92, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/crdt/src/proto/sync_pb.ts`, `packages/desktop-client/src/components/mobile/banksync/BankSyncAccountsList.tsx`, `packages/desktop-client/src/components/mobile/schedules/SchedulesListItem.tsx`, `packages/loot-core/src/server/budgetfiles/backups.ts`, `packages/loot-core/src/server/db/index.ts`, `packages/loot-core/src/server/forecast/forecast-projection.ts`, `packages/loot-core/src/server/migrate/migrations.ts`, `packages/loot-core/src/server/sheet.ts`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `721c1d126c06651f846e2ba39cd188028ac4a937` at merge base `721c1d1`; PR: `066cd66c6b985a75b3ef5a86306bcae08e80b68a` at `066cd66`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 34 s · raw samples: `result.json in the pairrun-results artifact`
</details>
