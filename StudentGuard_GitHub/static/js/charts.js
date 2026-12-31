/**
 * StudentGuard Chart.js Helper Functions — Black & Orange Glass Theme
 */

const sgPalette = [
  '#F97316', // Signature Orange
  '#52525B', // Neutral Zinc
  '#FB923C', // Soft Orange
  '#3F3F46', // Deep Slate
  '#EA580C', // Burnt Orange
  '#A1A1AA', // Light Neutral
  '#FDBA74', // Peach Accent
  '#27272A'
];

const sgChartColors = {
  orange: '#F97316',
  orangeLight: '#FB923C',
  orangeDeep: '#EA580C',
  danger: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  neutral: 'rgba(245, 245, 247, 0.56)',
  neutralDim: 'rgba(245, 245, 247, 0.32)',
  grid: 'rgba(255, 255, 255, 0.06)',
  tooltipBg: 'rgba(12, 12, 15, 0.94)',
  tooltipBorder: 'rgba(249, 115, 22, 0.35)'
};

if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = sgChartColors.neutral;
  Chart.defaults.borderColor = sgChartColors.grid;
  Chart.defaults.plugins.legend.position = 'bottom';
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;
  Chart.defaults.plugins.legend.labels.padding = 18;
  Chart.defaults.plugins.legend.labels.color = 'rgba(245, 245, 247, 0.74)';
  Chart.defaults.plugins.tooltip.backgroundColor = sgChartColors.tooltipBg;
  Chart.defaults.plugins.tooltip.borderColor = sgChartColors.tooltipBorder;
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.titleColor = '#F5F5F7';
  Chart.defaults.plugins.tooltip.bodyColor = 'rgba(245, 245, 247, 0.84)';
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 12;
  Chart.defaults.plugins.tooltip.displayColors = true;
  Chart.defaults.plugins.tooltip.boxPadding = 5;
  Chart.defaults.animation = {
    duration: 950,
    easing: 'easeOutQuart'
  };
}

function getCanvasAndDestroyExisting(canvasId) {
  const canvas = typeof canvasId === 'string' ? document.getElementById(canvasId) : canvasId;
  if (!canvas) return null;
  const existingChart = Chart.getChart(canvas);
  if (existingChart) existingChart.destroy();
  return canvas;
}

function makeVerticalGradient(canvas, topColor, bottomColor) {
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 290);
  gradient.addColorStop(0, topColor);
  gradient.addColorStop(1, bottomColor);
  return gradient;
}

/**
 * Stylized Bar Chart (Orange Glass)
 */
function createBarChart(canvasId, labels, data, label = 'Count', color = '#F97316') {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  const isNeutral = color === '#858796' || color === '#52525B';
  const fill = isNeutral
    ? 'rgba(255, 255, 255, 0.14)'
    : makeVerticalGradient(canvas, 'rgba(251, 146, 60, 0.92)', 'rgba(234, 88, 12, 0.42)');

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels || [],
      datasets: [{
        label: label,
        data: data || [],
        backgroundColor: fill,
        hoverBackgroundColor: isNeutral ? 'rgba(255,255,255,0.22)' : '#FB923C',
        borderColor: isNeutral ? 'rgba(255,255,255,0.18)' : 'rgba(251, 146, 60, 0.6)',
        borderWidth: 1,
        borderRadius: 10,
        borderSkipped: false,
        maxBarThickness: 42
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: Boolean(label) },
        tooltip: { displayColors: false }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: sgChartColors.neutral,
            maxRotation: 35,
            minRotation: 0
          }
        },
        y: {
          beginAtZero: true,
          grid: { color: sgChartColors.grid },
          border: { display: false },
          ticks: {
            color: sgChartColors.neutralDim,
            precision: 0
          }
        }
      }
    }
  });
}

/**
 * Stylized Doughnut Chart
 */
function createDoughnutChart(canvasId, labels, data, colors = sgPalette) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: labels || [],
      datasets: [{
        data: data || [],
        backgroundColor: colors,
        hoverOffset: 6,
        borderWidth: 2,
        borderColor: '#0b0b0e'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { padding: 18 }
        }
      }
    }
  });
}

/**
 * Stylized Line Chart (Orange Ambient Fill)
 */
function createLineChart(canvasId, labels, data, label = 'Trend', color = '#F97316') {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  const isDanger = color === '#e74a3b' || color === '#F87171';
  const stroke = isDanger ? '#F97316' : color;
  const fill = makeVerticalGradient(canvas, 'rgba(249, 115, 22, 0.28)', 'rgba(249, 115, 22, 0.00)');

  return new Chart(canvas, {
    type: 'line',
    data: {
      labels: labels || [],
      datasets: [{
        label: label,
        data: data || [],
        borderColor: stroke,
        backgroundColor: fill,
        borderWidth: 2.5,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#09090b',
        pointBorderColor: stroke,
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: stroke,
        pointHoverBorderColor: '#F5F5F7'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: Boolean(label) }
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: sgChartColors.neutral }
        },
        y: {
          beginAtZero: true,
          grid: { color: sgChartColors.grid },
          border: { display: false },
          ticks: { color: sgChartColors.neutralDim }
        }
      }
    }
  });
}

/**
 * Stylized Multi-Bar Chart
 */
function createMultiBarChart(canvasId, labels, datasets) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  const styledDatasets = (datasets || []).map((ds, idx) => ({
    label: ds.label || `Dataset ${idx + 1}`,
    data: ds.data || [],
    backgroundColor: ds.backgroundColor || sgPalette[idx % sgPalette.length],
    borderRadius: 8,
    maxBarThickness: 34
  }));

  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels: labels || [],
      datasets: styledDatasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: sgChartColors.neutral }
        },
        y: {
          beginAtZero: true,
          grid: { color: sgChartColors.grid },
          border: { display: false },
          ticks: { color: sgChartColors.neutralDim, precision: 0 }
        }
      }
    }
  });
}

/**
 * Stylized Pie Chart
 */
function createPieChart(canvasId, labels, data, colors = sgPalette) {
  const canvas = getCanvasAndDestroyExisting(canvasId);
  if (!canvas) return null;

  return new Chart(canvas, {
    type: 'pie',
    data: {
      labels: labels || [],
      datasets: [{
        data: data || [],
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: '#0b0b0e',
        hoverOffset: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}
