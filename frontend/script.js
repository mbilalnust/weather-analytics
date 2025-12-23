const apiBase = window.location.origin.replace(/:\d+$/, ':8000'); // assume backend on 8000
const chartCtx = document.getElementById('chart').getContext('2d');
let chart;

async function fetchMetrics(country) {
  const url = country ? `${apiBase}/metrics/${country}` : `${apiBase}/metrics`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(await resp.text());
  return resp.json();
}

function updateCards(data) {
  if (!data.length) return;
  const avgTemp = data.reduce((s, r) => s + r.avg_temp_c, 0) / data.length;
  const avgHum = data.reduce((s, r) => s + r.avg_humidity, 0) / data.length;
  const records = data.reduce((s, r) => s + r.records, 0);
  document.getElementById('avg-temp').textContent = avgTemp.toFixed(1);
  document.getElementById('avg-humidity').textContent = avgHum.toFixed(1);
  document.getElementById('records').textContent = records;
}

function updateChart(data) {
  const labels = data.map(d => d.date_id + ' ' + d.country);
  const temps = data.map(d => d.avg_temp_c);
  if (chart) chart.destroy();
  chart = new Chart(chartCtx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Avg Temp (°C)', data: temps, borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.2)' }
      ]
    },
    options: { responsive: true, plugins: { legend: { display: true } } }
  });
}

async function load() {
  const country = document.getElementById('country').value.trim();
  try {
    const data = await fetchMetrics(country || undefined);
    updateCards(data);
    updateChart(data);
    document.getElementById('json').textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    alert(err);
  }
}

document.getElementById('load').addEventListener('click', load);
load();
