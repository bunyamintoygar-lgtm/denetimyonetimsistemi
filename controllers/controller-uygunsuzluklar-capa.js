// ==========================================================================
// UYGUNSUZLUKLAR CAPA CONTROLLER
// ==========================================================================



    // --- UYGUNSUZLUKLAR (NC) CONTROLLER & ENGINE ---
    let uygCurrentPage = 1;
    let uygLimit = 6;

    function renderUygunsuzluklarData() {
      const data = getData();
      const ncsList = data.uygunsuzluklar || [];
      const suppliers = data.suppliers || [];

      // 1. Populate Supplier Selects if empty
      const filterSupplierSelect = document.getElementById('uyg-filter-supplier');
      const modalSupplierSelect = document.getElementById('modal-uyg-supplier');

      if (filterSupplierSelect && filterSupplierSelect.options.length <= 1) {
        suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.name;
          opt.textContent = s.name;
          filterSupplierSelect.appendChild(opt);
        });
      }

      if (modalSupplierSelect && modalSupplierSelect.options.length === 0) {
        suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = s.name;
          modalSupplierSelect.appendChild(opt);
        });
      }

      // 2. Read Filters
      const searchVal = (document.getElementById('uyg-filter-search')?.value || '').trim().toLowerCase();
      const statusVal = document.getElementById('uyg-filter-status')?.value || 'Tümü';
      const severityVal = document.getElementById('uyg-filter-severity')?.value || 'Tümü';
      const categoryVal = document.getElementById('uyg-filter-category')?.value || 'Tümü';
      const supplierVal = document.getElementById('uyg-filter-supplier')?.value || 'Tümü';
      const sourceVal = document.getElementById('uyg-filter-source')?.value || 'Tümü';

      // 3. Apply Filtering
      const filtered = ncsList.filter(nc => {
        const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || '';

        // Search filter
        if (searchVal) {
          const inNo = nc.ncNo.toLowerCase().includes(searchVal);
          const inTitle = nc.title.toLowerCase().includes(searchVal);
          const inDesc = nc.description.toLowerCase().includes(searchVal);
          const inSupp = supplierName.toLowerCase().includes(searchVal);
          if (!inNo && !inTitle && !inDesc && !inSupp) return false;
        }

        // Status filter
        if (statusVal !== 'Tümü' && nc.status !== statusVal) return false;

        // Severity filter
        if (severityVal !== 'Tümü' && nc.severity !== severityVal) return false;

        // Category filter
        if (categoryVal !== 'Tümü' && nc.category !== categoryVal) return false;

        // Supplier filter
        if (supplierVal !== 'Tümü' && supplierName !== supplierVal) return false;

        // Source filter
        if (sourceVal !== 'Tümü' && nc.source !== sourceVal) return false;

        return true;
      });

      // 4. Update KPI Metrics
      const totalCount = filtered.length;
      const openCount = filtered.filter(x => x.status === 'Açık').length;
      const ongoingCount = filtered.filter(x => x.status === 'Düzeltici Faaliyette').length;
      const closedCount = filtered.filter(x => x.status === 'Kapatıldı').length;

      // Calculate Average Closure Time
      let avgTimeStr = '14.2 Gün';
      const closedNcs = filtered.filter(x => x.status === 'Kapatıldı' && x.closedDate && x.date);
      if (closedNcs.length > 0) {
        let totalDays = 0;
        closedNcs.forEach(x => {
          const d1 = new Date(x.date);
          const d2 = new Date(x.closedDate);
          const diffTime = Math.abs(d2 - d1);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          totalDays += diffDays;
        });
        avgTimeStr = `${(totalDays / closedNcs.length).toFixed(1)} Gün`;
      }

      document.getElementById('uyg-kpi-total').textContent = totalCount;
      document.getElementById('uyg-kpi-open').textContent = openCount;
      document.getElementById('uyg-kpi-ongoing').textContent = ongoingCount;
      document.getElementById('uyg-kpi-closed').textContent = closedCount;
      document.getElementById('uyg-kpi-avg-time').textContent = avgTimeStr;

      // Update Bottom summary counters
      document.getElementById('summary-opened').textContent = `${filtered.filter(x => {
        const d = new Date(x.date);
        return d.getMonth() === 4; // May
      }).length} NC`;
      document.getElementById('summary-closed').textContent = `${closedNcs.length} NC`;
      document.getElementById('summary-avg-time').textContent = avgTimeStr;

      // Calculate delayeds
      const today = new Date();
      const delayedCount = filtered.filter(x => {
        if (x.status === 'Kapatıldı') return false;
        const target = new Date(x.targetDate);
        return target < today;
      }).length;
      document.getElementById('summary-overdue').textContent = `${delayedCount} NC`;

      // 5. Pagination Logic
      const totalPages = Math.max(1, Math.ceil(totalCount / uygLimit));
      if (uygCurrentPage > totalPages) uygCurrentPage = totalPages;

      const startIndex = (uygCurrentPage - 1) * uygLimit;
      const paginated = filtered.slice(startIndex, startIndex + uygLimit);

      // Render Pagination Footer
      const infoSpan = document.getElementById('uyg-pagination-info');
      if (infoSpan) {
        infoSpan.textContent = totalCount > 0
          ? `Toplam ${totalCount} kayıttan ${startIndex + 1} - ${Math.min(startIndex + uygLimit, totalCount)} arası gösteriliyor`
          : 'Kayıt bulunamadı';
      }

      const pagContainer = document.getElementById('uyg-pagination-buttons');
      if (pagContainer) {
        pagContainer.innerHTML = '';

        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `btn btn-secondary`;
        prevBtn.style.padding = '4px 8px';
        prevBtn.style.minWidth = 'auto';
        prevBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
        prevBtn.disabled = uygCurrentPage === 1;
        prevBtn.addEventListener('click', () => {
          if (uygCurrentPage > 1) {
            uygCurrentPage--;
            renderUygunsuzluklarData();
          }
        });
        pagContainer.appendChild(prevBtn);

        // Numeric buttons
        for (let i = 1; i <= totalPages; i++) {
          const btn = document.createElement('button');
          btn.className = `btn ${i === uygCurrentPage ? 'btn-primary' : 'btn-secondary'}`;
          btn.style.padding = '4px 10px';
          btn.style.minWidth = '30px';
          btn.textContent = i;
          btn.addEventListener('click', () => {
            uygCurrentPage = i;
            renderUygunsuzluklarData();
          });
          pagContainer.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `btn btn-secondary`;
        nextBtn.style.padding = '4px 8px';
        nextBtn.style.minWidth = 'auto';
        nextBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
        nextBtn.disabled = uygCurrentPage === totalPages;
        nextBtn.addEventListener('click', () => {
          if (uygCurrentPage < totalPages) {
            uygCurrentPage++;
            renderUygunsuzluklarData();
          }
        });
        pagContainer.appendChild(nextBtn);
      }

      // 6. Draw Table Rows
      const tbody = document.getElementById('uyg-tbody');
      tbody.innerHTML = '';

      // Get master data lists for lookup
      const ncCategories = data.defNcCategories || MOCK_DATA.defNcCategories || [];
      const ncTypes = data.defNcTypes || MOCK_DATA.defNcTypes || [];

      paginated.forEach(nc => {
        const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || 'Bilinmeyen Tedarikçi';

        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--border-color)';
        tr.style.height = '48px';
        tr.style.transition = 'background-color 0.2s';
        tr.onmouseover = () => tr.style.backgroundColor = '#f8fafc';
        tr.onmouseout = () => tr.style.backgroundColor = 'transparent';

        // Badge styling mapping
        const severityClass = nc.severity === 'Majör' || nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Minör' || nc.severity === 'Orta' ? 'medium' : 'low');
        const severityLabel = nc.severity === 'Majör' || nc.severity === 'Yüksek' ? 'Major' : (nc.severity === 'Minör' || nc.severity === 'Orta' ? 'Minör' : 'Gözlem');

        let statusBadgeClass = 'planned';
        if (nc.status === 'Açık') statusBadgeClass = 'high';
        else if (nc.status === 'Düzeltici Faaliyette') statusBadgeClass = 'medium';
        else if (nc.status === 'Kapatıldı') statusBadgeClass = 'success';

        // Date formatter helpers
        const formatDate = (str) => {
          if (!str) return '-';
          const parts = str.split('-');
          if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
          return str;
        };

        // Localized category lookup
        const catObj = ncCategories.find(c => c.id === nc.category || c.tr === nc.category);
        const catLabel = catObj ? (catObj[lang] || catObj.tr) : nc.category;

        // Localized source/type lookup
        const typeObj = ncTypes.find(c => c.id === nc.source || c.tr === nc.source);
        const sourceLabel = typeObj ? (typeObj[lang] || typeObj.tr) : nc.source;

        tr.innerHTML = `
          <td class="u-e7953c9d">${nc.ncNo}</td>
          <td class="u-0827d936" title="${nc.title}\n\n${nc.description}">${nc.title}</td>
          <td class="u-482503c2">${supplierName}</td>
          <td class="u-9e134444">${catLabel}</td>
          <td class="u-8ccb86fe">
            <span class="badge ${severityClass} u-660be470">${severityLabel}</span>
          </td>
          <td class="u-a255cd47">${sourceLabel}</td>
          <td class="u-bdde6674">${formatDate(nc.date)}</td>
          <td class="u-3968258e">${formatDate(nc.targetDate)}</td>
          <td class="u-8ccb86fe">
            <span class="badge ${statusBadgeClass} u-38cc9720">${nc.status}</span>
          </td>
          <td class="u-482503c2">${nc.responsible}</td>
          <td class="u-8ccb86fe">
            <button type="button" class="btn btn-secondary delete-nc-btn u-cf3358e1" data-id="${nc.id}" title="Sil">
              <i data-lucide="trash-2" class="u-ef38e486"></i>
            </button>
          </td>
        `;

        // Bind delete action
        tr.querySelector('.delete-nc-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          const targetId = parseInt(e.currentTarget.getAttribute('data-id'));
          if (confirm(`${nc.ncNo} referanslı uygunsuzluk kaydını kalıcı olarak silmek istediğinize emin misiniz?`)) {
            const currentStore = getData();
            currentStore.uygunsuzluklar = currentStore.uygunsuzluklar.filter(x => x.id !== targetId);
            localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
            renderUygunsuzluklarData();
          }
        });

        tbody.appendChild(tr);
      });

      // 7. Render Activity Feed (Recent 4 Items)
      const feedContainer = document.getElementById('uyg-activity-feed');
      if (feedContainer) {
        feedContainer.innerHTML = '';
        const sorted = [...ncsList].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
        sorted.forEach(nc => {
          const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || 'Bilinmeyen Tedarikçi';
          const severityClass = nc.severity === 'Majör' || nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Minör' || nc.severity === 'Orta' ? 'medium' : 'low');
          const severityLabel = nc.severity === 'Majör' || nc.severity === 'Yüksek' ? 'Major' : (nc.severity === 'Minör' || nc.severity === 'Orta' ? 'Minör' : 'Gözlem');

          const catObj = ncCategories.find(c => c.id === nc.category || c.tr === nc.category);
          const catLabel = catObj ? (catObj[lang] || catObj.tr) : nc.category;

          const item = document.createElement('div');
          item.className = 'nc-item';
          item.style.padding = '8px 12px';
          item.style.border = '1px solid var(--border-color)';
          item.style.borderRadius = 'var(--radius-md)';
          item.style.backgroundColor = '#f8fafc';
          item.style.display = 'flex';
          item.style.justifyContent = 'space-between';
          item.style.alignItems = 'center';
          item.style.gap = '8px';

          const formattedDate = nc.date ? nc.date.split('-').reverse().join('.') : '-';

          item.innerHTML = `
            <div class="u-517fffe4">
              <span class="u-d8578bc5">${supplierName} - ${nc.title}</span>
              <div class="u-b6b23bc6">
                <span>${catLabel}</span>
                <span class="u-aa7d1ed8"></span>
                <span>${nc.ncNo}</span>
                <span class="u-aa7d1ed8"></span>
                <span>${formattedDate}</span>
              </div>
            </div>
            <span class="badge ${severityClass} u-da4b9fb1">${severityLabel}</span>
          `;
          feedContainer.appendChild(item);
        });
      }

      // 8. Render Dynamic Charts
      renderUygunsuzluklarCharts(filtered);

      // 9. Re-instantiate Lucide Icons
      lucide.createIcons();
    }

    function renderUygunsuzluklarCharts(filteredData) {
      // -- Chart 1: Category Distribution --
      let catCounts = { 'Süreç': 0, 'Sistem': 0, 'Ürün': 0, 'Diğer': 0 };
      filteredData.forEach(nc => {
        if (catCounts[nc.category] !== undefined) catCounts[nc.category]++;
      });
      const catTotal = Object.values(catCounts).reduce((a, b) => a + b, 0);

      // Render legend for categories
      const catLegend = document.getElementById('uyg-type-legend-container');
      if (catLegend) {
        catLegend.innerHTML = Object.entries(catCounts).map(([label, count]) => {
          const color = label === 'Süreç' ? '#1e6ffd' : (label === 'Sistem' ? '#ef4444' : (label === 'Ürün' ? '#f59e0b' : '#10b981'));
          const pct = catTotal > 0 ? Math.round((count / catTotal) * 100) : 0;
          return `
            <div class="u-b2e9a9c7">
              <span class="u-11583d33"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${label}</span>
              <span class="u-ebc1bf60">${count} <span class="u-73f84f08">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygTypeDoughnutInstance) uygTypeDoughnutInstance.destroy();
      const catEl = document.getElementById('uyg-type-doughnut');
      if (catEl) {
        uygTypeDoughnutInstance = new Chart(catEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: Object.keys(catCounts),
            datasets: [{
              data: Object.values(catCounts),
              backgroundColor: ['#1e6ffd', '#ef4444', '#f59e0b', '#10b981'],
              borderWidth: 2,
              borderColor: '#ffffff'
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

      // -- Chart 2: Severity Distribution --
      let sevCounts = { 'Majör': 0, 'Minör': 0, 'Gözlem': 0 };
      filteredData.forEach(nc => {
        if (sevCounts[nc.severity] !== undefined) sevCounts[nc.severity]++;
      });
      const sevTotal = Object.values(sevCounts).reduce((a, b) => a + b, 0);

      // Render legend for severity
      const sevLegend = document.getElementById('uyg-severity-legend-container');
      if (sevLegend) {
        sevLegend.innerHTML = Object.entries(sevCounts).map(([label, count]) => {
          const color = label === 'Majör' ? '#ef4444' : (label === 'Minör' ? '#f59e0b' : '#3b82f6');
          const pct = sevTotal > 0 ? Math.round((count / sevTotal) * 100) : 0;
          return `
            <div class="u-b2e9a9c7">
              <span class="u-11583d33"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${label}</span>
              <span class="u-ebc1bf60">${count} <span class="u-73f84f08">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygSeverityDoughnutInstance) uygSeverityDoughnutInstance.destroy();
      const sevEl = document.getElementById('uyg-severity-doughnut');
      if (sevEl) {
        uygSeverityDoughnutInstance = new Chart(sevEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Major', 'Minör', 'Gözlem'],
            datasets: [{
              data: [sevCounts['Majör'], sevCounts['Minör'], sevCounts['Gözlem']],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'],
              borderWidth: 2,
              borderColor: '#ffffff'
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

      // -- Chart 3: Status Distribution --
      let statCounts = { 'Açık': 0, 'Düzeltici Faaliyette': 0, 'Kapatıldı': 0 };
      filteredData.forEach(nc => {
        if (statCounts[nc.status] !== undefined) statCounts[nc.status]++;
      });
      const statTotal = Object.values(statCounts).reduce((a, b) => a + b, 0);

      // Render legend for status
      const statLegend = document.getElementById('uyg-status-legend-container');
      if (statLegend) {
        statLegend.innerHTML = Object.entries(statCounts).map(([label, count]) => {
          const color = label === 'Açık' ? '#ef4444' : (label === 'Düzeltici Faaliyette' ? '#f97316' : '#10b981');
          const pct = statTotal > 0 ? Math.round((count / statTotal) * 100) : 0;
          return `
            <div class="u-b2e9a9c7">
              <span class="u-11583d33"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${label}</span>
              <span class="u-ebc1bf60">${count} <span class="u-73f84f08">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygStatusDoughnutInstance) uygStatusDoughnutInstance.destroy();
      const statEl = document.getElementById('uyg-status-doughnut');
      if (statEl) {
        uygStatusDoughnutInstance = new Chart(statEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: Object.keys(statCounts),
            datasets: [{
              data: Object.values(statCounts),
              backgroundColor: ['#ef4444', '#f97316', '#10b981'],
              borderWidth: 2,
              borderColor: '#ffffff'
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
    }

    function initUygunsuzluklarEvents() {
      // 1. Selector Change Listeners
      const filterIds = [
        'uyg-filter-status',
        'uyg-filter-severity',
        'uyg-filter-category',
        'uyg-filter-supplier',
        'uyg-filter-source'
      ];
      filterIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            uygCurrentPage = 1;
            renderUygunsuzluklarData();
          });
        }
      });

      // 2. Search Box keyup event
      const searchBox = document.getElementById('uyg-filter-search');
      if (searchBox) {
        searchBox.addEventListener('input', () => {
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 3. Satır Limiti selector
      const limitSelect = document.getElementById('uyg-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          uygLimit = parseInt(e.target.value) || 6;
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 4. Clear Filters Button
      const clearBtn = document.getElementById('btn-uyg-clear-filters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (document.getElementById('uyg-filter-search')) document.getElementById('uyg-filter-search').value = '';
          if (document.getElementById('uyg-filter-status')) document.getElementById('uyg-filter-status').value = 'Tümü';
          if (document.getElementById('uyg-filter-severity')) document.getElementById('uyg-filter-severity').value = 'Tümü';
          if (document.getElementById('uyg-filter-category')) document.getElementById('uyg-filter-category').value = 'Tümü';
          if (document.getElementById('uyg-filter-supplier')) document.getElementById('uyg-filter-supplier').value = 'Tümü';
          if (document.getElementById('uyg-filter-source')) document.getElementById('uyg-filter-source').value = 'Tümü';
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 5. Excel Export simulation
      const exportBtn = document.getElementById('btn-uyg-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Uygunsuzluk ve Düzeltici Aksiyon Takip Raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }

      // 6. Creation Modal Opening and Closing
      const modal = document.getElementById('add-uygunsuzluk-modal');
      const openModalBtn = document.getElementById('btn-yeni-uygunsuzluk');
      const closeModalBtn = document.getElementById('close-uyg-modal-btn');
      const cancelModalBtn = document.getElementById('cancel-uyg-modal-btn');
      const addForm = document.getElementById('add-uygunsuzluk-form');

      const openModal = () => {
        if (!modal) return;

        // Auto-set date fields to reasonable values
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');

        const targetDate = new Date();
        targetDate.setDate(today.getDate() + 15);
        const tyyyy = targetDate.getFullYear();
        const tmm = String(targetDate.getMonth() + 1).padStart(2, '0');
        const tdd = String(targetDate.getDate()).padStart(2, '0');

        if (document.getElementById('modal-uyg-date')) {
          document.getElementById('modal-uyg-date').value = `${yyyy}-${mm}-${dd}`;
        }
        if (document.getElementById('modal-uyg-target')) {
          document.getElementById('modal-uyg-target').value = `${tyyyy}-${tmm}-${tdd}`;
        }

        modal.classList.add('active');
        lucide.createIcons();
      };

      const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        if (addForm) addForm.reset();
      };

      if (openModalBtn) openModalBtn.addEventListener('click', openModal);
      if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

      // Close modal on overlay click
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      }

      // Form submission
      if (addForm) {
        addForm.addEventListener('submit', (e) => {
          e.preventDefault();

          const supplierId = parseInt(document.getElementById('modal-uyg-supplier').value);
          const category = document.getElementById('modal-uyg-category').value;
          const description = document.getElementById('modal-uyg-description').value;
          const severity = document.getElementById('modal-uyg-severity').value;
          const source = document.getElementById('modal-uyg-type').value || 'Proses Denetimi';
          const date = document.getElementById('modal-uyg-date').value;
          const targetDate = document.getElementById('modal-uyg-target').value;
          const responsible = document.getElementById('modal-uyg-responsible').value;
          const status = document.getElementById('modal-uyg-status').value;
          
          // Form inputs from new premium layout
          const titleInput = document.getElementById('modal-uyg-title').value.trim();
          const title = titleInput || (description.length > 30 ? description.substring(0, 30) + '...' : description);

          const currentStore = getData();
          const ncsList = currentStore.uygunsuzluklar || [];

          // Generate NC Serial Number
          const maxId = ncsList.reduce((max, x) => x.id > max ? x.id : max, 0);
          const nextId = maxId + 1;
          const serialStr = String(nextId).padStart(3, '0');
          const ncNo = `UYG-2024-${serialStr}`;

          const newNc = {
            id: nextId,
            ncNo: ncNo,
            supplierId: supplierId,
            title: title,
            description: description,
            category: category,
            severity: severity,
            source: source,
            date: date,
            targetDate: targetDate,
            status: status,
            responsible: responsible,
            closedDate: status === 'Kapatıldı' ? date : "",
            location: document.getElementById('modal-uyg-location').value,
            standard: document.getElementById('modal-uyg-standard').value,
            comments: document.getElementById('modal-uyg-comments').value
          };

          ncsList.push(newNc);
          currentStore.uygunsuzluklar = ncsList;

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
          closeModal();

          // Re-render
          renderUygunsuzluklarData();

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
            <span>Yeni uygunsuzluk kaydı (${ncNo}) başarıyla oluşturuldu!</span>
          `;
          document.body.appendChild(toast);
          lucide.createIcons();

          setTimeout(() => {
            toast.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
          }, 4000);
        });
      }
    }

    // ==========================================
    // Düzeltici Faaliyetler (CAPA) Rendering & Actions
    // ==========================================
    let dfaCurrentPage = 1;
    let dfaLimit = 8;
    let dfaStatusDoughnutInstance = null;
    let dfaPriorityDoughnutInstance = null;
    let dfaActiveFilterStatus = '';

    function renderDfaData() {
      const dataStore = getData();
      const dfaList = dataStore.duzelticiFaaliyetler || [];
      const suppliers = dataStore.suppliers || [];
      const uygunsuzluklar = dataStore.uygunsuzluklar || [];

      // 1. Fill filter dropdowns (Supplier) dynamically
      const supplierSelect = document.getElementById('dfa-filter-supplier');
      if (supplierSelect && supplierSelect.options.length <= 1) {
        supplierSelect.innerHTML = '<option value="">Tedarikçi Seçin</option>';
        const supplierNames = [...new Set(dfaList.map(item => item.supplierName))].sort();
        supplierNames.forEach(name => {
          const opt = document.createElement('option');
          opt.value = name;
          opt.textContent = name;
          supplierSelect.appendChild(opt);
        });
      }

      // 2. Compute and Update KPI metrics
      let totalCount = dfaList.length;
      let openCount = dfaList.filter(x => x.status === 'Açık').length;
      let progressCount = dfaList.filter(x => x.status === 'Uygulama Aşamasında').length;
      let completedCount = dfaList.filter(x => x.status === 'Tamamlandı').length;
      let verifiedCount = dfaList.filter(x => x.effectiveness === 'Doğrulandı').length;

      document.getElementById('dfa-kpi-total').textContent = totalCount;
      document.getElementById('dfa-kpi-open').textContent = openCount;
      document.getElementById('dfa-kpi-progress').textContent = progressCount;
      document.getElementById('dfa-kpi-completed').textContent = completedCount;
      document.getElementById('dfa-kpi-verified').textContent = verifiedCount;

      // 3. Process flow counts (Dynamic workflow bottom stepper)
      document.getElementById('dfa-flow-count-1').textContent = `${openCount} faaliyet`;
      document.getElementById('dfa-flow-count-2').textContent = `12 faaliyet`;
      document.getElementById('dfa-flow-count-3').textContent = `10 faaliyet`;
      document.getElementById('dfa-flow-count-4').textContent = `${progressCount} faaliyet`;
      document.getElementById('dfa-flow-count-5').textContent = `${verifiedCount} faaliyet`;
      document.getElementById('dfa-flow-count-6').textContent = `${completedCount} faaliyet`;

      // Active highlighting of workflow steps based on selected filters
      for (let i = 1; i <= 6; i++) {
        const stepEl = document.getElementById(`dfa-step-${i}`);
        if (stepEl) {
          stepEl.classList.remove('active');
        }
      }
      const currentFilterStatus = document.getElementById('dfa-filter-status').value || dfaActiveFilterStatus;
      if (currentFilterStatus === 'Açık') {
        document.getElementById('dfa-step-1').classList.add('active');
      } else if (currentFilterStatus === 'Uygulama Aşamasında') {
        document.getElementById('dfa-step-4').classList.add('active');
      } else if (currentFilterStatus === 'Tamamlandı') {
        document.getElementById('dfa-step-6').classList.add('active');
      }

      // 4. Get filter inputs
      const searchQuery = document.getElementById('dfa-search-input').value.toLowerCase();
      const filterStatus = document.getElementById('dfa-filter-status').value || dfaActiveFilterStatus;
      const filterPriority = document.getElementById('dfa-filter-priority').value;
      const filterSupplier = document.getElementById('dfa-filter-supplier').value;
      const filterSource = document.getElementById('dfa-filter-source').value;
      const filterDateRange = document.getElementById('dfa-filter-date').value;

      // 5. Apply filters
      let filtered = dfaList.filter(item => {
        const matchesSearch = item.dfaNo.toLowerCase().includes(searchQuery) ||
          item.ncNo.toLowerCase().includes(searchQuery) ||
          item.title.toLowerCase().includes(searchQuery) ||
          item.supplierName.toLowerCase().includes(searchQuery);

        const matchesStatus = !filterStatus || item.status === filterStatus;
        const matchesPriority = !filterPriority || item.priority === filterPriority;
        const matchesSupplier = !filterSupplier || item.supplierName === filterSupplier;
        const matchesSource = !filterSource || item.source === filterSource;

        let matchesDate = true;
        if (filterDateRange === 'expired') {
          const parts = (item.targetDate || '').split('.');
          if (parts.length === 3) {
            const [d, m, y] = parts;
            const target = new Date(`${y}-${m}-${d}`);
            const today = new Date();
            matchesDate = item.status !== 'Tamamlandı' && target < today;
          } else {
            matchesDate = false;
          }
        } else if (filterDateRange === 'this-month') {
          matchesDate = item.targetDate ? item.targetDate.includes('.05.2024') : false;
        } else if (filterDateRange === 'next-month') {
          matchesDate = item.targetDate ? item.targetDate.includes('.06.2024') : false;
        }

        return matchesSearch && matchesStatus && matchesPriority && matchesSupplier && matchesSource && matchesDate;
      });

      // 6. Pagination handling
      const totalFiltered = filtered.length;
      const maxPage = Math.ceil(totalFiltered / dfaLimit) || 1;
      if (dfaCurrentPage > maxPage) dfaCurrentPage = maxPage;

      const startIdx = (dfaCurrentPage - 1) * dfaLimit;
      const endIdx = startIdx + dfaLimit;
      const paginated = filtered.slice(startIdx, endIdx);

      // 7. Render dynamic table tbody
      const tbody = document.getElementById('dfa-tbody');
      tbody.innerHTML = '';

      if (totalFiltered === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="12" class="u-ea4c13c2">
              Arama kriterlerine uygun düzeltici faaliyet kaydı bulunamadı.
            </td>
          </tr>
        `;
      } else {
        paginated.forEach(item => {
          const tr = document.createElement('tr');

          // Priority badge
          const priorityClass = item.priority.toLowerCase() === 'yüksek' ? 'high' : (item.priority.toLowerCase() === 'orta' ? 'medium' : 'low');
          const priorityBadge = `<span class="dfa-badge ${priorityClass}">${item.priority}</span>`;

          // Status badge
          let statusClass = 'durum-açık';
          if (item.status === 'Uygulama Aşamasında') statusClass = 'durum-uygulama';
          else if (item.status === 'Tamamlandı') statusClass = 'durum-tamamlandı';
          const statusBadge = `<span class="dfa-badge ${statusClass}">${item.status}</span>`;

          // Effectiveness badge
          let effectivenessClass = 'doğrulanmadı';
          if (item.effectiveness === 'Doğrulandı') effectivenessClass = 'doğrulandı';
          const effectivenessBadge = `<span class="dfa-badge ${effectivenessClass}">${item.effectiveness || '-'}</span>`;

          // Avatar lookup
          const initials = (item.responsible || '').split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase() || 'SA';
          const responsibleAvatarHtml = item.responsibleAvatar 
            ? `<img src="${item.responsibleAvatar}" class="dfa-avatar" alt="${item.responsible}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"/>`
            : '';
          const fallbackStyle = item.responsibleAvatar ? 'display: none;' : 'display: flex;';
          const fallbackAvatarHtml = `<div class="dfa-fallback-avatar" style="width: 24px; height: 24px; border-radius: 50%; background: #eff6ff; border: 1.5px solid var(--border-color); display: ${fallbackStyle} align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: var(--primary); flex-shrink: 0;">${initials}</div>`;

          const responsibleCell = `
            <div class="dfa-responsible-cell">
              ${responsibleAvatarHtml}
              ${fallbackAvatarHtml}
              <span class="u-cf5948e3">${item.responsible}</span>
            </div>
          `;

          tr.innerHTML = `
            <td class="u-6c81f3c9">${item.dfaNo}</td>
            <td class="u-8effad80">${item.ncNo}</td>
            <td class="u-0a2b2358" title="${item.title}">${item.title}</td>
            <td class="u-ebc1bf60">${item.supplierName}</td>
            <td>${item.source}</td>
            <td>${priorityBadge}</td>
            <td>${responsibleCell}</td>
            <td class="u-16a73ae7">${item.targetDate}</td>
            <td class="u-16a73ae7">${item.realizedDate || '-'}</td>
            <td>${statusBadge}</td>
            <td>${effectivenessBadge}</td>
            <td>
              <div class="u-6b551596">
                <button type="button" class="btn dfa-view-detail-btn u-e16c9cd9" data-no="${item.dfaNo}" title="Detay">
                  <i data-lucide="eye" class="u-ef38e486"></i>
                </button>
                <button type="button" class="btn dfa-complete-action-btn" data-no="${item.dfaNo}" style="padding: 4px; min-width: auto; background: transparent; border: none; color: var(--success); cursor: pointer; display: ${item.status !== 'Tamamlandı' ? 'block' : 'none'};" title="Kapat">
                  <i data-lucide="check-square" class="u-ef38e486"></i>
                </button>
                <button type="button" class="btn dfa-delete-action-btn u-cf3358e1" data-no="${item.dfaNo}" title="Sil">
                  <i data-lucide="trash-2" class="u-ef38e486"></i>
                </button>
              </div>
            </td>
          `;

          // Bind Düzeltici Faaliyet interactions
          tr.querySelector('.dfa-view-detail-btn').addEventListener('click', () => {
            alert(`${item.dfaNo} Düzeltici Faaliyet (CAPA) detay analiz kartı ve kök neden formu açılıyor...`);
          });

          tr.querySelector('.dfa-complete-action-btn').addEventListener('click', () => {
            if (confirm(`${item.dfaNo} faaliyetini tamamlandı olarak kapatıp etkinlik doğrulama sürecine almak istiyor musunuz?`)) {
              const currentStore = getData();
              const target = currentStore.duzelticiFaaliyetler.find(x => x.dfaNo === item.dfaNo);
              if (target) {
                target.status = 'Tamamlandı';
                target.realizedDate = new Date().toLocaleDateString('tr-TR');
                target.effectiveness = 'Doğrulandı';
                localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
                renderDfaData();
              }
            }
          });

          tr.querySelector('.dfa-delete-action-btn').addEventListener('click', () => {
            if (confirm(`${item.dfaNo} düzeltici faaliyet kaydını kalıcı olarak silmek istediğinizden emin misiniz?`)) {
              const currentStore = getData();
              currentStore.duzelticiFaaliyetler = currentStore.duzelticiFaaliyetler.filter(x => x.dfaNo !== item.dfaNo);
              localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
              renderDfaData();
            }
          });

          tbody.appendChild(tr);
        });
      }

      // 8. Update pagination footer info
      const pagInfoText = document.getElementById('dfa-pagination-info-text');
      if (pagInfoText) {
        const displayStart = totalFiltered > 0 ? startIdx + 1 : 0;
        const displayEnd = Math.min(endIdx, totalFiltered);
        pagInfoText.textContent = `${displayStart}-${displayEnd} / ${totalFiltered} faaliyet gösteriliyor`;
      }

      // 9. Populate pagination buttons
      const pagPagesList = document.getElementById('dfa-pagination-pages-list');
      if (pagPagesList) {
        pagPagesList.innerHTML = '';

        const leftBtn = document.createElement('button');
        leftBtn.className = `dfa-page-btn ${dfaCurrentPage === 1 ? 'disabled' : ''}`;
        leftBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
        leftBtn.addEventListener('click', () => {
          if (dfaCurrentPage > 1) {
            dfaCurrentPage--;
            renderDfaData();
          }
        });
        pagPagesList.appendChild(leftBtn);

        for (let i = 1; i <= maxPage; i++) {
          const pageBtn = document.createElement('button');
          pageBtn.className = `dfa-page-btn ${dfaCurrentPage === i ? 'active' : ''}`;
          pageBtn.textContent = i;
          pageBtn.addEventListener('click', () => {
            dfaCurrentPage = i;
            renderDfaData();
          });
          pagPagesList.appendChild(pageBtn);
        }

        const rightBtn = document.createElement('button');
        rightBtn.className = `dfa-page-btn ${dfaCurrentPage === maxPage ? 'disabled' : ''}`;
        rightBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
        rightBtn.addEventListener('click', () => {
          if (dfaCurrentPage < maxPage) {
            dfaCurrentPage++;
            renderDfaData();
          }
        });
        pagPagesList.appendChild(rightBtn);
      }

      // 10. Render Charts & Side components
      renderDfaCharts(filtered);
      renderDfaSideComponents(dfaList);

      // Re-trigger Lucide Icons
      lucide.createIcons();
    }

    function renderDfaCharts(filteredData) {
      let open = filteredData.filter(x => x.status === 'Açık').length;
      let progress = filteredData.filter(x => x.status === 'Uygulama Aşamasında').length;
      let completed = filteredData.filter(x => x.status === 'Tamamlandı').length;

      const total = open + progress + completed;

      const centerLabel = document.querySelector('#view-duzeltici-faaliyetler #dfa-status-chart + .dfa-chart-center-label .dfa-chart-center-value');
      if (centerLabel) {
        centerLabel.textContent = total;
      }

      const statusLegend = document.getElementById('dfa-status-legend');
      if (statusLegend) {
        const openPct = total > 0 ? Math.round((open / total) * 100) : 0;
        const progressPct = total > 0 ? Math.round((progress / total) * 100) : 0;
        const completedPct = total > 0 ? Math.round((completed / total) * 100) : 0;

        statusLegend.innerHTML = `
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-bddd8541"></span>Açık</span>
            <span class="dfa-legend-value">${open} (%${openPct})</span>
          </div>
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-61e2bb04"></span>Uygulama</span>
            <span class="dfa-legend-value">${progress} (%${progressPct})</span>
          </div>
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-25a13ac3"></span>Tamamlandı</span>
            <span class="dfa-legend-value">${completed} (%${completedPct})</span>
          </div>
        `;
      }

      if (dfaStatusDoughnutInstance) dfaStatusDoughnutInstance.destroy();
      const statusCanvas = document.getElementById('dfa-status-chart');
      if (statusCanvas) {
        dfaStatusDoughnutInstance = new Chart(statusCanvas.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Açık', 'Uygulama Aşamasında', 'Tamamlandı'],
            datasets: [{
              data: [open, progress, completed],
              backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '72%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      let yuksek = filteredData.filter(x => x.priority === 'Yüksek').length;
      let orta = filteredData.filter(x => x.priority === 'Orta').length;
      let dusuk = filteredData.filter(x => x.priority === 'Düşük').length;

      const totalPriority = yuksek + orta + dusuk;

      const priorityCenterLabel = document.querySelector('#view-duzeltici-faaliyetler #dfa-priority-chart + .dfa-chart-center-label .dfa-chart-center-value');
      if (priorityCenterLabel) {
        priorityCenterLabel.textContent = totalPriority;
      }

      const priorityLegend = document.getElementById('dfa-priority-legend');
      if (priorityLegend) {
        const yuksekPct = totalPriority > 0 ? Math.round((yuksek / totalPriority) * 100) : 0;
        const ortaPct = totalPriority > 0 ? Math.round((orta / totalPriority) * 100) : 0;
        const dusukPct = totalPriority > 0 ? Math.round((dusuk / totalPriority) * 100) : 0;

        priorityLegend.innerHTML = `
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-a285ef6f"></span>Yüksek</span>
            <span class="dfa-legend-value">${yuksek} (%${yuksekPct})</span>
          </div>
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-eed9c890"></span>Orta</span>
            <span class="dfa-legend-value">${orta} (%${ortaPct})</span>
          </div>
          <div class="dfa-legend-item">
            <span class="dfa-legend-label"><span class="dfa-legend-dot u-8cfb678e"></span>Düşük</span>
            <span class="dfa-legend-value">${dusuk} (%${dusukPct})</span>
          </div>
        `;
      }

      if (dfaPriorityDoughnutInstance) dfaPriorityDoughnutInstance.destroy();
      const priorityCanvas = document.getElementById('dfa-priority-chart');
      if (priorityCanvas) {
        dfaPriorityDoughnutInstance = new Chart(priorityCanvas.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Yüksek', 'Orta', 'Düşük'],
            datasets: [{
              data: [yuksek, orta, dusuk],
              backgroundColor: ['#ef4444', '#f97316', '#22c55e'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '72%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }
    }

    function renderDfaSideComponents(fullList) {
      let surec = fullList.filter(x => x.source === 'Süreç Denetimi').length;
      let urun = fullList.filter(x => x.source === 'Ürün Denetimi').length;
      let sistem = fullList.filter(x => x.source === 'Sistem Denetimi').length;

      const totalSource = fullList.length || 1;

      const progressContainer = document.getElementById('dfa-source-progress-container');
      if (progressContainer) {
        const surecPct = Math.round((surec / totalSource) * 100);
        const urunPct = Math.round((urun / totalSource) * 100);
        const sistemPct = Math.round((sistem / totalSource) * 100);

        progressContainer.innerHTML = `
          <div class="dfa-source-item">
            <div class="dfa-source-info">
              <span class="dfa-source-name">Süreç Denetimleri</span>
              <span class="dfa-source-value">${surec} faaliyet (%${surecPct})</span>
            </div>
            <div class="dfa-progress-track">
              <div class="dfa-progress-fill süreç" style="width: ${surecPct}%;"></div>
            </div>
          </div>
          <div class="dfa-source-item">
            <div class="dfa-source-info">
              <span class="dfa-source-name">Ürün Denetimleri</span>
              <span class="dfa-source-value">${urun} faaliyet (%${urunPct})</span>
            </div>
            <div class="dfa-progress-track">
              <div class="dfa-progress-fill ürün" style="width: ${urunPct}%;"></div>
            </div>
          </div>
          <div class="dfa-source-item">
            <div class="dfa-source-info">
              <span class="dfa-source-name">Sistem Denetimleri</span>
              <span class="dfa-source-value">${sistem} faaliyet (%${sistemPct})</span>
            </div>
            <div class="dfa-progress-track">
              <div class="dfa-progress-fill sistem" style="width: ${sistemPct}%;"></div>
            </div>
          </div>
        `;
      }

      const sorted = [...fullList].sort((a, b) => b.dfaNo.localeCompare(a.dfaNo)).slice(0, 3);
      const timelineContainer = document.getElementById('dfa-timeline-container');
      if (timelineContainer) {
        timelineContainer.innerHTML = '';
        sorted.forEach(item => {
          const initials = (item.responsible || '').split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase() || 'SA';
          const priorityClass = item.priority ? (item.priority.toLowerCase() === 'yüksek' ? 'high' : (item.priority.toLowerCase() === 'orta' ? 'medium' : 'low')) : 'low';

          const timelineItem = document.createElement('div');
          timelineItem.className = 'dfa-timeline-item';
          timelineItem.innerHTML = `
            <div class="dfa-timeline-avatar-wrapper">
              <div class="u-982e0a51">
                ${initials}
              </div>
              <div class="dfa-timeline-badge-icon ${priorityClass}">
                <i data-lucide="alert-circle" class="u-b4473ba3"></i>
              </div>
            </div>
            <div class="dfa-timeline-content">
              <span class="dfa-timeline-title">${item.title}</span>
              <div class="dfa-timeline-meta">
                <span>${item.supplierName}</span>
                <span>${item.targetDate}</span>
              </div>
            </div>
          `;
          timelineContainer.appendChild(timelineItem);
        });
      }
    }

    function initDfaEvents() {
      const filterIds = [
        'dfa-filter-status',
        'dfa-filter-priority',
        'dfa-filter-supplier',
        'dfa-filter-source',
        'dfa-filter-date'
      ];
      filterIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            dfaActiveFilterStatus = '';
            dfaCurrentPage = 1;
            renderDfaData();
          });
        }
      });

      const searchBox = document.getElementById('dfa-search-input');
      if (searchBox) {
        searchBox.addEventListener('input', () => {
          dfaCurrentPage = 1;
          renderDfaData();
        });
      }

      document.querySelectorAll('#view-duzeltici-faaliyetler .dfa-kpi-card').forEach(card => {
        card.addEventListener('click', () => {
          const filterValue = card.getAttribute('data-filter');
          if (filterValue === 'all') {
            dfaActiveFilterStatus = '';
            if (document.getElementById('dfa-filter-status')) {
              document.getElementById('dfa-filter-status').value = '';
            }
          } else {
            dfaActiveFilterStatus = filterValue;
            if (document.getElementById('dfa-filter-status')) {
              document.getElementById('dfa-filter-status').value = filterValue;
            }
          }
          dfaCurrentPage = 1;
          renderDfaData();
        });
      });

      const limitSelect = document.getElementById('dfa-page-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          dfaLimit = parseInt(e.target.value) || 8;
          dfaCurrentPage = 1;
          renderDfaData();
        });
      }

      const clearBtn = document.getElementById('dfa-clear-filters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          dfaActiveFilterStatus = '';
          if (document.getElementById('dfa-search-input')) document.getElementById('dfa-search-input').value = '';
          if (document.getElementById('dfa-filter-status')) document.getElementById('dfa-filter-status').value = '';
          if (document.getElementById('dfa-filter-priority')) document.getElementById('dfa-filter-priority').value = '';
          if (document.getElementById('dfa-filter-supplier')) document.getElementById('dfa-filter-supplier').value = '';
          if (document.getElementById('dfa-filter-source')) document.getElementById('dfa-filter-source').value = '';
          if (document.getElementById('dfa-filter-date')) document.getElementById('dfa-filter-date').value = '';
          dfaCurrentPage = 1;
          renderDfaData();
        });
      }

      const exportBtn = document.getElementById('dfa-export-report');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Tüm düzeltici ve önleyici faaliyet (CAPA) takip raporu PDF formatında dışa aktarıldı (Simüle Edildi).');
        });
      }

      const modal = document.getElementById('add-dfa-modal');
      const openModalBtn = document.getElementById('dfa-create-btn');
      const closeModalBtn = document.getElementById('close-dfa-modal-btn');
      const cancelModalBtn = document.getElementById('cancel-dfa-modal-btn');
      const addForm = document.getElementById('add-dfa-form');

      const populateModalOptions = () => {
        const store = getData();
        const ncsList = store.uygunsuzluklar || [];
        const suppliersList = store.suppliers || [];

        const ncSelect = document.getElementById('modal-dfa-nc-no');
        if (ncSelect) {
          ncSelect.innerHTML = '<option value="">Seçin...</option>';
          const openNcs = ncsList.filter(x => x.status !== 'Kapatıldı');
          openNcs.forEach(nc => {
            const opt = document.createElement('option');
            opt.value = nc.ncNo;
            opt.textContent = `${nc.ncNo} - ${nc.title}`;
            ncSelect.appendChild(opt);
          });
        }

        const supSelect = document.getElementById('modal-dfa-supplier');
        if (supSelect) {
          supSelect.innerHTML = '<option value="">Tedarikçi Seçin...</option>';
          suppliersList.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.name;
            opt.textContent = s.name;
            supSelect.appendChild(opt);
          });
        }
      };

      const openModal = () => {
        if (!modal) return;
        populateModalOptions();

        const today = new Date();
        const targetDate = new Date();
        targetDate.setDate(today.getDate() + 30);
        const yyyy = targetDate.getFullYear();
        const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
        const dd = String(targetDate.getDate()).padStart(2, '0');

        if (document.getElementById('modal-dfa-target-date')) {
          document.getElementById('modal-dfa-target-date').value = `${yyyy}-${mm}-${dd}`;
        }

        // Set sequence Faaliyet No
        const store = getData();
        const dfaList = store.duzelticiFaaliyetler || [];
        const maxDfaNo = dfaList.reduce((max, item) => {
          const num = parseInt((item.dfaNo || '').split('-')[2]) || 0;
          return num > max ? num : max;
        }, 0);
        const nextDfaNo = `DFA-2024-${String(maxDfaNo + 1).padStart(3, '0')}`;
        if (document.getElementById('modal-dfa-code')) {
          document.getElementById('modal-dfa-code').value = nextDfaNo;
        }

        modal.classList.add('active');
        lucide.createIcons();
      };

      const closeModal = () => {
        if (!modal) return;
        modal.classList.remove('active');
        if (addForm) addForm.reset();
      };

      if (openModalBtn) openModalBtn.addEventListener('click', openModal);
      if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      }

      if (addForm) {
        addForm.addEventListener('submit', (e) => {
          e.preventDefault();

          const ncNo = document.getElementById('modal-dfa-nc-no').value;
          const title = document.getElementById('modal-dfa-title').value;
          const supplierName = document.getElementById('modal-dfa-supplier').value;
          const source = document.getElementById('modal-dfa-source').value;
          const priority = document.getElementById('modal-dfa-priority').value;
          const responsible = document.getElementById('modal-dfa-responsible').value;
          const targetDateRaw = document.getElementById('modal-dfa-target-date').value;
          const status = document.getElementById('modal-dfa-status').value;

          let targetDate = '';
          if (targetDateRaw) {
            const parts = targetDateRaw.split('-');
            if (parts.length === 3) {
              const [y, m, d] = parts;
              targetDate = `${d}.${m}.${y}`;
            }
          }

          const currentStore = getData();
          const dfaList = currentStore.duzelticiFaaliyetler || [];

          const maxDfaNo = dfaList.reduce((max, item) => {
            const num = parseInt((item.dfaNo || '').split('-')[2]) || 0;
            return num > max ? num : max;
          }, 0);
          const nextDfaNo = `DFA-2024-${String(maxDfaNo + 1).padStart(3, '0')}`;

          const newDfa = {
            dfaNo: nextDfaNo,
            ncNo: ncNo,
            title: title,
            supplierName: supplierName,
            source: source,
            priority: priority,
            responsible: responsible,
            responsibleAvatar: "",
            targetDate: targetDate,
            realizedDate: "",
            status: status,
            effectiveness: "-",
            rootCause: document.getElementById('modal-dfa-root-cause').value,
            action: document.getElementById('modal-dfa-action').value,
            result: document.getElementById('modal-dfa-result').value,
            resources: document.getElementById('modal-dfa-resources').value,
            notes: document.getElementById('modal-dfa-notes').value
          };

          dfaList.unshift(newDfa);
          currentStore.duzelticiFaaliyetler = dfaList;

          const targetNc = currentStore.uygunsuzluklar.find(x => x.ncNo === ncNo);
          if (targetNc && targetNc.status === 'Açık') {
            targetNc.status = 'Düzeltici Faaliyette';
          }

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
          closeModal();

          renderDfaData();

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
            <span>Yeni düzeltici faaliyet (${nextDfaNo}) başarıyla başlatıldı!</span>
          `;
          document.body.appendChild(toast);
          lucide.createIcons();

          setTimeout(() => {
            toast.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
          }, 4000);
        });
      }
    }