# Research data and executable software

Certifying improvement under imperfect references: information sufficiency and inferential formulation — Sin Guan Kong.

The three original scripts are exact source excerpts from the accepted computational evidence record; only file separation and a terminating newline were added. They are deterministic, synthetic, self-contained JavaScript. The accompanying CSV files transcribe recorded summary results, not individual-level observations. The executable generates the synthetic draws on replay.

## Run

Install Node.js (a current LTS release is recommended). In the extracted archive directory:

```sh
node scripts/grid_check.js
node scripts/conditional_simulation.js
node scripts/matched_label_simulation.js
node scripts/aggregate_sign_recalculation.js
node scripts/alternative_aggregate_magnitude.js
```

The first prints counts n=584430, groups=4851, tight=3585, cert=440; violations throw. The two original simulation scripts print scenario arrays. The fourth script reuses the matched simulation random sequence and adds a sign-specific aggregate bound; it prints four scenario results with agg=1000 and aggCov=1000 each. Compare certification and coverage counts with the corresponding CSV. Use the same source and seeds for replication; runs may take time. No package installation, network connection, language-model call or external labels are required. The random generator and draw order are part of the specification.

## Contents and scope

- scripts/grid_check.js: exhaustive integer enumeration
- scripts/conditional_simulation.js: conditional aggregate and global comparison
- scripts/matched_label_simulation.js: separate matched trusted-label-budget comparison
- data/grid_summary.csv, conditional_summary.csv, matched_summary.csv: recorded output tables
- scripts/aggregate_sign_recalculation.js and data/aggregate_sign_summary.csv: sign-specific recalculation on identical matched draws
- SHA256SUMS: integrity of the files in this archive

The two simulated studies are distinct. Global and conditional coverage targets are Delta; direct coverage targets theta. All scenarios are positive-effect, and screening costs are excluded. No human-subject or third-party data are included.

## Licensing

Code: MIT (LICENSE-CODE). Synthetic tabular data: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Attribution: Sin Guan Kong, InFA reproducibility evidence.

## V1.4 targeted addition

The fifth script reproduces the matched sequence and uses simultaneous one-sided bounds on disagreement prevalence, conditional positive direction and conditional reference error. Each scenario yields 1,000 alternative magnitude certificates and 1,000 Δ coverage events. The CSV data/alternative_magnitude_summary.csv records these results and matched certificate-count checks. The other scripts and datasets are unchanged.
