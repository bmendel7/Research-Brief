// Chart.js domain visualizations
// Creates one chart per domain with appropriate chart type

const domainCharts = {};

// Shared chart defaults for dark theme
function getChartDefaults() {
  return {
    color: '#94a3b8',
    borderColor: 'rgba(255, 255, 255, 0.06)',
    font: {
      family: "'Inter', sans-serif"
    }
  };
}

// Create a chart for a specific domain
function initDomainChart(domain) {
  const canvasId = `chart-${domain.id}`;
  const canvas = document.getElementById(canvasId);
  if (!canvas || domainCharts[domain.id]) return;

  const ctx = canvas.getContext('2d');
  const config = domain.chartConfig;
  const defaults = getChartDefaults();
  let chartOptions;

  switch (domain.chartType) {
    case 'bar':
      chartOptions = createBarChart(config, domain.color, domain.colorRGB, defaults);
      break;
    case 'doughnut':
      chartOptions = createDoughnutChart(config, defaults);
      break;
    case 'radar':
      chartOptions = createRadarChart(config, domain.color, domain.colorRGB, defaults);
      break;
    case 'line':
      chartOptions = createLineChart(config, domain.color, domain.colorRGB, defaults);
      break;
    default:
      return;
  }

  domainCharts[domain.id] = new Chart(ctx, chartOptions);
}

function createBarChart(config, color, colorRGB, defaults) {
  return {
    type: 'bar',
    data: {
      labels: config.labels,
      datasets: [{
        label: config.yLabel,
        data: config.data,
        backgroundColor: `rgba(${colorRGB}, 0.6)`,
        borderColor: color,
        borderWidth: 1,
        borderRadius: 4,
        hoverBackgroundColor: `rgba(${colorRGB}, 0.85)`
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: config.title,
          color: defaults.color,
          font: { ...defaults.font, size: 13, weight: '600' },
          padding: { bottom: 16 }
        }
      },
      scales: {
        x: {
          grid: { color: defaults.borderColor },
          ticks: { color: defaults.color, font: { size: 11 } }
        },
        y: {
          grid: { color: defaults.borderColor },
          ticks: { color: defaults.color, font: { size: 11 } },
          title: {
            display: true,
            text: config.yLabel,
            color: defaults.color,
            font: { size: 11 }
          }
        }
      }
    }
  };
}

function createDoughnutChart(config, defaults) {
  return {
    type: 'doughnut',
    data: {
      labels: config.labels,
      datasets: [{
        data: config.data,
        backgroundColor: config.colors,
        borderColor: '#151929',
        borderWidth: 2,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '55%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: defaults.color,
            font: { ...defaults.font, size: 11 },
            padding: 12,
            usePointStyle: true,
            pointStyleWidth: 10
          }
        },
        title: {
          display: true,
          text: config.title,
          color: defaults.color,
          font: { ...defaults.font, size: 13, weight: '600' },
          padding: { bottom: 16 }
        }
      }
    }
  };
}

function createRadarChart(config, color, colorRGB, defaults) {
  return {
    type: 'radar',
    data: {
      labels: config.labels,
      datasets: config.datasets.map((ds, i) => ({
        label: ds.label,
        data: ds.data,
        borderColor: i === 0 ? color : '#64748b',
        backgroundColor: i === 0 ? `rgba(${colorRGB}, 0.2)` : 'rgba(100, 116, 139, 0.1)',
        borderWidth: 2,
        pointBackgroundColor: i === 0 ? color : '#64748b',
        pointBorderColor: '#151929',
        pointRadius: 4,
        pointHoverRadius: 6
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: defaults.color,
            font: { ...defaults.font, size: 11 },
            padding: 16,
            usePointStyle: true
          }
        },
        title: {
          display: true,
          text: config.title,
          color: defaults.color,
          font: { ...defaults.font, size: 13, weight: '600' },
          padding: { bottom: 8 }
        }
      },
      scales: {
        r: {
          angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
          grid: { color: 'rgba(255, 255, 255, 0.06)' },
          pointLabels: {
            color: defaults.color,
            font: { ...defaults.font, size: 10 }
          },
          ticks: {
            color: '#64748b',
            backdropColor: 'transparent',
            font: { size: 9 }
          },
          suggestedMin: 0,
          suggestedMax: 100
        }
      }
    }
  };
}

function createLineChart(config, color, colorRGB, defaults) {
  return {
    type: 'line',
    data: {
      labels: config.labels,
      datasets: [{
        label: config.yLabel,
        data: config.data,
        borderColor: color,
        backgroundColor: `rgba(${colorRGB}, 0.15)`,
        borderWidth: 2.5,
        fill: true,
        tension: 0.35,
        pointBackgroundColor: color,
        pointBorderColor: '#151929',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: config.title,
          color: defaults.color,
          font: { ...defaults.font, size: 13, weight: '600' },
          padding: { bottom: 16 }
        }
      },
      scales: {
        x: {
          grid: { color: defaults.borderColor },
          ticks: { color: defaults.color, font: { size: 11 } }
        },
        y: {
          grid: { color: defaults.borderColor },
          ticks: { color: defaults.color, font: { size: 11 } },
          title: {
            display: true,
            text: config.yLabel,
            color: defaults.color,
            font: { size: 11 }
          }
        }
      }
    }
  };
}
