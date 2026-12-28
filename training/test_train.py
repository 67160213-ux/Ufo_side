import unittest

import pandas as pd

from train import SnapshotProvider, clean_data, export_month_total, largest_remainder, render_js, risk_levels


class PipelineTests(unittest.TestCase):
    def test_cleaning_normalizes_duplicates_and_drops_conflicting_source_shapes(self):
        source = pd.DataFrame([
            {"sighting_id": " a ", "date": "2020-01-01", "shape": " orb ", "location": " USA  "},
            {"sighting_id": "a", "date": "2020-01-01", "shape": "ORB", "location": "USA"},
            {"sighting_id": "b", "date": "2020-01-02", "shape": "Odd A", "location": "UK"},
            {"sighting_id": "b", "date": "2020-01-02", "shape": "Odd B", "location": "UK"},
            {"sighting_id": "c", "date": "2020-01-03", "shape": "Unknown", "location": "UK"},
            {"sighting_id": "", "date": "2020-01-04", "shape": "Orb", "location": "UK"},
            {"sighting_id": "d", "date": "2020-01-04T12:00:00", "shape": "Orb", "location": "UK"},
        ])
        cleaned, report = clean_data(source)
        self.assertEqual(len(cleaned), 2)
        self.assertEqual(cleaned.iloc[0]["shape"], "Orb")
        self.assertEqual(cleaned.iloc[1]["shape"], "Unknown")
        self.assertEqual(report["normalized_duplicate_rows_removed"], 1)
        self.assertEqual(report["conflicting_id_rows_dropped"], 2)
        self.assertEqual(report["dropped_missing_id_or_invalid_date"], 2)

    def test_training_snapshot_keeps_early_row_before_later_id_conflict(self):
        source = pd.DataFrame([
            {"sighting_id": "same", "date": "2018-06-01", "shape": "Orb", "location": "USA"},
            {"sighting_id": "same", "date": "2019-06-01", "shape": "Disc", "location": "USA"},
        ])
        cleaned, _ = clean_data(source)
        provider = SnapshotProvider(source, cleaned)

        training = provider.as_of(2020 - 2)
        self.assertEqual(training.date.tolist(), [pd.Timestamp("2018-06-01")])
        self.assertTrue(training.date.dt.year.le(2018).all())
        self.assertNotIn(pd.Timestamp("2019-06-01"), training.date.tolist())

    def test_largest_remainder_reconciles_and_uniform_fallback(self):
        counts = largest_remainder([0.2, 1.7, 2.1, 8.0], 7)
        self.assertEqual(counts.sum(), 7)
        self.assertTrue((counts >= 0).all())
        uniform = largest_remainder([0] * 28, 40)
        self.assertEqual(uniform.sum(), 40)
        self.assertEqual(sorted(uniform.tolist()), [1] * 16 + [2] * 12)

    def test_month_export_keeps_raw_integer_and_two_decimal_expected(self):
        count, expected = export_month_total(66.97253)
        self.assertEqual(count, 67)
        self.assertEqual(expected, 66.97)
        self.assertEqual(export_month_total(66.74180), (67, 66.74))

    def test_output_contract_and_tied_risk(self):
        self.assertEqual(risk_levels([2, 2, 4]), ["LOW", "LOW", "HIGH"])
        self.assertEqual(risk_levels([3, 3]), ["MEDIUM", "MEDIUM"])
        self.assertEqual(render_js({"year": 2026}), 'window.UFO_FORECAST = {"year":2026};\n')


if __name__ == "__main__":
    unittest.main()
