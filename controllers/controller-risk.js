// ==========================================================================
// RISK CONTROLLER
// ==========================================================================



    // ==========================================
    // Risk Değerlendirme Rendering & Actions
    // ==========================================
    let riskCurrentPage = 1;
    let riskLimit = 10;
    let riskSelectedMatrixCell = null; // coordinate string: "likelihoodximpact" e.g., "3x5"

    function getInitials(name) {
      if (!name) return "";
      const parts = name.split(" ");
      return parts.map(p => p[0]).join("").toUpperCase().slice(0, 2);
    }

    function renderRiskData() {
      const dataStore = getData();
      const riskList = dataStore.riskDegerlendirmeleri || [];
      const suppliers = dataStore.suppliers || [];

      // 1. Fill filter dropdowns (Supplier) dynamically
      const supplierSelect = document.getElementById('risk-filter-supplier');
      if (supplierSelect && supplierSelect.options.length <= 1) {
        supplierSelect.innerHTML = '<option value="">Tedarikçi (Tümü)</option>';
        const sortedSuppliers = [...new Set(suppliers.map(s => s.name))].sort();
        sortedSuppliers.forEach(name => {
          const opt = document.createElement('option');
          opt.value = name;
          opt.textContent = name;
          supplierSelect.appendChild(opt);
        });
      }

      // 2. Fetch filters
      const searchVal = document.getElementById('risk-search-input').value.toLowerCase().trim();
      const filterSupplier = document.getElementById('risk-filter-supplier').value;
      const filterCategory = document.getElementById('risk-filter-category').value;
      const filterOwner = document.getElementById('risk-filter-owner').value;
      const filterSeverity = document.getElementById('risk-filter-severity').value;
      const filterDate = document.getElementById('risk-filter-date').value;

      // 3. Filter data list
      let filtered = riskList.filter(item => {
        // Search filter
        if (searchVal) {
          const nameMatch = item.title.toLowerCase().includes(searchVal);
          const supplierMatch = item.supplierName.toLowerCase().includes(searchVal);
          const noMatch = item.riskNo.toLowerCase().includes(searchVal);
          if (!nameMatch && !supplierMatch && !noMatch) return false;
        }

        // Dropdown filters
        if (filterSupplier && item.supplierName !== filterSupplier) return false;
        if (filterCategory && item.category !== filterCategory) return false;
        if (filterOwner && item.responsible !== filterOwner) return false;
        
        // Severity mapping score
        const score = item.likelihood * item.impact;
        let severity = 'Kabul Edilebilir';
        if (score >= 15) severity = 'Yüksek';
        else if (score >= 8) severity = 'Orta';
        else if (score >= 3) severity = 'Düşük';

        if (filterSeverity && severity !== filterSeverity) return false;

        // Date filter
        if (filterDate && item.date !== filterDate) return false;

        // Active matrix cell filter
        if (riskSelectedMatrixCell) {
          const [l, imp] = riskSelectedMatrixCell.split('x').map(Number);
          if (item.likelihood !== l || item.impact !== imp) return false;
        }

        return true;
      });

      // 4. Update KPI metrics dynamically based on ALL risks
      let total = riskList.length;
      let high = 0, medium = 0, low = 0, acceptable = 0;
      riskList.forEach(item => {
        const sc = item.likelihood * item.impact;
        if (sc >= 15) high++;
        else if (sc >= 8) medium++;
        else if (sc >= 3) low++;
        else acceptable++;
      });

      document.getElementById('kpi-total-risks').textContent = total;
      document.getElementById('kpi-high-risks').textContent = high;
      document.getElementById('kpi-medium-risks').textContent = medium;
      document.getElementById('kpi-low-risks').textContent = low;
      document.getElementById('kpi-acceptable-risks').textContent = acceptable;

      // Update donut center & legend
      const donutCenter = document.getElementById('donut-center-total');
      if (donutCenter) donutCenter.textContent = total;
      const pct = (v) => total > 0 ? (v / total * 100).toFixed(1).replace('.', ',') : '0';
      const legendHigh = document.getElementById('legend-high-count');
      if (legendHigh) legendHigh.textContent = `${high} (%${pct(high)})`;
      const legendMed = document.getElementById('legend-medium-count');
      if (legendMed) legendMed.textContent = `${medium} (%${pct(medium)})`;
      const legendLow = document.getElementById('legend-low-count');
      if (legendLow) legendLow.textContent = `${low} (%${pct(low)})`;
      const legendAcc = document.getElementById('legend-acceptable-count');
      if (legendAcc) legendAcc.textContent = `${acceptable} (%${pct(acceptable)})`;

      // Update risk summary stats
      let maxScore = 0, sumScore = 0;
      riskList.forEach(item => {
        const sc = item.likelihood * item.impact;
        if (sc > maxScore) maxScore = sc;
        sumScore += sc;
      });
      const avgScore = total > 0 ? (sumScore / total).toFixed(1).replace('.', ',') : '0';
      const summaryMax = document.getElementById('risk-summary-max');
      if (summaryMax) summaryMax.textContent = maxScore;
      const summaryAvg = document.getElementById('risk-summary-avg');
      if (summaryAvg) summaryAvg.textContent = avgScore;
      const summaryTotal = document.getElementById('risk-summary-total');
      if (summaryTotal) summaryTotal.textContent = total;

      // 5. Update 5x5 Matrix Cell Counts based on overall risks
      const cells = document.querySelectorAll('.risk-matrix-cell');
      cells.forEach(cell => {
        const l = parseInt(cell.getAttribute('data-likelihood'));
        const imp = parseInt(cell.getAttribute('data-impact'));
        const cellCount = riskList.filter(x => x.likelihood === l && x.impact === imp).length;
        cell.querySelector('.cell-count').textContent = cellCount;
      });

      // 6. Pagination & Limits
      const maxPage = Math.max(1, Math.ceil(filtered.length / riskLimit));
      if (riskCurrentPage > maxPage) riskCurrentPage = maxPage;

      const startIdx = (riskCurrentPage - 1) * riskLimit;
      const paginated = filtered.slice(startIdx, startIdx + riskLimit);

      // Update showing label
      const showStart = filtered.length === 0 ? 0 : startIdx + 1;
      const showEnd = Math.min(filtered.length, startIdx + riskLimit);
      document.getElementById('risk-showing-range').textContent = `${showStart}-${showEnd}`;
      document.getElementById('risk-total-count').textContent = filtered.length;
      document.getElementById('risk-list-table-count').textContent = `Toplam ${filtered.length} risk kaydı listeleniyor.`;

      // 7. Render Table Rows
      const tbody = document.getElementById('risk-table-body');
      tbody.innerHTML = '';

      if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="12" class="u-db682138">Eşleşen risk değerlendirmesi bulunamadı.</td></tr>`;
      } else {
        paginated.forEach(item => {
          const score = item.likelihood * item.impact;
          let level = 'Kabul Edilebilir';
          let levelClass = 'status-badge text-status-success';
          if (score >= 15) {
            level = 'Yüksek';
            levelClass = 'status-badge text-status-critical';
          } else if (score >= 8) {
            level = 'Orta';
            levelClass = 'status-badge text-status-warning';
          } else if (score >= 3) {
            level = 'Düşük';
            levelClass = 'status-badge text-status-active';
          }

          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="u-02166d15">${item.riskNo}</td>
            <td class="u-efb0a2d3">${item.title}</td>
            <td>${item.supplierName}</td>
            <td><span class="category-badge">${item.category}</span></td>
            <td class="u-150cc037">${item.likelihood}</td>
            <td class="u-150cc037">${item.impact}</td>
            <td class="u-7023da70"><span class="u-08d7e565">${score}</span></td>
            <td><span class="${levelClass}">${level}</span></td>
            <td>
              <div class="u-6b551596">
                <div class="avatar-circle-sm u-019b3272">
                  ${item.responsibleAvatar 
                    ? `<img src="${item.responsibleAvatar}" class="avatar-circle-sm u-0ef8888d" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` 
                    : ''
                  }
                  <span class="avatar-fallback-sm" style="width: 26px; height: 26px; font-size: 10px; font-weight: 600; display: ${item.responsibleAvatar ? 'none' : 'flex'}; background: var(--bg-hover); color: var(--text-color); border-radius: 50%; justify-content: center; align-items: center;">${getInitials(item.responsible)}</span>
                </div>
                <span class="u-0647a4d9">${item.responsible}</span>
              </div>
            </td>
            <td>${item.date}</td>
            <td><span class="status-badge text-status-active">${item.status}</span></td>
            <td class="u-7023da70">
              <button class="btn btn-secondary delete-risk-btn u-0bfb583e" data-no="${item.riskNo}"><i data-lucide="trash-2" class="u-ef38e486"></i></button>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }

      // Re-trigger Lucide Icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // 8. Render Pagination Controls
      const pControls = document.getElementById('risk-pagination-controls');
      if (pControls) {
        pControls.innerHTML = '';

        const leftBtn = document.createElement('button');
        leftBtn.className = `dfa-page-btn ${riskCurrentPage === 1 ? 'disabled' : ''}`;
        leftBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
        leftBtn.addEventListener('click', () => {
          if (riskCurrentPage > 1) {
            riskCurrentPage--;
            renderRiskData();
          }
        });
        pControls.appendChild(leftBtn);

        for (let i = 1; i <= maxPage; i++) {
          const pageBtn = document.createElement('button');
          pageBtn.className = `dfa-page-btn ${riskCurrentPage === i ? 'active' : ''}`;
          pageBtn.textContent = i;
          pageBtn.addEventListener('click', () => {
            riskCurrentPage = i;
            renderRiskData();
          });
          pControls.appendChild(pageBtn);
        }

        const rightBtn = document.createElement('button');
        rightBtn.className = `dfa-page-btn ${riskCurrentPage === maxPage ? 'disabled' : ''}`;
        rightBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
        rightBtn.addEventListener('click', () => {
          if (riskCurrentPage < maxPage) {
            riskCurrentPage++;
            renderRiskData();
          }
        });
        pControls.appendChild(rightBtn);
      }

      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // 9. Render sidebar stats
      renderRiskSidebarContent(filtered);
    }

    function renderRiskSidebarContent(filtered) {
      // 1. Process Kategori Distribution
      const catCounts = {};
      filtered.forEach(x => {
        catCounts[x.category] = (catCounts[x.category] || 0) + 1;
      });

      const catContainer = document.getElementById('risk-category-bars-container');
      if (catContainer) {
        catContainer.innerHTML = '';
        const defaultCats = ["Tedarik Zinciri", "Kalite", "Finansal", "Uyum", "Bilgi Güvenliği"];
        const colors = ["#1e6ffd", "#10b981", "#f59e0b", "#8b5cf6", "#14b8a6"];

        defaultCats.forEach((cat, idx) => {
          const count = catCounts[cat] || 0;
          const totalCount = filtered.length || 1;
          const percentage = Math.round((count / totalCount) * 100);

          const bar = document.createElement('div');
          bar.className = 'risk-category-item';
          bar.innerHTML = `
            <div class="risk-category-header">
              <span>${cat}</span>
              <span class="u-93d1d394">%${percentage} (${count})</span>
            </div>
            <div class="risk-category-bar-bg">
              <div class="risk-category-bar-fill" style="width: ${percentage}%; background-color: ${colors[idx % colors.length]};"></div>
            </div>
          `;
          catContainer.appendChild(bar);
        });
      }

      // 2. Render Upcoming Evaluations
      const upcomingContainer = document.getElementById('upcoming-assessments-container');
      if (upcomingContainer) {
        upcomingContainer.innerHTML = '';
        const upcomingItems = [
          { date: "02", month: "Haz", year: "2024", supplier: "ABC Makine Ltd.", title: "Hammadde tedarikinde gecikme", severity: "Yüksek" },
          { date: "05", month: "Haz", year: "2024", supplier: "Kalite Parça San. ve Tic. Ltd.", title: "Yasal mevzuata uyum riski", severity: "Orta" },
          { date: "07", month: "Haz", year: "2024", supplier: "Mekanik Sistemler Ltd.", title: "Üretim kapasite yetersizliği", severity: "Düşük" }
        ];

        upcomingItems.forEach(item => {
          const card = document.createElement('div');
          card.className = 'upcoming-assessment-item';
          card.innerHTML = `
            <div class="upcoming-assessment-date">
              <span>${item.date}</span>
              <span class="u-48b6f500">${item.month}</span>
            </div>
            <div class="upcoming-assessment-details">
              <div class="upcoming-assessment-title">${item.title}</div>
              <div class="upcoming-assessment-supplier">${item.supplier}</div>
            </div>
            <div>
              <span class="status-badge text-status-${item.severity === 'Yüksek' ? 'critical' : item.severity === 'Orta' ? 'warning' : 'active'} u-1ab1cde4">${item.severity}</span>
            </div>
          `;
          upcomingContainer.appendChild(card);
        });
      }
    }

    function renderRiskCharts() {
      if (typeof Chart === 'undefined') return;
      const dataStore = getData();
      const risks = dataStore.riskDegerlendirmeleri || [];

      // Calculate levels
      let high = 0, medium = 0, low = 0, acceptable = 0;
      risks.forEach(item => {
        const sc = item.likelihood * item.impact;
        if (sc >= 15) high++;
        else if (sc >= 8) medium++;
        else if (sc >= 3) low++;
        else acceptable++;
      });

      // 1. Donut Chart
      const donutCtx = document.getElementById('risk-level-donut-chart');
      if (donutCtx) {
        if (riskDonutChartInstance) {
          riskDonutChartInstance.destroy();
        }

        riskDonutChartInstance = new Chart(donutCtx, {
          type: 'doughnut',
          data: {
            labels: ['Yüksek', 'Orta', 'Düşük', 'Kabul Edilebilir'],
            datasets: [{
              data: [high, medium, low, acceptable],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6', '#10b981'],
              borderWidth: 0,
              hoverOffset: 4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // 2. Line Chart (Historical Trends)
      const lineCtx = document.getElementById('risk-trend-line-chart');
      if (lineCtx) {
        if (riskTrendLineChartInstance) {
          riskTrendLineChartInstance.destroy();
        }

        riskTrendLineChartInstance = new Chart(lineCtx, {
          type: 'line',
          data: {
            labels: ['Ara 2023', 'Oca 2024', 'Şub 2024', 'Mar 2024', 'Nis 2024', 'May 2024'],
            datasets: [
              {
                label: 'Toplam Risk',
                data: [25, 30, 32, 34, 36, 38],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.05)',
                borderWidth: 2,
                tension: 0.4,
                fill: false
              },
              {
                label: 'Yüksek',
                data: [3, 4, 5, 5, 6, 7],
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.05)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
              },
              {
                label: 'Orta',
                data: [12, 14, 15, 16, 17, 18],
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.05)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
              },
              {
                label: 'Düşük',
                data: [8, 9, 8, 9, 9, 10],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
              },
              {
                label: 'Kabul Edilebilir',
                data: [2, 3, 4, 4, 4, 3],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.05)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: { mode: 'index', intersect: false }
            },
            scales: {
              x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 10 } } },
              y: { grid: { color: 'rgba(148, 163, 184, 0.1)' }, ticks: { color: '#64748b', font: { size: 10 }, stepSize: 5 } }
            }
          }
        });
      }
    }

    function initRiskEvents() {
      // 1. Live search & filters
      const search = document.getElementById('risk-search-input');
      const supplier = document.getElementById('risk-filter-supplier');
      const category = document.getElementById('risk-filter-category');
      const owner = document.getElementById('risk-filter-owner');
      const severity = document.getElementById('risk-filter-severity');
      const dateVal = document.getElementById('risk-filter-date');
      const limit = document.getElementById('risk-limit-select');

      const triggerFilter = () => {
        riskCurrentPage = 1;
        renderRiskData();
      };

      if (search) search.addEventListener('input', triggerFilter);
      if (supplier) supplier.addEventListener('change', triggerFilter);
      if (category) category.addEventListener('change', triggerFilter);
      if (owner) owner.addEventListener('change', triggerFilter);
      if (severity) severity.addEventListener('change', triggerFilter);
      if (dateVal) dateVal.addEventListener('input', triggerFilter);
      if (limit) limit.addEventListener('change', (e) => {
        riskLimit = parseInt(e.target.value) || 10;
        triggerFilter();
      });

      // Clear filters button
      const clearBtn = document.getElementById('risk-clear-filters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (search) search.value = '';
          if (supplier) supplier.value = '';
          if (category) category.value = '';
          if (owner) owner.value = '';
          if (severity) severity.value = '';
          if (dateVal) dateVal.value = '';
          
          // Clear active matrix class
          riskSelectedMatrixCell = null;
          document.querySelectorAll('.risk-matrix-cell').forEach(c => c.classList.remove('active-cell'));

          triggerFilter();
        });
      }

      // 2. Interactive Risk Matrix Clicks
      const matrixCells = document.querySelectorAll('.risk-matrix-cell');
      matrixCells.forEach(cell => {
        cell.addEventListener('click', () => {
          const l = cell.getAttribute('data-likelihood');
          const imp = cell.getAttribute('data-impact');
          const coord = `${l}x${imp}`;

          if (riskSelectedMatrixCell === coord) {
            riskSelectedMatrixCell = null;
            cell.classList.remove('active-cell');
          } else {
            matrixCells.forEach(c => c.classList.remove('active-cell'));
            riskSelectedMatrixCell = coord;
            cell.classList.add('active-cell');
          }

          triggerFilter();
        });
      });

      function makeSelectSearchable(selectId, placeholderText) {
        const selectEl = document.getElementById(selectId);
        if (!selectEl) return;

        // Check if already made searchable
        if (selectEl.nextElementSibling && selectEl.nextElementSibling.classList.contains('searchable-select-wrapper')) {
          return; // Already initialized
        }

        // Hide native select
        selectEl.style.display = 'none';

        // Hide sibling icons inside parent risk-input-wrapper
        const siblingIcons = selectEl.parentNode.querySelectorAll('i[data-lucide], svg.lucide');
        siblingIcons.forEach(icon => {
          icon.style.display = 'none';
        });

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'searchable-select-wrapper';

        // Create input
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'searchable-select-input';
        input.placeholder = placeholderText || (selectEl.options[0] ? selectEl.options[0].textContent : 'Seçiniz...');
        input.autocomplete = 'off';

        // Set initial value
        if (selectEl.value && selectEl.selectedIndex >= 0) {
          input.value = selectEl.options[selectEl.selectedIndex].textContent;
        }

        // Create Chevron
        const chevron = document.createElement('i');
        chevron.setAttribute('data-lucide', (selectId.includes('supplier') || selectId.includes('responsible')) ? 'search' : 'chevron-down');
        chevron.style.position = 'absolute';
        chevron.style.right = '14px';
        chevron.style.top = '50%';
        chevron.style.transform = 'translateY(-50%)';
        chevron.style.pointerEvents = 'none';
        chevron.style.color = '#94a3b8';
        chevron.style.width = '16px';
        chevron.style.height = '16px';

        // Create dropdown
        const dropdown = document.createElement('div');
        dropdown.className = 'searchable-select-dropdown';

        wrapper.appendChild(input);
        wrapper.appendChild(chevron);
        wrapper.appendChild(dropdown);

        // Insert wrapper after selectEl
        selectEl.parentNode.insertBefore(wrapper, selectEl.nextSibling);

        // Expose a quick reset helper on the select element itself
        selectEl.syncSearchableValue = () => {
          if (selectEl.selectedIndex < 0 || (selectEl.selectedIndex === 0 && selectEl.options[0].value === '')) {
            input.value = '';
          } else {
            input.value = selectEl.options[selectEl.selectedIndex].textContent;
          }
        };

        // Re-instantiate icons
        if (window.lucide) {
          window.lucide.createIcons({
            attrs: {
              class: 'lucide-icon'
            },
            nameAttr: 'data-lucide',
            nodeList: [chevron]
          });
        }

        let highlightedIndex = -1;
        let currentOptions = [];

        const rebuildDropdownOptions = () => {
          dropdown.innerHTML = '';
          const options = Array.from(selectEl.options);
          
          const filterText = input.value.trim().toLowerCase();
          
          const validOptions = options.filter((opt, idx) => {
            if (idx === 0 && opt.value === '') return false;
            return opt.textContent.toLowerCase().includes(filterText);
          });

          currentOptions = validOptions;

          if (validOptions.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'searchable-select-no-results';
            noResults.textContent = 'Sonuç bulunamadı';
            dropdown.appendChild(noResults);
            return;
          }

          validOptions.forEach((opt, idx) => {
            const optDiv = document.createElement('div');
            optDiv.className = 'searchable-select-option';
            if (selectEl.value === opt.value) {
              optDiv.classList.add('selected');
            }
            optDiv.textContent = opt.textContent;
            
            optDiv.addEventListener('mousedown', (e) => {
              e.preventDefault();
              selectOption(opt);
            });

            dropdown.appendChild(optDiv);
          });
        };

        const selectOption = (opt) => {
          input.value = opt.textContent;
          selectEl.value = opt.value;
          
          const changeEvent = new Event('change', { bubbles: true });
          selectEl.dispatchEvent(changeEvent);
          
          closeDropdown();
        };

        const openDropdown = () => {
          dropdown.classList.add('open');
          rebuildDropdownOptions();
          highlightedIndex = -1;
        };

        const closeDropdown = () => {
          dropdown.classList.remove('open');
          if (selectEl.selectedIndex < 0 || (selectEl.selectedIndex === 0 && selectEl.options[0].value === '')) {
            input.value = '';
          } else {
            input.value = selectEl.options[selectEl.selectedIndex].textContent;
          }
        };

        input.addEventListener('focus', openDropdown);
        input.addEventListener('click', openDropdown);
        
        input.addEventListener('blur', () => {
          setTimeout(closeDropdown, 200);
        });

        input.addEventListener('input', () => {
          if (!dropdown.classList.contains('open')) {
            dropdown.classList.add('open');
          }
          rebuildDropdownOptions();
        });

        input.addEventListener('keydown', (e) => {
          if (!dropdown.classList.contains('open')) {
            if (e.key === 'ArrowDown' || e.key === 'Enter') {
              openDropdown();
              e.preventDefault();
            }
            return;
          }

          const items = dropdown.querySelectorAll('.searchable-select-option');
          if (items.length === 0) return;

          if (e.key === 'ArrowDown') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex + 1) % items.length;
            updateHighlight(items);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
            updateHighlight(items);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            if (highlightedIndex >= 0 && highlightedIndex < currentOptions.length) {
              selectOption(currentOptions[highlightedIndex]);
            } else if (currentOptions.length > 0) {
              selectOption(currentOptions[0]);
            }
          } else if (e.key === 'Escape') {
            closeDropdown();
            input.blur();
          }
        });

        const updateHighlight = (items) => {
          items.forEach((item, idx) => {
            if (idx === highlightedIndex) {
              item.classList.add('highlighted');
              item.scrollIntoView({ block: 'nearest' });
            } else {
              item.classList.remove('highlighted');
            }
          });
        };
      }

      function makeSelectMultiSearchable(selectId, placeholderText) {
        const selectEl = document.getElementById(selectId);
        if (!selectEl) return;

        // Check if already made searchable
        if (selectEl.nextElementSibling && selectEl.nextElementSibling.classList.contains('searchable-multi-wrapper')) {
          return;
        }

        // Hide native select
        selectEl.style.display = 'none';

        // Hide sibling icons inside parent risk-input-wrapper
        const siblingIcons = selectEl.parentNode.querySelectorAll('i[data-lucide], svg.lucide');
        siblingIcons.forEach(icon => {
          icon.style.display = 'none';
        });

        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.className = 'searchable-multi-wrapper';

        // Create display container (pill area + input)
        const container = document.createElement('div');
        container.className = 'searchable-multi-container';

        // Create search input
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'searchable-multi-input';
        input.placeholder = placeholderText || 'Seçiniz...';
        input.autocomplete = 'off';

        // Chevron icon on the right
        const chevron = document.createElement('i');
        chevron.setAttribute('data-lucide', 'chevron-down');
        chevron.style.position = 'absolute';
        chevron.style.right = '14px';
        chevron.style.top = '50%';
        chevron.style.transform = 'translateY(-50%)';
        chevron.style.pointerEvents = 'none';
        chevron.style.color = '#94a3b8';
        chevron.style.width = '16px';
        chevron.style.height = '16px';

        // Create dropdown
        const dropdown = document.createElement('div');
        dropdown.className = 'searchable-multi-dropdown';

        container.appendChild(input);
        wrapper.appendChild(container);
        wrapper.appendChild(chevron);
        wrapper.appendChild(dropdown);

        // Insert wrapper after selectEl
        selectEl.parentNode.insertBefore(wrapper, selectEl.nextSibling);

        // Re-instantiate icons
        if (window.lucide) {
          window.lucide.createIcons({
            attrs: { class: 'lucide-icon' },
            nameAttr: 'data-lucide',
            nodeList: [chevron]
          });
        }

        let highlightedIndex = -1;
        let currentOptions = [];

        // Helper: Render selected pills inside container
        const renderPills = () => {
          const existingPills = container.querySelectorAll('.searchable-multi-pill');
          existingPills.forEach(p => p.remove());

          const selected = Array.from(selectEl.options).filter(opt => opt.selected);

          selected.forEach(opt => {
            const pill = document.createElement('div');
            pill.className = 'searchable-multi-pill';
            pill.textContent = opt.textContent;

            const removeBtn = document.createElement('span');
            removeBtn.className = 'searchable-multi-pill-remove';
            removeBtn.textContent = '×';
            removeBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              opt.selected = false;
              selectEl.dispatchEvent(new Event('change', { bubbles: true }));
              renderPills();
              rebuildDropdownOptions();
            });

            pill.appendChild(removeBtn);
            container.insertBefore(pill, input);
          });

          if (selected.length > 0) {
            input.placeholder = '';
          } else {
            input.placeholder = placeholderText || 'Seçiniz...';
          }
        };

        const rebuildDropdownOptions = () => {
          dropdown.innerHTML = '';
          const options = Array.from(selectEl.options);
          const filterText = input.value.trim().toLowerCase();

          const validOptions = options.filter(opt => {
            return opt.textContent.toLowerCase().includes(filterText);
          });

          currentOptions = validOptions;

          if (validOptions.length === 0) {
            const noResults = document.createElement('div');
            noResults.className = 'searchable-select-no-results';
            noResults.textContent = 'Sonuç bulunamadı';
            dropdown.appendChild(noResults);
            return;
          }

          validOptions.forEach(opt => {
            const optDiv = document.createElement('div');
            optDiv.className = 'searchable-multi-option';
            if (opt.selected) {
              optDiv.classList.add('selected');
            }
            optDiv.textContent = opt.textContent;

            if (opt.selected) {
              const checkIcon = document.createElement('span');
              checkIcon.textContent = '✓';
              checkIcon.style.color = '#1e6ffd';
              checkIcon.style.fontWeight = '700';
              optDiv.appendChild(checkIcon);
            }

            optDiv.addEventListener('mousedown', (e) => {
              e.preventDefault();
              opt.selected = !opt.selected;
              selectEl.dispatchEvent(new Event('change', { bubbles: true }));
              renderPills();
              input.value = '';
              rebuildDropdownOptions();
              input.focus();
            });

            dropdown.appendChild(optDiv);
          });
        };

        const openDropdown = () => {
          dropdown.classList.add('open');
          rebuildDropdownOptions();
          highlightedIndex = -1;
        };

        const closeDropdown = () => {
          dropdown.classList.remove('open');
          input.value = '';
        };

        container.addEventListener('click', () => {
          input.focus();
          openDropdown();
        });

        input.addEventListener('focus', openDropdown);
        
        input.addEventListener('blur', () => {
          setTimeout(closeDropdown, 200);
        });

        input.addEventListener('input', () => {
          if (!dropdown.classList.contains('open')) {
            dropdown.classList.add('open');
          }
          rebuildDropdownOptions();
        });

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && input.value === '') {
            const selected = Array.from(selectEl.options).filter(opt => opt.selected);
            if (selected.length > 0) {
              selected[selected.length - 1].selected = false;
              selectEl.dispatchEvent(new Event('change', { bubbles: true }));
              renderPills();
              rebuildDropdownOptions();
            }
            return;
          }

          if (!dropdown.classList.contains('open')) {
            if (e.key === 'ArrowDown' || e.key === 'Enter') {
              openDropdown();
              e.preventDefault();
            }
            return;
          }

          const items = dropdown.querySelectorAll('.searchable-multi-option');
          if (items.length === 0) return;

          if (e.key === 'ArrowDown') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex + 1) % items.length;
            updateHighlight(items);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
            updateHighlight(items);
          } else if (e.key === 'Enter') {
            e.preventDefault();
            if (highlightedIndex >= 0 && highlightedIndex < currentOptions.length) {
              const opt = currentOptions[highlightedIndex];
              opt.selected = !opt.selected;
              selectEl.dispatchEvent(new Event('change', { bubbles: true }));
              renderPills();
              input.value = '';
              rebuildDropdownOptions();
            }
          } else if (e.key === 'Escape') {
            closeDropdown();
            input.blur();
          }
        });

        const updateHighlight = (items) => {
          items.forEach((item, idx) => {
            if (idx === highlightedIndex) {
              item.classList.add('highlighted');
              item.scrollIntoView({ block: 'nearest' });
            } else {
              item.classList.remove('highlighted');
            }
          });
        };

        selectEl.syncSearchableValue = () => {
          renderPills();
        };

        renderPills();
      }

      // 3. New Risk Assessment Modal handling
      const modal = document.getElementById('add-risk-modal');
      const openBtn = document.getElementById('open-add-risk-modal-btn');
      const closeBtn = document.getElementById('close-add-risk-modal-btn');
      const cancelBtn = document.getElementById('cancel-add-risk-modal-btn');
      const addForm = document.getElementById('add-risk-form');

      const populateModalSuppliers = () => {
        const store = getData();
        const supList = store.suppliers || [];
        const select = document.getElementById('add-risk-supplier');
        if (select) {
          select.innerHTML = '<option value="">Tedarikçi seçiniz...</option>';
          supList.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.name;
            opt.textContent = s.name;
            select.appendChild(opt);
          });
        }
      };

      const setupScoreButtonGroups = () => {
        const bindGroup = (groupId, hiddenInputId, onUpdate) => {
          const group = document.getElementById(groupId);
          const hiddenInput = document.getElementById(hiddenInputId);
          if (!group || !hiddenInput) return;

          const buttons = group.querySelectorAll('.risk-score-btn');
          buttons.forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              buttons.forEach(b => b.classList.remove('active'));
              btn.classList.add('active');
              const val = btn.getAttribute('data-value');
              hiddenInput.value = val;
              if (onUpdate) onUpdate(val);
            });
          });
        };

        const updateLiveScore = () => {
          const L = parseInt(document.getElementById('add-risk-likelihood').value) || 3;
          const I = parseInt(document.getElementById('add-risk-impact').value) || 3;
          const score = L * I;
          
          const scoreVal = document.getElementById('risk-live-score-val');
          const badgeVal = document.getElementById('risk-live-badge-val');
          
          if (scoreVal) scoreVal.textContent = score;
          
          if (badgeVal) {
            badgeVal.className = 'risk-score-display-badge'; // reset
            if (score <= 4) {
              badgeVal.textContent = 'Düşük';
              badgeVal.classList.add('dusek');
            } else if (score >= 5 && score <= 12) {
              badgeVal.textContent = 'Orta';
              badgeVal.classList.add('orta');
            } else if (score >= 15 && score <= 20) {
              badgeVal.textContent = 'Yüksek';
              badgeVal.classList.add('yuksek');
            } else {
              badgeVal.textContent = 'Kritik';
              badgeVal.classList.add('kritik');
            }
          }
        };

        bindGroup('likelihood-btn-group', 'add-risk-likelihood', () => {
          updateLiveScore();
        });

        bindGroup('impact-btn-group', 'add-risk-impact', () => {
          updateLiveScore();
        });

        bindGroup('effectiveness-btn-group', 'add-risk-effectiveness');
        
        // Initial live score update
        updateLiveScore();
      };

      const setupCharCounters = () => {
        const bindCounter = (inputId, counterId) => {
          const input = document.getElementById(inputId);
          const counter = document.getElementById(counterId);
          if (!input || !counter) return;

          const updateCount = () => {
            counter.textContent = input.value.length;
          };

          input.addEventListener('input', updateCount);
          updateCount();
        };

        bindCounter('add-risk-title', 'risk-title-char-count');
        bindCounter('add-risk-description', 'risk-desc-char-count');
        bindCounter('add-risk-controls', 'risk-controls-char-count');
        bindCounter('add-risk-comments', 'risk-comments-char-count');
      };

      const resetScoringButtons = () => {
        const resetGroup = (groupId, hiddenInputId, defaultValue) => {
          const group = document.getElementById(groupId);
          const hiddenInput = document.getElementById(hiddenInputId);
          if (!group || !hiddenInput) return;

          hiddenInput.value = defaultValue;
          const buttons = group.querySelectorAll('.risk-score-btn');
          buttons.forEach(btn => {
            if (btn.getAttribute('data-value') === defaultValue.toString()) {
              btn.classList.add('active');
            } else {
              btn.classList.remove('active');
            }
          });
        };

        resetGroup('likelihood-btn-group', 'add-risk-likelihood', 3);
        resetGroup('impact-btn-group', 'add-risk-impact', 3);
        resetGroup('effectiveness-btn-group', 'add-risk-effectiveness', 3);
        
        // Reset live score display
        const scoreVal = document.getElementById('risk-live-score-val');
        const badgeVal = document.getElementById('risk-live-badge-val');
        if (scoreVal) scoreVal.textContent = '9';
        if (badgeVal) {
          badgeVal.className = 'risk-score-display-badge orta';
          badgeVal.textContent = 'Orta';
        }
      };

      // Initialize handlers on load
      setupScoreButtonGroups();
      setupCharCounters();

      const openModal = () => {
        if (!modal) return;
        populateModalSuppliers();

        makeSelectSearchable('add-risk-supplier', 'Tedarikçi seçiniz...');
        makeSelectSearchable('add-risk-process', 'Süreç / Faaliyet seçiniz...');
        makeSelectMultiSearchable('add-risk-responsible', 'Risk Sahibi seçiniz...');
        makeSelectMultiSearchable('add-risk-team', 'Ekip üyelerini seçiniz...');

        // Sync values
        const sSel = document.getElementById('add-risk-supplier');
        const pSel = document.getElementById('add-risk-process');
        const rSel = document.getElementById('add-risk-responsible');
        const tSel = document.getElementById('add-risk-team');
        if (sSel && sSel.syncSearchableValue) sSel.syncSearchableValue();
        if (pSel && pSel.syncSearchableValue) pSel.syncSearchableValue();
        if (rSel && rSel.syncSearchableValue) rSel.syncSearchableValue();
        if (tSel && tSel.syncSearchableValue) tSel.syncSearchableValue();

        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        
        const dateInput = document.getElementById('add-risk-date');
        if (dateInput) {
          dateInput.value = `${yyyy}-${mm}-${dd}`;
        }

        modal.classList.add('active');
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      };

      const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        if (addForm) addForm.reset();
        resetScoringButtons();
        setupCharCounters();

        // Sync values after reset
        const sSel = document.getElementById('add-risk-supplier');
        const pSel = document.getElementById('add-risk-process');
        const rSel = document.getElementById('add-risk-responsible');
        const tSel = document.getElementById('add-risk-team');
        if (sSel && sSel.syncSearchableValue) sSel.syncSearchableValue();
        if (pSel && pSel.syncSearchableValue) pSel.syncSearchableValue();
        if (rSel && rSel.syncSearchableValue) rSel.syncSearchableValue();
        if (tSel && tSel.syncSearchableValue) tSel.syncSearchableValue();
      };

      if (openBtn) openBtn.addEventListener('click', openModal);
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
      if (cancelBtn) cancelBtn.addEventListener('click', closeModal);
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      }

      if (addForm) {
        addForm.addEventListener('submit', (e) => {
          e.preventDefault();

          const supplierName = document.getElementById('add-risk-supplier').value;
          const categoryName = document.getElementById('add-risk-category').value;
          const title = document.getElementById('add-risk-title').value;
          const likelihood = parseInt(document.getElementById('add-risk-likelihood').value);
          const impact = parseInt(document.getElementById('add-risk-impact').value);
          const responsibleEl = document.getElementById('add-risk-responsible');
          const responsible = Array.from(responsibleEl.selectedOptions).map(opt => opt.value).join(', ');
          const dateRaw = document.getElementById('add-risk-date').value;

          let dateStr = '';
          if (dateRaw) {
            const parts = dateRaw.split('-');
            if (parts.length === 3) {
              const [y, m, d] = parts;
              dateStr = `${d}.${m}.${y}`;
            }
          }

          const currentStore = getData();
          const riskList = currentStore.riskDegerlendirmeleri || [];

          const maxNum = riskList.reduce((max, x) => {
            const num = parseInt((x.riskNo || '').split('-')[2]) || 0;
            return num > max ? num : max;
          }, 0);
          const nextNo = `RISK-2024-${String(maxNum + 1).padStart(3, '0')}`;

          const newRisk = {
            riskNo: nextNo,
            title: title,
            supplierName: supplierName,
            category: categoryName,
            likelihood: likelihood,
            impact: impact,
            responsible: responsible,
            responsibleAvatar: "",
            date: dateStr,
            lastUpdate: dateStr,
            status: "Aktif"
          };

          riskList.unshift(newRisk);
          currentStore.riskDegerlendirmeleri = riskList;

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
          closeModal();

          renderRiskData();

          // Premium success floating toast
          const toast = document.createElement('div');
          toast.style.position = 'fixed';
          toast.style.bottom = '24px';
          toast.style.right = '24px';
          toast.style.backgroundColor = 'var(--success)';
          toast.style.color = '#fff';
          toast.style.padding = '12px 24px';
          toast.style.borderRadius = 'var(--radius-md)';
          toast.style.boxShadow = 'var(--shadow-lg)';
          toast.style.display = 'flex';
          toast.style.alignItems = 'center';
          toast.style.gap = '8px';
          toast.style.zIndex = '9999';
          toast.style.fontWeight = '600';
          toast.style.fontSize = '13.5px';
          toast.style.animation = 'slideIn 0.3s ease forwards';
          toast.innerHTML = `
            <i data-lucide="check-circle" class="u-8b96f843"></i>
            <span>${nextNo} referanslı risk değerlendirme kaydı başarıyla oluşturuldu.</span>
          `;
          document.body.appendChild(toast);
          
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }

          setTimeout(() => {
            toast.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
          }, 4000);
        });
      }

      // 4. Delete operation binding (event delegation)
      const tbody = document.getElementById('risk-table-body');
      if (tbody) {
        tbody.addEventListener('click', (e) => {
          const deleteBtn = e.target.closest('.delete-risk-btn');
          if (deleteBtn) {
            const rNo = deleteBtn.getAttribute('data-no');
            if (confirm(`${rNo} referanslı risk değerlendirme kaydını silmek istediğinize emin misiniz?`)) {
              const currentStore = getData();
              currentStore.riskDegerlendirmeleri = (currentStore.riskDegerlendirmeleri || []).filter(x => x.riskNo !== rNo);
              localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
              renderRiskData();
            }
          }
        });
      }
    }