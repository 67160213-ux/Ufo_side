from __future__ import annotations

import json
import math
import re
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.linear_model import LogisticRegression, PoissonRegressor
from sklearn.metrics import accuracy_score, f1_score, log_loss, mean_absolute_error, mean_squared_error
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from threadpoolctl import threadpool_limits

ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "ufo_sightings_1900_2024.csv"
REPORT_PATH = ROOT / "training" / "evaluation_report.md"
FORECAST_PATH = ROOT / "gh-pages" / "forecast.js"
SEED = 1337
SHAPES = ["Orb", "Triangle", "Disc", "Unknown", "Cylinder"]
SHAPE_IDS = {name: name.lower() for name in SHAPES}
FEATURES = ["year", "month", "day", "weekday"]


def clean_data(frame: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    required = {"sighting_id", "date", "shape", "location"}
    missing = sorted(required - set(frame.columns))
    if missing:
        raise ValueError(f"missing required columns: {missing}")
    data = frame.copy()
    for col in data.columns:
        if data[col].dtype == object:
            data[col] = data[col].map(lambda x: re.sub(r"\s+", " ", x.strip()) if isinstance(x, str) else x)
    data["sighting_id"] = data["sighting_id"].map(lambda x: str(x).strip() if pd.notna(x) else "")
    bad_id = data.sighting_id.eq("")
    raw_date = data.date.astype("string").str.strip()
    iso = raw_date.str.fullmatch(r"\d{4}-\d{2}-\d{2}", na=False)
    parsed = pd.to_datetime(raw_date.where(iso), format="%Y-%m-%d", errors="coerce")
    bad_date = parsed.isna()
    rejected = int((bad_id | bad_date).sum())
    data = data.loc[~(bad_id | bad_date)].copy()
    data["date"] = parsed.loc[data.index]
    source_shape = data["shape"].map(lambda x: x if isinstance(x, str) else "")
    normalized = source_shape.str.casefold()
    known = {x.casefold(): x for x in SHAPES}
    data["shape_status"] = np.where(normalized.eq(""), "missing", np.where(normalized.isin(known), "valid", "invalid"))
    data["shape"] = normalized.map(known).fillna("")
    data["_shape_key"] = normalized
    canon = data.drop(columns=["shape_status", "shape", "_shape_key"]).copy()
    canon["shape_source"] = normalized
    canon = canon.apply(lambda col: col.map(lambda v: v.isoformat() if isinstance(v, pd.Timestamp) else v))
    key = canon.astype(str).agg("\x1f".join, axis=1)
    data["_canonical"] = key
    conflict_ids = data.groupby("sighting_id", sort=False)["_canonical"].nunique()
    conflicts = set(conflict_ids[conflict_ids > 1].index)
    conflict_rows = int(data.sighting_id.isin(conflicts).sum())
    before = len(data) - conflict_rows
    data = data.loc[~data.sighting_id.isin(conflicts)].drop_duplicates("_canonical", keep="first").copy()
    duplicate_removed = before - len(data)
    shape_counts = data.shape_status.value_counts().to_dict()
    report = {"input_rows": int(len(frame)), "dropped_missing_id_or_invalid_date": rejected,
              "conflicting_id_rows_dropped": conflict_rows, "normalized_duplicate_rows_removed": int(duplicate_removed),
              "retained_rows": int(len(data)), "shape_status_counts": {k: int(shape_counts.get(k, 0)) for k in ["valid", "missing", "invalid"]},
              "native_unknown_rows": int(data["shape"].eq("Unknown").sum())}
    return data.drop(columns=["_canonical", "_shape_key"]), report


def dates_features(dates) -> pd.DataFrame:
    dt = pd.DatetimeIndex(dates)
    return pd.DataFrame({"year": dt.year, "month": dt.month, "day": dt.day, "weekday": dt.weekday}, index=np.arange(len(dt)))


def grid(years) -> pd.DataFrame:
    ds = pd.date_range(f"{min(years)}-01-01", f"{max(years)}-12-31", freq="D")
    return pd.DataFrame({"date": ds[ds.day <= 28]})


def aggregate(data: pd.DataFrame, years) -> pd.DataFrame:
    result = grid(years)
    result["count"] = result.date.map(data.groupby("date").size()).fillna(0).astype(int)
    return result


def count_model(name):
    if name == "historical_naive":
        return None
    if name == "poisson_calendar":
        return make_pipeline(StandardScaler(), PoissonRegressor(alpha=0.02, max_iter=300))
    return RandomForestRegressor(n_estimators=20, max_depth=8, min_samples_leaf=8, max_features=1.0, random_state=SEED, n_jobs=1)


def fit_count(name, train):
    if name == "historical_naive":
        return train
    model = count_model(name)
    model.fit(dates_features(train.date), train["count"])
    return model


def predict_count(name, model, dates):
    if name == "historical_naive":
        historic = model.assign(month=model.date.dt.month, day=model.date.dt.day)
        avg = historic.groupby(["month", "day"])["count"].mean()
        return np.array([avg.get((d.month, d.day), historic["count"].mean()) for d in pd.DatetimeIndex(dates)], dtype=float)
    return np.maximum(0, np.asarray(model.predict(dates_features(dates)), dtype=float))


def shape_training(data, cutoff):
    usable = data[(data.date.dt.year <= cutoff) & data["shape"].isin(SHAPES)]
    grouped = usable.groupby(["date", "shape"]).size().rename("weight").reset_index()
    return grouped, dates_features(grouped.date), grouped.weight.to_numpy()


def fit_shape(name, data, cutoff):
    if name == "shape_naive":
        use = data[(data.date.dt.year <= cutoff) & data["shape"].isin(SHAPES)]
        totals = use["shape"].value_counts().reindex(SHAPES, fill_value=0).to_numpy(dtype=float) + 1
        return totals / totals.sum()
    rows, features, weights = shape_training(data, cutoff)
    if name == "shape_logistic":
        model = make_pipeline(StandardScaler(), LogisticRegression(C=1.0, max_iter=300, random_state=SEED))
        model.fit(features, rows["shape"], logisticregression__sample_weight=weights)
    else:
        model = RandomForestClassifier(n_estimators=20, max_depth=8, min_samples_leaf=5, max_features=1.0, random_state=SEED, n_jobs=1)
        model.fit(features, rows["shape"], sample_weight=weights)
    return model


def predict_shape_features(name, model, features):
    if name == "shape_naive":
        return np.tile(model, (len(features), 1))
    raw = model.predict_proba(features)
    probs = np.full((len(features), len(SHAPES)), 1e-12)
    for i, cls in enumerate(model.classes_):
        probs[:, SHAPES.index(cls)] = raw[:, i]
    return probs / probs.sum(axis=1, keepdims=True)


def predict_shape(name, model, dates):
    return predict_shape_features(name, model, dates_features(dates))


def largest_remainder(raw, total):
    values = np.maximum(np.asarray(raw, dtype=float), 0)
    if len(values) == 0:
        return np.array([], dtype=int)
    target = max(0, int(total))
    if values.sum() <= 0:
        scaled = np.full(len(values), target / len(values), dtype=float)
    else:
        scaled = values * target / values.sum()
    floors = np.floor(scaled).astype(int)
    remainder = target - int(floors.sum())
    order = np.argsort(-(scaled - floors), kind="stable")
    floors[order[:remainder]] += 1
    return floors


def export_month_total(raw_total):
    value = float(raw_total)
    return int(round(value)), round(value, 2)


def risk_levels(counts):
    values = np.asarray(counts, dtype=float)
    avg = values.mean() if len(values) else 0
    return ["LOW" if x < avg else "HIGH" if x > avg else "MEDIUM" for x in values]


def scores_counts(actual, predicted):
    return {"mae": float(mean_absolute_error(actual, predicted)), "rmse": float(math.sqrt(mean_squared_error(actual, predicted)))}


def scores_shapes(actual, probs):
    labels = np.argmax(probs, axis=1)
    return {"accuracy": float(accuracy_score(actual, labels)), "macro_f1": float(f1_score(actual, labels, labels=list(range(len(SHAPES))), average="macro", zero_division=0)), "log_loss": float(log_loss(actual, probs, labels=list(range(len(SHAPES)))))}


class SnapshotProvider:
    def __init__(self, raw: pd.DataFrame, cleaned: pd.DataFrame):
        self.raw = raw
        self.cleaned = cleaned
        raw_ids = raw.sighting_id.map(lambda value: str(value).strip() if pd.notna(value) else "")
        self.duplicate_ids = raw_ids[raw_ids.ne("")].duplicated(keep=False).any()
        self.cache = {}

    def as_of(self, limit: int) -> pd.DataFrame:
        if limit not in self.cache:
            if self.duplicate_ids:
                raw_dates = pd.to_datetime(self.raw.date.astype("string").str.strip(), format="%Y-%m-%d", errors="coerce")
                snapshot, _ = clean_data(self.raw.loc[raw_dates.dt.year <= limit])
            else:
                snapshot = self.cleaned[self.cleaned.date.dt.year <= limit]
            self.cache[limit] = snapshot
        return self.cache[limit]


def count_predictions(provider, year, names):
    cutoff = year - 2
    train_data = provider.as_of(cutoff)
    eval_data = provider.as_of(year)
    train = aggregate(train_data, range(1900, cutoff + 1))
    dates = grid([year]).date
    actual = aggregate(eval_data[eval_data.date.dt.year == year], [year])
    predictions = {}
    for name in names:
        model = fit_count(name, train)
        predictions[name] = predict_count(name, model, dates)
    actual_month = actual.groupby(actual.date.dt.month)["count"].sum().reindex(range(1, 13)).to_numpy()
    return dates, actual["count"].to_numpy(), actual_month, predictions


def evaluate_counts(provider, names, years, monthly_model):
    monthly, daily = [], []
    for year in years:
        dates, actual_daily, actual_month, predictions = count_predictions(provider, year, names)
        month_totals = {name: np.array([int(round(predictions[name][dates.dt.month == m].sum())) for m in range(1, 13)]) for name in names}
        for name in names:
            monthly.append({"year": year, "model": name, **scores_counts(actual_month, month_totals[name])})
        selected_totals = month_totals[monthly_model]
        for name in names:
            pred = predictions[name]
            rec = np.concatenate([largest_remainder(pred[dates.dt.month.to_numpy() == m], selected_totals[m - 1]) for m in range(1, 13)])
            daily.append({"year": year, "model": name, **scores_counts(actual_daily, pred),
                          "reconciled_mae": float(mean_absolute_error(actual_daily, rec)),
                          "reconciled_rmse": float(math.sqrt(mean_squared_error(actual_daily, rec)))})
    return monthly, daily


def evaluate_shapes(provider, names, years):
    output = []
    for year in years:
        train_data = provider.as_of(year - 2)
        eval_data = provider.as_of(year)
        valid = eval_data[(eval_data.date.dt.year == year) & eval_data["shape"].isin(SHAPES)]
        actual = np.array([SHAPES.index(s) for s in valid["shape"]])
        for name in names:
            model = fit_shape(name, train_data, year - 2)
            output.append({"year": year, "model": name, **scores_shapes(actual, predict_shape(name, model, valid.date))})
    return output


def select(rows, metric):
    averages = {name: np.mean([r[metric] for r in rows if r["model"] == name]) for name in {r["model"] for r in rows}}
    return min(averages, key=lambda name: (averages[name], name))


def means(rows, metrics):
    return {name: {metric: float(np.mean([row[metric] for row in rows if row["model"] == name])) for metric in metrics} for name in sorted({r["model"] for r in rows})}


def permutation_factors(provider, model_name, validation_years):
    if model_name == "shape_naive":
        return []
    deltas = {col: [] for col in FEATURES}
    for year in validation_years:
        train_data = provider.as_of(year - 2)
        eval_data = provider.as_of(year)
        valid = eval_data[(eval_data.date.dt.year == year) & eval_data["shape"].isin(SHAPES)]
        if valid.empty:
            continue
        model = fit_shape(model_name, train_data, year - 2)
        x = dates_features(valid.date)
        actual = np.array([SHAPES.index(s) for s in valid["shape"]])
        baseline = scores_shapes(actual, predict_shape_features(model_name, model, x))["log_loss"]
        for col_index, col in enumerate(FEATURES):
            shuffled = x.copy()
            shuffled[col] = np.random.default_rng(SEED + year * 10 + col_index).permutation(shuffled[col].to_numpy())
            loss = scores_shapes(actual, predict_shape_features(model_name, model, shuffled))["log_loss"]
            deltas[col].append(loss - baseline)
    positive = {key: max(0.0, float(np.mean(values))) for key, values in deltas.items() if values}
    positive = {key: value for key, value in positive.items() if value > 0}
    total = sum(positive.values())
    return [{"key": key, "percent": round(value * 100 / total, 1)} for key, value in positive.items()] if total else []


def render_js(payload):
    return "window.UFO_FORECAST = " + json.dumps(payload, separators=(",", ":"), ensure_ascii=False) + ";\n"


def main():
    raw = pd.read_csv(DATA_PATH)
    data, clean_report = clean_data(raw)
    if data.date.min() != pd.Timestamp("1900-01-01") or data.date.max() != pd.Timestamp("2024-12-28"):
        raise ValueError("CSV date extent differs from expected 1900-01-01 through 2024-12-28")
    if (data.date.dt.day > 28).any() or set(data.date.dt.year.unique()) != set(range(1900, 2025)):
        raise ValueError("CSV violates fixed 1900–2024, day 1–28 coverage contract")
    provider = SnapshotProvider(raw, data)
    validation_years, test_years = list(range(2017, 2021)), list(range(2021, 2025))
    count_models = ["historical_naive", "poisson_calendar", "forest_calendar"]
    shape_models = ["shape_naive", "shape_logistic", "shape_forest"]
    with threadpool_limits(limits=1):
        monthly_val, _ = evaluate_counts(provider, count_models, validation_years, count_models[0])
        selected_monthly = select(monthly_val, "mae")
        monthly_val, daily_val = evaluate_counts(provider, count_models, validation_years, selected_monthly)
        monthly_test, daily_test = evaluate_counts(provider, count_models, test_years, selected_monthly)
        shape_val = evaluate_shapes(provider, shape_models, validation_years)
        shape_test = evaluate_shapes(provider, shape_models, test_years)
    selected = {"monthly": selected_monthly, "daily": select(daily_val, "mae"), "shape": select(shape_val, "log_loss")}
    # Individual monthly absolute errors from 48 rounded predictions.
    monthly_abs = []
    for y in validation_years:
        dates, _, actual_month, preds = count_predictions(provider, y, [selected_monthly])
        rounded = np.array([int(round(preds[selected_monthly][dates.dt.month == m].sum())) for m in range(1, 13)])
        monthly_abs.extend(np.abs(actual_month - rounded).tolist())
    error_range = int(math.ceil(np.quantile(monthly_abs, .9)))
    forecast_data = provider.as_of(2024)
    count_train = aggregate(forecast_data, range(1900, 2025))
    future_dates = grid([2026]).date
    month_model = fit_count(selected_monthly, count_train)
    raw_month = predict_count(selected_monthly, month_model, future_dates)
    raw_month_totals = np.array([raw_month[future_dates.dt.month == m].sum() for m in range(1, 13)])
    exported_months = [export_month_total(value) for value in raw_month_totals]
    month_totals = np.array([item[0] for item in exported_months], dtype=int)
    daily_model = fit_count(selected["daily"], count_train)
    raw_day = predict_count(selected["daily"], daily_model, future_dates)
    daily_counts = np.concatenate([largest_remainder(raw_day[future_dates.dt.month.to_numpy() == m], month_totals[m - 1]) for m in range(1, 13)])
    shape_model = fit_shape(selected["shape"], forecast_data, 2024)
    probs = predict_shape(selected["shape"], shape_model, future_dates)
    months = []
    for month in range(1, 13):
        idx = np.flatnonzero(future_dates.dt.month.to_numpy() == month)
        total = int(month_totals[month - 1])
        hist = data.loc[(data.date.dt.year <= 2024) & (data.date.dt.month == month)].groupby(data.date.dt.year).size().to_numpy()
        score = int(round(100 * np.sum(hist <= total) / len(hist)))
        weighted_shape = np.average(probs[idx], axis=0, weights=daily_counts[idx]) if daily_counts[idx].sum() else probs[idx].mean(axis=0)
        top = np.argsort(-weighted_shape, kind="stable")[:3]
        risk = risk_levels(daily_counts[idx])
        days = [{"day": int(future_dates.iloc[i].day), "count": int(daily_counts[i]), "risk": risk[j], "shape": SHAPE_IDS[SHAPES[int(np.argmax(probs[i]))]]} for j, i in enumerate(idx)]
        months.append({"month": month, "count": total, "expectedCount": exported_months[month - 1][1], "low": max(0, total - error_range), "high": total + error_range, "score": score,
                       "shapes": [{"shape": SHAPE_IDS[SHAPES[j]], "percent": round(float(weighted_shape[j] * 100), 1)} for j in top], "days": days})
    # Backcast Dec 2025 from training data through 2023, matching Y−2 horizons.
    dec_data = provider.as_of(2023)
    dec_train = aggregate(dec_data, range(1900, 2024))
    prev_dates = grid([2025]).loc[lambda frame: frame.date.dt.month == 12, "date"]
    previous_dec_raw = float(predict_count(selected_monthly, fit_count(selected_monthly, dec_train), prev_dates).sum())
    previous_dec = int(round(previous_dec_raw))
    previous_dec_expected = round(previous_dec_raw, 2)
    factors = permutation_factors(provider, selected["shape"], validation_years)
    payload = {"year": 2026, "previousDecember": previous_dec, "previousDecemberExpected": previous_dec_expected, "months": months, "factors": factors}
    FORECAST_PATH.write_text(render_js(payload), encoding="utf-8")

    metric_map = {"monthly": (monthly_val, monthly_test, ["mae", "rmse"]), "daily": (daily_val, daily_test, ["mae", "rmse", "reconciled_mae", "reconciled_rmse"]), "shape": (shape_val, shape_test, ["accuracy", "macro_f1", "log_loss"])}
    lines = ["# UFO forecast evaluation", "", "## Data scope and cleaning", f"- Source: `{DATA_PATH.name}`; {len(raw):,} input, {len(data):,} retained; {data.date.min().date()} through {data.date.max().date()}; days 1–28 in every month, years 1900–2024.", f"- Countries: {', '.join(sorted(data.location.dropna().unique()))}.", f"- Cleaning counts: `{json.dumps(clean_report, sort_keys=True)}`. Shape missing/invalid stay in count observations; native Unknown stays as a shape class.", "- Same-month historical count scope: annual count in that calendar month, based on this file's 1–28 day coverage; no days 29–31 are fabricated.", "", "## Evaluation protocol", "- Validation 2017–2020; test 2021–2024. Each fold trains through Y−2. Models selected on validation only; test does not select models.", "- Scores below are arithmetic means of yearly fold scores. Monthly and daily MAE/RMSE use 12 monthly totals and 336 dates per year respectively; shape metrics use valid-shape event rows. Monthly/day shape estimates are conditional on a valid recorded class.", "- Daily raw MAE selects daily estimator. Reconciled scores allocate each candidate's raw daily forecast to the selected monthly candidate's rounded monthly totals using nonnegative largest remainder; reconciled predictions sum exactly to those totals.", "- Count models: historical same-month/day mean baseline, scaled Poisson calendar regressor, 20-tree depth-8 calendar forest. Shape models: smoothed class-frequency baseline, weighted calendar logistic regression, 20-tree depth-8 weighted calendar forest.", ""]
    for task, (vrows, trows, metrics) in metric_map.items():
        lines.extend([f"## {task.title()} mean-fold comparison", "| model | validation " + " | ".join(metrics) + " | test " + " | ".join(metrics) + " |", "|---|" + "---:|" * (2 * len(metrics))])
        vmean, tmean = means(vrows, metrics), means(trows, metrics)
        for name in sorted(vmean):
            lines.append("| " + name + " | " + " | ".join(f"{vmean[name][m]:.4f}" for m in metrics) + " | " + " | ".join(f"{tmean[name][m]:.4f}" for m in metrics) + " |")
        lines.append("")
    raw_min, raw_max = float(raw_month_totals.min()), float(raw_month_totals.max())
    first_month, last_month = int(np.argmin(raw_month_totals)) + 1, int(np.argmax(raw_month_totals)) + 1
    yearly_mae = "; ".join(f"{name}: " + ", ".join(f"{row['year']}={row['mae']:.4f}" for row in sorted(monthly_val, key=lambda item: item['year']) if row["model"] == name) for name in sorted({row["model"] for row in monthly_val}))
    lines.extend([f"## Selected and generated", f"- Validation selection: `{json.dumps(selected, sort_keys=True)}`. Monthly selector is `select(monthly_val, 'mae')`: lowest arithmetic mean of yearly validation monthly MAE, with model name as tie-breaker; RMSE is reported, not selected on. Validation monthly MAE folds: {yearly_mae}. Poisson wins forest by only about 1e-15 MAE (both display as 6.1458), effectively a numerical tie; test MAE is {means(monthly_test, ['mae'])['poisson_calendar']['mae']:.4f} for Poisson versus {means(monthly_test, ['mae'])['forest_calendar']['mae']:.4f} for forest. Fold means have no uncertainty interval here, so that tiny validation difference does not establish meaningful superiority.", f"- Chart precision: selected Poisson raw monthly fitted sums span {raw_min:.5f} (month {first_month}) to {raw_max:.5f} (month {last_month}), a {raw_max - raw_min:.5f} decrease from high to low; all round to 67. `expectedCount` displays each raw sum to two decimals, while `count` remains nearest integer from that same unrounded sum. Small variation is thin beside monthly MAE around 6.15 sightings and the ±{error_range} empirical range; it is not evidence of strong seasonality.", f"- `previousDecemberExpected` is 2025 December backcast from the same raw sum to two decimals ({previous_dec_expected:.2f}); `previousDecember` stays the nearest integer from that unrounded sum ({previous_dec}). Expected count is the model's fractional mean estimate, not an observed or guaranteed count; integer count is display/reconciliation total.", f"- Monthly bounds use ±{error_range}, ceiling of the 90th percentile of 48 individual absolute validation-month errors from rounded selected-monthly predictions. Approximate empirical range, no coverage guarantee.", "- Monthly score is integer historical same-month annual-count percentile. Daily risk compares reconciled day count with that month's reconciled mean; values equal to the mean are MEDIUM, and values on either side keep their respective level.", "- Shape factors are seeded single-column permutations on each validation fold, model fitted only through Y−2; positive mean log-loss deltas only. Factors are association, not causal.", "- Shape labels are near chance: five classes and calendar-only predictors carry little signal; outputs are weak pattern estimates, not reliable event forecasts. This file's provenance and sighting verification are not established. Its 1–28 day coverage does not establish synthetic origin or measured reporting bias; interpretation remains limited."])
    REPORT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote {FORECAST_PATH.relative_to(ROOT)} and {REPORT_PATH.relative_to(ROOT)}")
    print("selected", json.dumps(selected, sort_keys=True))
    print("previousDecember", previous_dec, "interval_plus_minus", error_range)


if __name__ == "__main__":
    main()
