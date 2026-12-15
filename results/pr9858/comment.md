<!-- pairrun -->
## pairrun · ⚠️ 42 warnings · ✅ 21 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/TransactionEdit.:hash.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/TransactionEdit.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/columns.CzfWGaGl.chunk.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/columns.CzfWGaGl.chunk.js` | Not compressed |
| ⚠️ | budget-months · open app | Requests | 0× | 1× | `GET /static/js/index.DWAGUqtA.js` | New request |
| ⚠️ | budget-months · open app | Compression | not requested | not compressed | `GET /static/js/index.DWAGUqtA.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/AutomaticSyncSettings.:hash.chunk.js` | Not compressed |
| ⚠️ | budget-months · create demo budget | Requests | 0× | 1× | `GET /static/js/NotesTagFormatter.ChQPARxc.chunk.js` | New request |
| ⚠️ | budget-months · create demo budget | Compression | not requested | not compressed | `GET /static/js/NotesTagFormatter.ChQPARxc.chunk.js` | Not compressed |

…and 53 more in the raw results.

📍 **budget-months · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/columns.CzfWGaGl.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/columns.CzfWGaGl.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **budget-months · open app** · New request `GET /static/js/index.DWAGUqtA.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **budget-months · open app** · Not compressed `GET /static/js/index.DWAGUqtA.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/TransactionEdit.:hash.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **all-accounts · open app** · New request `GET /static/js/columns.CzfWGaGl.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
📍 **all-accounts · open app** · Not compressed `GET /static/js/columns.CzfWGaGl.chunk.js` → `packages/desktop-client/src/components/schedules/scheduleSort.ts:3` *(likely)*
…and 8 more causes in the raw results.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>21 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (−2 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−4 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −2% (±0 ms) (−11% … +2%) | 12.6% |
| ✅ | budget-months | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | budget-months | Server CPU | ±0% (±0 ms) (−6% … +6%) | 10.0% |
| ✅ | budget-months | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (−2 ms) (−2% … +2%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | +2% (+8 ms) (±0% … +5%) | 10.0% |
| ✅ | all-accounts | TTFB | −2% (±0 ms) (−8% … +6%) | 10.3% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+4 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +2% (+1 ms) (−4% … +8%) | 10.0% |
| ✅ | all-accounts | Requests in all | 91, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+3 ms) (−1% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | +1% (+4 ms) (−1% … +3%) | 10.0% |
| ✅ | reports | TTFB | −1% (±0 ms) (−9% … +4%) | 10.7% |
| ✅ | reports | Main-thread CPU | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | reports | Server CPU | +1% (+1 ms) (−5% … +7%) | 10.0% |
| ✅ | reports | Requests in all | 95, unchanged (every run) | any change in every run |
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `d3cbe85a3ae0d38d2a1d1caa399815a2bb3475b0` at merge base `d3cbe85`; PR: `3813e5f136acab6468dc792f91fca7a3e02bc984` at `3813e5f`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 20 min 37 s · raw samples: `result.json in the pairrun-results artifact`
</details>
