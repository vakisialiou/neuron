async function fetchMetrics() {
  const res = await fetch('/api/metrics');
  return await res.json();
}

function renderGraph(metrics, index) {
  const ctx = document.getElementById(`trainGraph-${index}`).getContext('2d');
  const epochs = metrics.map(m => m.epoch);
  const trainLoss = metrics.map(m => m.trainLoss);
  const trainAccuracy = metrics.map(m => m.trainAccuracy);

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: epochs,
      datasets: [
        {
          label: 'Train Loss',
          data: trainLoss,
          borderColor: 'red',
          fill: true,
          yAxisID: 'y',
          pointRadius: 0
        },
        {
          label: 'Train Accuracy',
          data: trainAccuracy,
          borderColor: 'blue',
          fill: true,
          yAxisID: 'y1',
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      stacked: false,
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: { display: true, text: 'Loss' }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: { display: true, text: 'Accuracy' },
          min: 0,
          max: 1,
          grid: { drawOnChartArea: false }
        }
      }
    }
  });
}

fetchMetrics().then((metrics) => {
  renderGraph(metrics[0], 0)
  renderGraph(metrics[1], 1)
  renderGraph(metrics[2], 2)
  renderGraph(metrics[3], 3)
});