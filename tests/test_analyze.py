import unittest

from scripts.analyze import aggregate, build_summary, load_sales


class SalesAnalysisTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = load_sales()

    def test_store_totals_match_original_analysis(self):
        stores = {store["loja"]: store["vendas"] for store in aggregate(self.rows)}
        self.assertEqual(stores, {
            "Loja A": 12000,
            "Loja B": 18000,
            "Loja C": 9000,
            "Loja D": 15000,
            "Loja E": 21000,
        })

    def test_summary_calculations(self):
        summary = build_summary(self.rows)
        self.assertEqual(summary["total"], 75000)
        self.assertEqual(summary["media"], 15000)
        self.assertEqual(summary["melhor"]["loja"], "Loja E")
        self.assertEqual(summary["pior"]["loja"], "Loja C")
        self.assertAlmostEqual(summary["concentracao_top2"], 39 / 75)

    def test_period_filtering(self):
        march = [row for row in self.rows if row["mes"] == "2025-03"]
        summary = build_summary(march)
        self.assertEqual(summary["total"], 26100)
        self.assertEqual(summary["melhor"]["loja"], "Loja E")


if __name__ == "__main__":
    unittest.main()
