<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | budget-months | Server CPU | 50 ms | 53 ms | +5% (+3 ms) (+1% … +11%) | Inconclusive |

ℹ️ LCP in "reports" fell with run order on PR only (τ −0.53), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ Memory growth in "budget-months" wasn't checked: no link on /budget leads back to /, where the flow starts.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | budget-months | LCP | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | budget-months | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | budget-months | FCP | −1% (−1 ms) (−3% … +1%) | 10.0% |
| ✅ | budget-months | TTFB | −5% (±0 ms) (−13% … +4%) | 19.1% |
| ✅ | budget-months | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | budget-months | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | all-accounts | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | all-accounts | FCP | −1% (−3 ms) (−4% … +1%) | 10.0% |
| ✅ | all-accounts | TTFB | ±0% (±0 ms) (−15% … +34%) | 37.2% |
| ✅ | all-accounts | Main-thread CPU | ±0% (+1 ms) (−1% … +1%) | 5.0% |
| ✅ | all-accounts | Server CPU | +3% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | all-accounts | Requests in all | 90, unchanged (every run) | any change in every run |
| ✅ | reports | LCP | ±0% (+1 ms) (−2% … +2%) | 5.0% |
| ✅ | reports | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | reports | FCP | −2% (−6 ms) (−6% … +2%) | 10.0% |
| ✅ | reports | TTFB | −9% (±0 ms) (−20% … +3%) | 29.4% |
| ✅ | reports | Main-thread CPU | ±0% (−5 ms) (−1% … ±0%) | 5.0% |
| ✅ | reports | Server CPU | +3% (+1 ms) (−1% … +6%) | 10.0% |
| ✅ | reports | Requests in all | 94, unchanged (every run) | any change in every run |

Changed files no flow loaded: `packages/desktop-client/src/components/mobile/accounts/AccountsPage.tsx`
</details>

<details><summary>How this was measured</summary>

20 pairs, alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, Intel(R) Xeon(R) 6975P-C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 160.0.8195.19.
Base: `c88eb7a65b1239de783be64079185a0aaa0580b9` at merge base `c88eb7a`; PR: `396471bd4e6aee7c293fccfb4a2923ac2eea25fe` at `396471b`. Started with plain commands; the side not being measured was paused.
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Took 16 min 33 s · raw samples: `result.json in the pairrun-results artifact`
</details>
