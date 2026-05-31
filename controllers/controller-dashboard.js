// ==========================================================================
// DASHBOARD CONTROLLER (Dashboard View Logic)
// ==========================================================================

// Global chart references attached to window to ensure cross-module access
window.doughnutChartInstance = null;
window.lineChartInstance = null;

/**
 * Helper: Build SVG Sparklines dynamically for the best UI aesthetics
 */
window.generateSparkline = function(points, width = 70, height = 24) {
  if (!points || points.length < 2) return '';
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min === 0 ? 1 : max - min;

  const xStep = width / (points.length - 1);
  const normalizedPoints = points.map((p, index) => {
    const x = index * xStep;
    const y = height - ((p - min) / range) * (height - 4) - 2; // Keep 2px padding
    return `${x},${y}`;
  });

  return `
    <svg class="sparkline-svg" viewBox="0 0 ${width} ${height}">
      <polyline points="${normalizedPoints.join(' ')}"></polyline>
      <!-- Endpoint glowing indicator -->
      <circle cx="${width}" cy="${height - ((points[points.length - 1] - min) / range) * (height - 4) - 2}" r="2" fill="var(--success)"></circle>
    </svg>
  `;
};

/**
 * Dynamic Render of Dashboard Page Data
 */
window.renderDashboardData = function() {
  const data = getData();

  // Set KPI metric values
  document.getElementById('kpi-total-suppliers').textContent = data.kpis.totalSuppliers;
  document.getElementById('kpi-active-suppliers').textContent = data.kpis.activeSuppliers;
  document.getElementById('kpi-passive-suppliers').textContent = data.kpis.passiveSuppliers;
  document.getElementById('kpi-avg-score').textContent = data.kpis.avgScore.toString().replace('.', ',');
  document.getElementById('kpi-total-audits').textContent = data.kpis.totalAudits;
  document.getElementById('kpi-planned-audits').textContent = data.kpis.plannedAudits;
  document.getElementById('kpi-completed-audits').textContent = data.kpis.completedAudits;
  document.getElementById('kpi-total-ncs').textContent = data.kpis.totalNcs;
  document.getElementById('kpi-open-ncs').textContent = data.kpis.openNcs;
  document.getElementById('kpi-closed-ncs').textContent = data.kpis.closedNcs;
  document.getElementById('kpi-delivery-rate').textContent = data.kpis.deliveryRate;

  // Render Top Suppliers Table
  const topSuppliersBody = document.getElementById('top-suppliers-tbody');
  if (topSuppliersBody) {
    topSuppliersBody.innerHTML = '';
    data.suppliers.forEach((s) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="td-rank">${s.rank}</td>
        <td class="td-supplier">${s.name}</td>
        <td class="td-category">${s.category}</td>
        <td class="td-score">${s.score.toString().replace('.', ',')}</td>
        <td class="u-36c2cc87">
          ${window.generateSparkline(s.trend)}
        </td>
      `;
      topSuppliersBody.appendChild(tr);
    });
  }

  // Render Upcoming Audits List
  const upcomingAuditsList = document.getElementById('upcoming-audits-list');
  if (upcomingAuditsList) {
    upcomingAuditsList.innerHTML = '';
    data.audits.forEach((a) => {
      const item = document.createElement('div');
      item.className = 'audit-item';
      item.innerHTML = `
        <div class="audit-date-box">
          <span class="audit-day">${a.date}</span>
          <span class="audit-month">${a.month}</span>
        </div>
        <div class="audit-info">
          <span class="audit-supplier">${a.supplier}</span>
          <div class="audit-meta">
            <span>${a.type}</span>
            <span class="audit-bullet"></span>
            <span>Denetçi: ${a.auditor}</span>
          </div>
        </div>
        <span class="badge planned">Planlandı</span>
      `;
      upcomingAuditsList.appendChild(item);
    });
  }

  // Render Recent Non-Conformances List
  const recentNcsList = document.getElementById('recent-ncs-list');
  if (recentNcsList) {
    recentNcsList.innerHTML = '';
    data.ncs.forEach((nc) => {
      const severityClass = nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Orta' ? 'medium' : 'low');
      const item = document.createElement('div');
      item.className = 'nc-item';
      item.innerHTML = `
        <div class="nc-content">
          <span class="nc-title">${nc.supplier} - ${nc.description}</span>
          <div class="nc-meta">
            <span>${nc.category}</span>
            <span class="audit-bullet"></span>
            <span>${nc.date}</span>
          </div>
        </div>
        <span class="badge ${severityClass}">${nc.severity}</span>
      `;
      recentNcsList.appendChild(item);
    });
  }

  // Render Performance Criteria List (Progress Bars)
  const criteriaListContainer = document.getElementById('criteria-list-container');
  if (criteriaListContainer) {
    criteriaListContainer.innerHTML = '';
    data.criteria.forEach((c) => {
      const item = document.createElement('div');
      item.className = 'criteria-item';
      item.innerHTML = `
        <div class="criteria-info">
          <span class="criteria-name">${c.name}</span>
          <span class="criteria-value">${c.score.toString().replace('.', ',')}%</span>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: 0%; background-color: ${c.color};"></div>
        </div>
      `;
      criteriaListContainer.appendChild(item);

      // Trigger animation reflow to create dynamic animated progress bar entry
      setTimeout(() => {
        const fillBar = item.querySelector('.progress-bar-fill');
        if (fillBar) fillBar.style.width = `${c.score}%`;
      }, 100);
    });
  }

  // Render Dynamic Custom Doughnut Chart Legend
  const legendContainer = document.getElementById('doughnut-legend-container');
  if (legendContainer) {
    legendContainer.innerHTML = '';
    data.distribution.forEach((item) => {
      const legendItem = document.createElement('div');
      legendItem.className = 'doughnut-legend-item';
      legendItem.innerHTML = `
        <div class="legend-label-group">
          <div class="legend-color-dot" style="background-color: ${item.color};"></div>
          <span class="legend-label">${item.label}</span>
        </div>
        <div class="legend-values">
          <span>${item.count}</span>
          <span class="legend-percentage">(${item.percentage}%)</span>
        </div>
      `;
      legendContainer.appendChild(legendItem);
    });
  }

  // Init ChartJS Charts
  window.initDoughnutChart(data.distribution, data.kpis.totalSuppliers);
  window.initLineTrendChart(data.trend);

  // Re-trigger Lucide Icons instantiation
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
};

/**
 * Chart.js Doughnut rendering
 */
window.initDoughnutChart = function(distributionData, totalCount) {
  const canvas = document.getElementById('doughnut-distribution');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (window.doughnutChartInstance) {
    window.doughnutChartInstance.destroy();
  }

  const labels = distributionData.map(d => d.label);
  const dataValues = distributionData.map(d => d.count);
  const backgroundColors = distributionData.map(d => d.color);

  // Custom center text plugin for Chart.js
  const centerTextPlugin = {
    id: 'centerText',
    afterDraw(chart) {
      const { ctx, chartArea: { left, right, top, bottom, width, height } } = chart;
      ctx.save();

      // Render value number
      ctx.font = '700 24px "Inter", sans-serif';
      ctx.fillStyle = '#1e293b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      ctx.fillText(totalCount.toString(), centerX, centerY - 6);

      // Render label
      ctx.font = '500 11px "Inter", sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.fillText('Tedarikçi', centerX, centerY + 14);
      ctx.restore();
    }
  };

  window.doughnutChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: dataValues,
        backgroundColor: backgroundColors,
        borderWidth: 3,
        borderColor: '#ffffff',
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '76%',
      plugins: {
        legend: {
          display: false // We use custom HTML legend instead
        },
        tooltip: {
          enabled: true,
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          padding: 10,
          cornerRadius: 6,
          boxWidth: 8,
          boxHeight: 8,
          boxPadding: 4,
          borderColor: '#e2e8f0',
          borderWidth: 1
        }
      }
    },
    plugins: [centerTextPlugin]
  });
};

/**
 * Chart.js Line Trend chart rendering
 */
window.initLineTrendChart = function(trendData) {
  const canvas = document.getElementById('line-trend-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (window.lineChartInstance) {
    window.lineChartInstance.destroy();
  }

  // Create a smooth gradient fill for the premium line area
  const gradient = ctx.createLinearGradient(0, 0, 0, 220);
  gradient.addColorStop(0, 'rgba(30, 111, 253, 0.25)');
  gradient.addColorStop(1, 'rgba(30, 111, 253, 0.00)');

  window.lineChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: trendData.labels,
      datasets: [{
        label: 'Ortalama Performans Puanı',
        data: trendData.data,
        fill: true,
        backgroundColor: gradient,
        borderColor: '#1e6ffd',
        borderWidth: 3,
        tension: 0.4, // Smooth curved line
        pointBackgroundColor: '#1e6ffd',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointHoverBorderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            boxWidth: 16,
            boxHeight: 3,
            useBorderRadius: true,
            borderRadius: 2,
            font: {
              family: 'Inter',
              size: 11,
              weight: '500'
            },
            color: '#64748b'
          }
        },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          padding: 10,
          cornerRadius: 6,
          borderColor: '#e2e8f0',
          borderWidth: 1,
          callbacks: {
            label: function (context) {
              return ` Ortalama Puan: ${context.raw.toString().replace('.', ',')}`;
            }
          }
        }
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            stepSize: 20,
            color: '#94a3b8',
            font: {
              family: 'Inter',
              size: 11
            }
          },
          grid: {
            color: '#f1f5f9'
          },
          border: {
            dash: [4, 4],
            color: 'transparent'
          }
        },
        x: {
          ticks: {
            color: '#94a3b8',
            font: {
              family: 'Inter',
              size: 11
            }
          },
          grid: {
            display: false
          },
          border: {
            color: 'transparent'
          }
        }
      }
    }
  });
};
