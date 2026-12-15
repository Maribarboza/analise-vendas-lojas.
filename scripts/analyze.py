import csv
from pathlib import Path
from statistics import mean


ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT / "data" / "sales.csv"


def load_sales(path=DATA_FILE):
    with path.open(encoding="utf-8", newline="") as file:
        return [
            {
                "loja": row["loja"],
                "mes": row["mes"],
                "vendas": int(row["vendas"]),
                "meta": int(row["meta"]),
            }
            for row in csv.DictReader(file)
        ]


def aggregate(rows):
    result = {}
    for row in rows:
        store = result.setdefault(row["loja"], {"loja": row["loja"], "vendas": 0, "meta": 0})
        store["vendas"] += row["vendas"]
        store["meta"] += row["meta"]
    for store in result.values():
        store["atingimento"] = store["vendas"] / store["meta"] if store["meta"] else 0
    return list(result.values())


def build_summary(rows):
    stores = aggregate(rows)
    ranked = sorted(stores, key=lambda store: store["vendas"], reverse=True)
    total = sum(store["vendas"] for store in stores)
    target = sum(store["meta"] for store in stores)
    return {
        "total": total,
        "meta": target,
        "media": mean(store["vendas"] for store in stores),
        "melhor": ranked[0],
        "pior": ranked[-1],
        "concentracao_top2": (ranked[0]["vendas"] + ranked[1]["vendas"]) / total,
        "ranking": ranked,
    }


def format_brl(value):
    integer = f"{value:,.0f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return f"R$ {integer}"


def print_report(rows):
    summary = build_summary(rows)
    print("ANÁLISE DE DESEMPENHO DE VENDAS")
    print("=" * 38)
    print(f"Total: {format_brl(summary['total'])}")
    print(f"Meta: {format_brl(summary['meta'])}")
    print(f"Media por loja: {format_brl(summary['media'])}")
    print(f"Melhor: {summary['melhor']['loja']} ({format_brl(summary['melhor']['vendas'])})")
    print(f"Pior: {summary['pior']['loja']} ({format_brl(summary['pior']['vendas'])})")
    print(f"Concentracao top 2: {summary['concentracao_top2']:.1%}")
    print("\nRANKING")
    for position, store in enumerate(summary["ranking"], 1):
        print(
            f"{position}. {store['loja']}: {format_brl(store['vendas'])} "
            f"({store['atingimento']:.1%} da meta)"
        )


if __name__ == "__main__":
    print_report(load_sales())
