# UFO forecast evaluation

## Data scope and cleaning
- Source: `ufo_sightings_1900_2024.csv`; 100,000 input, 100,000 retained; 1900-01-01 through 2024-12-28; days 1–28 in every month, years 1900–2024.
- Countries: Australia, Brazil, Canada, China, Germany, India, UK, USA.
- Cleaning counts: `{"conflicting_id_rows_dropped": 0, "dropped_missing_id_or_invalid_date": 0, "input_rows": 100000, "native_unknown_rows": 19905, "normalized_duplicate_rows_removed": 0, "retained_rows": 100000, "shape_status_counts": {"invalid": 0, "missing": 0, "valid": 100000}}`. Shape missing/invalid stay in count observations; native Unknown stays as a shape class.
- Same-month historical count scope: annual count in that calendar month, based on this file's 1–28 day coverage; no days 29–31 are fabricated.

## Evaluation protocol
- Validation 2017–2020; test 2021–2024. Each fold trains through Y−2. Models selected on validation only; test does not select models.
- Scores below are arithmetic means of yearly fold scores. Monthly and daily MAE/RMSE use 12 monthly totals and 336 dates per year respectively; shape metrics use valid-shape event rows. Monthly/day shape estimates are conditional on a valid recorded class.
- Daily raw MAE selects daily estimator. Reconciled scores allocate each candidate's raw daily forecast to the selected monthly candidate's rounded monthly totals using nonnegative largest remainder; reconciled predictions sum exactly to those totals.
- Count models: historical same-month/day mean baseline, scaled Poisson calendar regressor, 20-tree depth-8 calendar forest. Shape models: smoothed class-frequency baseline, weighted calendar logistic regression, 20-tree depth-8 weighted calendar forest.

## Monthly mean-fold comparison
| model | validation mae | rmse | test mae | rmse |
|---|---:|---:|---:|---:|
| forest_calendar | 6.1458 | 7.7494 | 5.5208 | 7.2024 |
| historical_naive | 6.1875 | 7.5545 | 5.2708 | 6.7272 |
| poisson_calendar | 6.1458 | 7.5612 | 5.3125 | 6.7579 |

## Daily mean-fold comparison
| model | validation mae | rmse | reconciled_mae | reconciled_rmse | test mae | rmse | reconciled_mae | reconciled_rmse |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| forest_calendar | 1.2445 | 1.5433 | 1.2418 | 1.6094 | 1.2573 | 1.5475 | 1.2388 | 1.6034 |
| historical_naive | 1.2466 | 1.5430 | 1.2552 | 1.6206 | 1.2492 | 1.5439 | 1.2418 | 1.6101 |
| poisson_calendar | 1.2460 | 1.5355 | 1.2612 | 1.6277 | 1.2537 | 1.5404 | 1.2552 | 1.6246 |

## Shape mean-fold comparison
| model | validation accuracy | macro_f1 | log_loss | test accuracy | macro_f1 | log_loss |
|---|---:|---:|---:|---:|---:|---:|
| shape_forest | 0.2068 | 0.1992 | 1.6145 | 0.2002 | 0.1917 | 1.6200 |
| shape_logistic | 0.2103 | 0.1672 | 1.6092 | 0.1978 | 0.1546 | 1.6098 |
| shape_naive | 0.1969 | 0.0658 | 1.6094 | 0.2061 | 0.0684 | 1.6095 |

## Selected and generated
- Validation selection: `{"daily": "forest_calendar", "monthly": "poisson_calendar", "shape": "shape_logistic"}`. Monthly selector is `select(monthly_val, 'mae')`: lowest arithmetic mean of yearly validation monthly MAE, with model name as tie-breaker; RMSE is reported, not selected on. Validation monthly MAE folds: forest_calendar: 2017=5.9167, 2018=8.7500, 2019=5.9167, 2020=4.0000; historical_naive: 2017=6.1667, 2018=8.5000, 2019=6.5000, 2020=3.5833; poisson_calendar: 2017=6.2500, 2018=8.0833, 2019=6.4167, 2020=3.8333. Poisson wins forest by only about 1e-15 MAE (both display as 6.1458), effectively a numerical tie; test MAE is 5.3125 for Poisson versus 5.5208 for forest. Fold means have no uncertainty interval here, so that tiny validation difference does not establish meaningful superiority.
- Chart precision: selected Poisson raw monthly fitted sums span 66.74180 (month 12) to 66.97253 (month 1), a 0.23073 decrease from high to low; all round to 67. `expectedCount` displays each raw sum to two decimals, while `count` remains nearest integer from that same unrounded sum. Small variation is thin beside monthly MAE around 6.15 sightings and the ±14 empirical range; it is not evidence of strong seasonality.
- `previousDecemberExpected` is 2025 December backcast from the same raw sum to two decimals (66.68); `previousDecember` stays the nearest integer from that unrounded sum (67). Expected count is the model's fractional mean estimate, not an observed or guaranteed count; integer count is display/reconciliation total.
- Monthly bounds use ±14, ceiling of the 90th percentile of 48 individual absolute validation-month errors from rounded selected-monthly predictions. Approximate empirical range, no coverage guarantee.
- Monthly score is integer historical same-month annual-count percentile. Daily risk compares reconciled day count with that month's reconciled mean; values equal to the mean are MEDIUM, and values on either side keep their respective level.
- Shape factors are seeded single-column permutations on each validation fold, model fitted only through Y−2; positive mean log-loss deltas only. Factors are association, not causal.
- Shape labels are near chance: five classes and calendar-only predictors carry little signal; outputs are weak pattern estimates, not reliable event forecasts. This file's provenance and sighting verification are not established. Its 1–28 day coverage does not establish synthetic origin or measured reporting bias; interpretation remains limited.
