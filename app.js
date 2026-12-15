const fallbackData = [
  { loja: "Loja A", mes: "2025-01", vendas: 3800, meta: 4333 },
  { loja: "Loja A", mes: "2025-02", vendas: 4000, meta: 4333 },
  { loja: "Loja A", mes: "2025-03", vendas: 4200, meta: 4334 },
  { loja: "Loja B", mes: "2025-01", vendas: 5800, meta: 5667 },
  { loja: "Loja B", mes: "2025-02", vendas: 6000, meta: 5667 },
  { loja: "Loja B", mes: "2025-03", vendas: 6200, meta: 5666 },
  { loja: "Loja C", mes: "2025-01", vendas: 2700, meta: 3667 },
  { loja: "Loja C", mes: "2025-02", vendas: 3000, meta: 3667 },
  { loja: "Loja C", mes: "2025-03", vendas: 3300, meta: 3666 },
  { loja: "Loja D", mes: "2025-01", vendas: 4800, meta: 5000 },
  { loja: "Loja D", mes: "2025-02", vendas: 5000, meta: 5000 },
  { loja: "Loja D", mes: "2025-03", vendas: 5200, meta: 5000 },
  { loja: "Loja E", mes: "2025-01", vendas: 6800, meta: 6667 },
  { loja: "Loja E", mes: "2025-02", vendas: 7000, meta: 6667 },
  { loja: "Loja E", mes: "2025-03", vendas: 7200, meta: 6666 },
];

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

function parseCsv(text) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  const columns = header.split(",").map((column) => column.trim());
  return rows.map((row) => {
    const values = row.split(",").map((value) => value.trim());
    return Object.fromEntries(
      columns.map((column, index) => [
        column,
        ["vendas", "meta"].includes(column) ? Number(values[index]) : values[index],
      ]),
    );
  });
}

function aggregate(rows) {
  const stores = new Map();
  rows.forEach((row) => {
    const current = stores.get(row.loja) || { loja: row.loja, vendas: 0, meta: 0 };
    current.vendas += row.vendas;
    current.meta += row.meta;
    stores.set(row.loja, current);
  });
  return [...stores.values()].map((store) => ({
    ...store,
    atingimento: store.meta ? store.vendas / store.meta : 0,
  }));
}

function statusFor(store) {
  if (store.atingimento >= 1.02) return { label: "Acima da meta", className: "above" };
  if (store.atingimento >= 0.95) return { label: "Na meta", className: "on-target" };
  return { label: "Abaixo da meta", className: "below" };
}

function render(rows) {
  const stores = aggregate(rows).sort((a, b) => b.vendas - a.vendas);
  if (!stores.length) throw new Error("Nenhum dado disponível para o período selecionado.");

  const total = stores.reduce((sum, store) => sum + store.vendas, 0);
  const target = stores.reduce((sum, store) => sum + store.meta, 0);
  const average = total / stores.length;
  const best = stores[0];
  const worst = stores.at(-1);
  const targetRate = target ? total / target : 0;

  document.querySelector("#total-sales").textContent = currency.format(total);
  document.querySelector("#total-variation").textContent =
    `${(targetRate * 100).toFixed(1).replace(".", ",")}% da meta`;
  document.querySelector("#average-sales").textContent = currency.format(average);
  document.querySelector("#best-store").textContent = best.loja;
  document.querySelector("#best-store-value").textContent =
    `${currency.format(best.vendas)} em vendas`;
  document.querySelector("#worst-store").textContent = worst.loja;
  document.querySelector("#worst-store-value").textContent =
    `${currency.format(worst.vendas)} em vendas`;

  renderChart(stores);
  renderRanking(stores);
  renderTable(stores);
  renderInsights(stores, total);
}

function renderChart(stores) {
  const max = Math.max(...stores.map((store) => store.vendas));
  const chart = document.querySelector("#bar-chart");
  chart.innerHTML = stores.map((store) => {
    const height = Math.max(8, (store.vendas / max) * 100);
    return `
      <div class="bar-column">
        <div class="bar" style="height:${height}%">
          <span class="bar-value">${currency.format(store.vendas)}</span>
        </div>
        <span class="bar-label">${store.loja.replace("Loja ", "")}</span>
      </div>
    `;
  }).join("");
}

function renderRanking(stores) {
  const max = Math.max(...stores.map((store) => store.vendas));
  document.querySelector("#ranking").innerHTML = stores.map((store, index) => `
    <div class="rank-row">
      <span class="rank-number">${String(index + 1).padStart(2, "0")}</span>
      <div class="rank-info">
        <strong>${store.loja}</strong>
        <div class="rank-track"><span style="width:${(store.vendas / max) * 100}%"></span></div>
      </div>
      <span class="rank-value">${currency.format(store.vendas)}</span>
    </div>
  `).join("");
}

function renderTable(stores) {
  document.querySelector("#store-table").innerHTML = [...stores]
    .sort((a, b) => a.loja.localeCompare(b.loja))
    .map((store) => {
      const status = statusFor(store);
      return `
        <tr>
          <td class="store-name">${store.loja}</td>
          <td>${currency.format(store.vendas)}</td>
          <td>${currency.format(store.meta)}</td>
          <td>${(store.atingimento * 100).toFixed(1).replace(".", ",")}%</td>
          <td><span class="status ${status.className}">${status.label}</span></td>
        </tr>
      `;
    }).join("");
}

function renderInsights(stores, total) {
  const [best, , , , worst] = stores;
  const concentration = ((stores[0].vendas + stores[1].vendas) / total) * 100;
  const gap = best.vendas - worst.vendas;

  document.querySelector("#insights-list").innerHTML = `
    <div class="insight">
      <span class="insight-icon">1</span>
      <div>
        <strong>Liderança concentrada</strong>
        <p>As duas maiores unidades respondem por ${concentration.toFixed(0)}% do volume total.</p>
      </div>
    </div>
    <div class="insight">
      <span class="insight-icon">2</span>
      <div>
        <strong>Replicar práticas da ${best.loja}</strong>
        <p>Documentar as estratégias comerciais da líder e adaptá-las às unidades abaixo da média.</p>
      </div>
    </div>
    <div class="insight">
      <span class="insight-icon">3</span>
      <div>
        <strong>Plano de recuperação</strong>
        <p>${worst.loja} vende ${currency.format(gap)} a menos que ${best.loja}. Priorize estoque, fluxo de clientes e atendimento.</p>
      </div>
    </div>
  `;
}

async function loadData() {
  try {
    const response = await fetch("data/sales.csv");
    if (!response.ok) throw new Error(`Erro HTTP ${response.status}`);
    return parseCsv(await response.text());
  } catch (error) {
    console.warn("Usando dados incorporados:", error);
    return fallbackData;
  }
}

async function initialize() {
  let data = await loadData();
  const filter = document.querySelector("#period-filter");

  filter.addEventListener("change", () => {
    const selected = filter.value;
    const filtered = selected === "all"
      ? data
      : data.filter((row) => row.mes === selected);
    render(filtered);
  });

  try {
    render(data);
  } catch (error) {
    const message = document.querySelector("#error-message");
    message.textContent = error.message;
    message.hidden = false;
  }
}

initialize();
