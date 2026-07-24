const proposalData = {
  reference: "SB-20260718-00000000",
  issuedDate: "Issued 18 July 2026",
  validUntil: "1 August 2026",
  customerName: "Taylor Morgan",
  propertyAddress: "1/34 Michel Drive, Currumbin Waters QLD 4223, Australia",
  imageryQuality: "High",
  imageryDate: "1 June 2025",
  panelCount: 42,
  systemSize: "18.48",
  annualGeneration: "28,474",
  dailyUsage: "20",
  annualConsumption: "7,300",
  usageCoverage: 100,
  batteryName: "Stillburn Home Battery",
  batteryCapacity: 20,
  overnightCoverage: 92,
  backupHours: 15,
  dailySolarCharge: 18,
  priceLow: "$48,500",
  priceHigh: "$61,200",
  phone: "07 0000 0000",
  email: "hello@stillburn.com.au",
  monthlyGeneration: [2360, 2200, 2190, 1950, 1750, 1610, 1690, 1880, 2170, 2440, 2580, 2654]
};

function bindData(data) {
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      el.textContent = data[key];
    }
  });

  document.querySelectorAll("[data-width-bind]").forEach((el) => {
    const key = el.getAttribute("data-width-bind");
    const value = Number(data[key] ?? 0);
    el.style.width = `${Math.max(0, Math.min(value, 100))}%`;
  });

  document.querySelectorAll("[data-height-bind]").forEach((el) => {
    const key = el.getAttribute("data-height-bind");
    const value = Number(data[key] ?? 0);
    el.style.height = `${Math.max(0, Math.min(value, 100))}%`;
  });
}

function renderPanels(targetId, count, options = {}) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const columns = options.columns ?? 8;
  const rows = Math.ceil(count / columns);
  const startX = options.startX ?? 280;
  const startY = options.startY ?? 245;
  const width = options.width ?? 68;
  const height = options.height ?? 42;
  const gapX = options.gapX ?? 9;
  const gapY = options.gapY ?? 10;
  const fill = options.fill ?? "url(#panel)";

  target.innerHTML = "";

  Array.from({ length: count }).forEach((_, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", String(startX + col * (width + gapX)));
    rect.setAttribute("y", String(startY + row * (height + gapY)));
    rect.setAttribute("width", String(width));
    rect.setAttribute("height", String(height));
    rect.setAttribute("rx", "4");
    rect.setAttribute("fill", fill);
    rect.setAttribute("stroke", "#ffffff");
    rect.setAttribute("stroke-width", "3");
    target.appendChild(rect);
  });
}

function renderGenerationChart(values) {
  const chart = document.getElementById("generation-chart");
  if (!chart || !Array.isArray(values) || !values.length) return;

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const max = Math.max(...values);

  chart.innerHTML = values.map((value, index) => {
    const height = Math.max(12, Math.round((value / max) * 100));
    return `
      <div class="bar-column">
        <div class="bar" style="height:${height}%"></div>
        <div class="bar-label">${months[index]}</div>
      </div>
    `;
  }).join("");
}

bindData(proposalData);
renderPanels("cover-panels", Math.min(Number(proposalData.panelCount), 40), {
  columns: 8,
  startX: 302,
  startY: 260,
  width: 67,
  height: 44,
  gapX: 9,
  gapY: 10,
  fill: "url(#panel)"
});
renderPanels("property-panels", Math.min(Number(proposalData.panelCount), 40), {
  columns: 8,
  startX: 252,
  startY: 242,
  width: 58,
  height: 36,
  gapX: 8,
  gapY: 8,
  fill: "#315f56"
});
renderGenerationChart(proposalData.monthlyGeneration);