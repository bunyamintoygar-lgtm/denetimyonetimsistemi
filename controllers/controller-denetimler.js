// ==========================================================================
// DENETIMLER CONTROLLER
// ==========================================================================



    // ==========================================
    // Denetim Listesi Dynamic Rendering & Actions
    // ==========================================
    let denetimCurrentPage = 1;
    let denetimLimit = 10;

    // Exact audit records database matching the screenshot
    const AUDIT_RECORDS_DB = [
      { dnmNo: "DNM-2024-032", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Mehmet Kaya", planDate: "02.05.2024", actDate: "03.05.2024", status: "Tamamlandı", ncRate: "6,4%", score: 92.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-031", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Ayşe Demir", planDate: "02.05.2024", actDate: "Devam Ediyor", status: "Devam Ediyor", ncRate: "12,0%", score: 88.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-030", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Mehmet Kaya", planDate: "08.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-029", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Ayşe Demir", planDate: "10.05.2024", actDate: "10.05.2024", status: "Tamamlandı", ncRate: "8,1%", score: 90.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-028", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Can Yılmaz", planDate: "15.05.2024", actDate: "16.05.2024", status: "Tamamlandı", ncRate: "5,3%", score: 93.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-027", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Elif Aksoy", planDate: "17.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-026", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Mehmet Kaya", planDate: "20.05.2024", actDate: "21.05.2024", status: "Tamamlandı", ncRate: "7,6%", score: 91.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-025", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Ayşe Demir", planDate: "22.05.2024", actDate: "Devam Ediyor", status: "Devam Ediyor", ncRate: "14,2%", score: 85.0, scoreColor: "var(--warning)" },
      { dnmNo: "DNM-2024-024", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Can Yılmaz", planDate: "25.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-023", supplier: "PlastikForm A.Ş.", logoInitials: "PF", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Elif Aksoy", planDate: "28.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" }
    ];

    function renderDenetimListData() {
      // 1. Get current filters
      const searchQuery = document.getElementById('denetim-search-input').value.toLowerCase();
      const filterStatus = document.getElementById('denetim-filter-status').value;
      const filterType = document.getElementById('denetim-filter-type').value;
      const filterAuditor = document.getElementById('denetim-filter-auditor').value;
      const filterDate = document.getElementById('denetim-filter-date').value;

      // 2. Perform Filtering
      let filtered = AUDIT_RECORDS_DB.filter(a => {
        const matchesQuery = a.dnmNo.toLowerCase().includes(searchQuery) ||
          a.supplier.toLowerCase().includes(searchQuery) ||
          a.auditor.toLowerCase().includes(searchQuery);

        const matchesStatus = filterStatus === 'Tümü' || a.status === filterStatus;
        const matchesType = filterType === 'Tümü' || a.type === filterType;
        const matchesAuditor = filterAuditor === 'Tümü' || a.auditor === filterAuditor;
        const matchesDate = filterDate === 'Tümü' || a.planDate.includes('.' + filterDate + '.');

        return matchesQuery && matchesStatus && matchesType && matchesAuditor && matchesDate;
      });

      // 3. Pagination limits
      const totalFiltered = filtered.length;
      const maxPage = Math.ceil(totalFiltered / denetimLimit) || 1;
      if (denetimCurrentPage > maxPage) denetimCurrentPage = maxPage;

      const startIdx = (denetimCurrentPage - 1) * denetimLimit;
      const endIdx = startIdx + denetimLimit;
      const paginated = filtered.slice(startIdx, endIdx);

      // 4. Render Table Rows
      const tbody = document.getElementById('denetim-tbody');
      tbody.innerHTML = '';

      if (totalFiltered === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="10" class="u-ea4c13c2">
              Arama kriterlerine uyan denetim kaydı bulunamadı.
            </td>
          </tr>
        `;
      } else {
        paginated.forEach(a => {
          const tr = document.createElement('tr');
          tr.style.borderBottom = '1px solid var(--border-color)';
          tr.style.height = '52px';

          // Badge colors
          let badgeClass = 'badge planned';
          if (a.status === 'Tamamlandı') badgeClass = 'badge completed';
          else if (a.status === 'Devam Ediyor') badgeClass = 'badge low';

          // Score Badge
          let scoreHtml = '-';
          if (a.score) {
            const circleColor = a.score >= 90 ? 'var(--success)' : (a.score >= 70 ? 'var(--primary)' : 'var(--danger)');
            scoreHtml = `
              <span style="display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 20px; border-radius: 4px; border: 1.5px solid ${circleColor}; font-size: 11px; font-weight: 800; color: ${circleColor};">
                ${a.score.toFixed(1).replace('.', ',')}
              </span>
            `;
          }

          // Type Badge Colors
          let typePillStyle = 'background-color: var(--primary-light); color: var(--primary);';
          if (a.type === 'Ürün Denetimi') typePillStyle = 'background-color: var(--info-light); color: var(--info);';
          else if (a.type === 'Sistem Denetimi') typePillStyle = 'background-color: var(--teal-light); color: var(--teal);';

          // Audit type pill HTML
          const typePillHtml = `<span style="padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 600; ${typePillStyle}">${a.type}</span>`;

          // Generate dynamic SVG initials logo or ABC logo
          let logoHtml = '';
          if (a.supplier === 'ABC Makine Ltd.') {
            logoHtml = `<div class="u-25681deb"><img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'>ABC</text></svg>" style="width: 100%; height: 100%; object-fit: contain;"/></div>`;
          } else {
            logoHtml = `<div class="u-559703ea">${a.logoInitials}</div>`;
          }

          // Auditor Initial Photo / Avatar
          const auditorInitials = a.auditor.split(' ').map(n => n[0]).join('').toUpperCase();
          const auditorHtml = `
            <div class="u-6b551596">
              <div class="u-2d019dc7">${auditorInitials}</div>
              <span class="u-cf5948e3">${a.auditor}</span>
            </div>
          `;

          tr.innerHTML = `
            <td class="u-2efa3d13">${a.dnmNo}</td>
            <td>
              <div class="u-6b551596">
                ${logoHtml}
                <span class="u-8d2fa0ce">${a.supplier}</span>
              </div>
            </td>
            <td>${typePillHtml}</td>
            <td>${auditorHtml}</td>
            <td class="u-274ec1b3">${a.planDate}</td>
            <td style="text-align: center; color: var(--text-muted); font-weight: ${a.actDate === 'Devam Ediyor' ? '600' : '400'}; color: ${a.actDate === 'Devam Ediyor' ? 'var(--primary)' : ''};">${a.actDate}</td>
            <td class="u-7023da70"><span class="${badgeClass} u-b16ed210">${a.status}</span></td>
            <td class="u-c9b303bf">${a.ncRate}</td>
            <td class="u-7023da70">${scoreHtml}</td>
            <td class="u-7023da70">
              <div class="u-d5e32b30">
                <button class="btn u-89f57d84" onclick="openAuditDetail('${a.dnmNo}')"><i data-lucide="eye" class="u-9e595149"></i></button>
                <button class="btn u-89f57d84" onclick="showToast('${a.dnmNo} raporu indiriliyor...', 'success')"><i data-lucide="download" class="u-9e595149"></i></button>
                <button class="btn u-89f57d84" onclick="showToast('${a.dnmNo} takvimi düzenleniyor...', 'info')"><i data-lucide="calendar" class="u-9e595149"></i></button>
              </div>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }

      // 5. Update pagination info
      const paginationInfo = document.getElementById('denetim-pagination-info');
      if (paginationInfo) {
        const toNum = Math.min(endIdx, totalFiltered);
        paginationInfo.textContent = totalFiltered > 0 ? `${startIdx + 1} - ${toNum} / ${totalFiltered} denetim` : '0 denetim';
      }

      // 6. Populate Pagination buttons
      const pagBtns = document.getElementById('denetim-pagination-buttons');
      if (pagBtns) {
        pagBtns.innerHTML = '';

        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `pagination-btn ${denetimCurrentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
        prevBtn.addEventListener('click', () => {
          if (denetimCurrentPage > 1) {
            denetimCurrentPage--;
            renderDenetimListData();
          }
        });
        pagBtns.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= maxPage; i++) {
          const btn = document.createElement('button');
          btn.className = `pagination-btn ${denetimCurrentPage === i ? 'active' : ''}`;
          btn.textContent = i;
          btn.addEventListener('click', () => {
            denetimCurrentPage = i;
            renderDenetimListData();
          });
          pagBtns.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `pagination-btn ${denetimCurrentPage === maxPage ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
        nextBtn.addEventListener('click', () => {
          if (denetimCurrentPage < maxPage) {
            denetimCurrentPage++;
            renderDenetimListData();
          }
        });
        pagBtns.appendChild(nextBtn);
      }

      // 7. Trigger Lucide Icons instantiation
      lucide.createIcons();
    }

    function openAuditDetail(dnmNo) {
      const a = AUDIT_RECORDS_DB.find(x => x.dnmNo === dnmNo);
      if (!a) {
        showToast("Denetim kaydı bulunamadı!", "error");
        return;
      }

      // Populate Top Metrics Card
      document.getElementById('dt-top-no').textContent = a.dnmNo;
      document.getElementById('dt-top-supplier').textContent = a.supplier;
      
      const topLogo = document.getElementById('dt-top-logo');
      topLogo.textContent = a.logoInitials || a.supplier.substring(0, 3).toUpperCase();
      if (a.supplier === 'ABC Makine Ltd.') {
        topLogo.style.background = '#fee2e2';
        topLogo.style.color = '#ef4444';
        topLogo.style.border = '1px solid #fca5a5';
      } else {
        topLogo.style.background = '#eff6ff';
        topLogo.style.color = '#1e6ffd';
        topLogo.style.border = '1px solid #bfdbfe';
      }

      const topType = document.getElementById('dt-top-type');
      topType.textContent = a.type;
      if (a.type === 'Ürün Denetimi') {
        topType.style.backgroundColor = '#eff6ff';
        topType.style.color = '#1d4ed8';
      } else if (a.type === 'Sistem Denetimi') {
        topType.style.backgroundColor = '#e2f9ec';
        topType.style.color = '#15803d';
      } else {
        topType.style.backgroundColor = '#faf5ff';
        topType.style.color = '#7e22ce';
      }

      const topStatus = document.getElementById('dt-top-status');
      topStatus.textContent = a.status;
      if (a.status === 'Tamamlandı') {
        topStatus.style.backgroundColor = '#dcfce7';
        topStatus.style.color = '#15803d';
      } else if (a.status === 'Devam Ediyor') {
        topStatus.style.backgroundColor = '#fef3c7';
        topStatus.style.color = '#d97706';
      } else {
        topStatus.style.backgroundColor = '#f1f5f9';
        topStatus.style.color = '#475569';
      }

      document.getElementById('dt-top-date').textContent = a.planDate;

      const topScore = document.getElementById('dt-top-score');
      if (a.score) {
        topScore.textContent = a.score.toFixed(1).replace('.', ',');
        topScore.style.display = 'inline-flex';
        const circleColor = a.score >= 90 ? '#22c55e' : (a.score >= 70 ? '#1e6ffd' : '#ef4444');
        const bgColor = a.score >= 90 ? '#f0fdf4' : (a.score >= 70 ? '#eff6ff' : '#fef2f2');
        topScore.style.borderColor = circleColor;
        topScore.style.color = circleColor;
        topScore.style.background = bgColor;
      } else {
        topScore.textContent = '-';
        topScore.style.borderColor = '#e2e8f0';
        topScore.style.color = '#64748b';
        topScore.style.background = '#f8fafc';
      }

      // Populate Genel Bilgiler
      document.getElementById('dt-info-type').textContent = a.type;
      document.getElementById('dt-info-plan-date').textContent = a.planDate;
      document.getElementById('dt-info-act-date').textContent = a.actDate;
      document.getElementById('dt-info-auditor').textContent = a.auditor;
      
      const auditorInit = a.auditor.split(' ').map(n => n[0]).join('').toUpperCase();
      const auditorAvatar = document.getElementById('dt-info-auditor-avatar');
      auditorAvatar.textContent = auditorInit;

      const supplierAuthSpan = document.getElementById('dt-info-supplier-auth');
      const supplierAvatar = document.getElementById('dt-info-supplier-avatar');
      let authName = "Ahmet Demir";
      if (a.supplier.includes("ABC")) authName = "Ayşe Demir";
      else if (a.supplier.includes("XYZ")) authName = "Hasan Kaya";
      else if (a.supplier.includes("Kalite")) authName = "Fatma Şahin";
      else if (a.supplier.includes("Tekno")) authName = "Burak Çelik";
      supplierAuthSpan.textContent = authName;
      supplierAvatar.textContent = authName.split(' ').map(n => n[0]).join('').toUpperCase();

      document.getElementById('dt-info-location').textContent = `${a.supplier} - Üretim Tesisi`;
      
      const ncRateSpan = document.getElementById('dt-info-nc-rate');
      ncRateSpan.textContent = a.ncRate;

      const infoScore = document.getElementById('dt-info-score');
      if (a.score) {
        infoScore.textContent = a.score.toFixed(1).replace('.', ',');
        infoScore.style.color = a.score >= 90 ? '#22c55e' : (a.score >= 70 ? '#1e6ffd' : '#ef4444');
      } else {
        infoScore.textContent = '-';
        infoScore.style.color = '#64748b';
      }

      document.getElementById('dt-info-created-at').textContent = `${a.planDate} 10:30`;
      document.getElementById('dt-info-updated-at').textContent = a.actDate !== '-' ? `${a.actDate} 16:45` : `${a.planDate} 10:30`;

      // Trigger Lucide Icons
      setTimeout(() => lucide.createIcons(), 50);

      // Navigate to View
      navigateToView('denetim-detayi');
    }
    window.openAuditDetail = openAuditDetail;

    function initDenetimEvents() {
      // Input event listener
      const searchInput = document.getElementById('denetim-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Selector event listeners
      const filters = [
        'denetim-filter-status',
        'denetim-filter-type',
        'denetim-filter-auditor',
        'denetim-filter-date'
      ];
      filters.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            denetimCurrentPage = 1;
            renderDenetimListData();
          });
        }
      });

      // Limit Select
      const limitSelect = document.getElementById('denetim-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          denetimLimit = parseInt(e.target.value) || 10;
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Clear Filters Button
      const clearBtn = document.getElementById('denetim-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          document.getElementById('denetim-search-input').value = '';
          document.getElementById('denetim-filter-status').value = 'Tümü';
          document.getElementById('denetim-filter-type').value = 'Tümü';
          document.getElementById('denetim-filter-auditor').value = 'Tümü';
          document.getElementById('denetim-filter-date').value = 'Tümü';
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Add audit and export buttons triggers
      const yeniBtn = document.getElementById('btn-yeni-denetim');
      if (yeniBtn) {
        yeniBtn.addEventListener('click', () => {
          openYeniDenetimPlaniWizard();
        });
      }

      const exportBtn = document.getElementById('btn-denetim-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Denetim listesi raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }

      const viewAllBtn = document.getElementById('denetim-bottom-view-all');
      if (viewAllBtn) {
        viewAllBtn.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Son gerçekleştirilen tüm denetimlerin rapor detay havuzu açılıyor...');
        });
      }

      // Denetim Detayı navigation event listeners
      const dtBreadcrumbList = document.getElementById('dt-breadcrumb-list');
      const dtBreadcrumbAudits = document.getElementById('dt-breadcrumb-audits');
      const dtBreadcrumbSublist = document.getElementById('dt-breadcrumb-sublist');
      const dtFooterBack = document.getElementById('dt-footer-back');
      const dtFooterList = document.getElementById('dt-footer-list');
      const dtHeaderBackList = document.getElementById('dt-header-back-list');

      const goBackToList = () => navigateToView('denetim-listesi');

      if (dtBreadcrumbList) dtBreadcrumbList.addEventListener('click', goBackToList);
      if (dtBreadcrumbAudits) dtBreadcrumbAudits.addEventListener('click', goBackToList);
      if (dtBreadcrumbSublist) dtBreadcrumbSublist.addEventListener('click', goBackToList);
      if (dtFooterBack) dtFooterBack.addEventListener('click', goBackToList);
      if (dtFooterList) dtFooterList.addEventListener('click', goBackToList);
      if (dtHeaderBackList) dtHeaderBackList.addEventListener('click', goBackToList);

      const dtHeaderDownload = document.getElementById('dt-header-download');
      if (dtHeaderDownload) {
        dtHeaderDownload.addEventListener('click', () => {
          showToast('Denetim Raporu PDF formatında indiriliyor...', 'success');
        });
      }

      const dtHeaderEdit = document.getElementById('dt-header-edit');
      if (dtHeaderEdit) {
        dtHeaderEdit.addEventListener('click', () => {
          showToast('Denetim düzenleme ekranına yönlendiriliyor...', 'info');
        });
      }
    }

    // ==========================================
    // Denetim Planı Dynamic Rendering & Actions
    // ==========================================
    let planCurrentPage = 1;
    let planLimit = 8;

    // Exact audit plans database representing the exact records from your design screenshot (24 items total)
    const PLANS_DB = [
      { planNo: "PLN-2024-024", name: "2024 Yıllık Süreç Denetim Planı", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-023", name: "1. Çeyrek Ürün Denetim Planı", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Devam Ediyor", progress: 75 },
      { planNo: "PLN-2024-022", name: "2. Çeyrek Süreç Denetim Planı", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", category: "Metal", period: "Haziran 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-021", name: "Yıllık Sistem Denetim Planı", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", category: "Metal", period: "Ağustos 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-020", name: "2024 Yıllık Ürün Denetim Planı", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Ürün Denetimi", category: "Makine & Ekipman", period: "Temmuz 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-019", name: "2. Çeyrek Süreç Denetim Planı", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", category: "Metal", period: "Haziran 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-018", name: "Yıllık Tedarikçi Denetim Planı", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Sistem Denetimi", category: "Makine & Ekipman", period: "Eylül 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-017", name: "2024 Yıllık Süreç Denetim Planı", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Mayıs 2024", year: "2024", status: "Gecikmiş", progress: 20 },
      { planNo: "PLN-2024-016", name: "Saha İSG & Çevre Denetim Planı", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Sistem Denetimi", category: "Elektronik", period: "Haziran 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-015", name: "Lojistik Performans Denetimi", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Ağustos 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-014", name: "Boya Proses Yeterlilik Denetimi", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", category: "Metal", period: "Temmuz 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-013", name: "Kablo Gruplama Ürün Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-012", name: "Sac Metal Şekillendirme Denetimi", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", category: "Metal", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-011", name: "Yıllık Kalibrasyon Sistem Denetimi", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Sistem Denetimi", category: "Makine & Ekipman", period: "Eylül 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-010", name: "PCB Montaj Ürün Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-009", name: "Döküm Proses Denetimi", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-008", name: "Giriş Kalite Muayene Denetimi", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Temmuz 2024", year: "2024", status: "Devam Ediyor", progress: 80 },
      { planNo: "PLN-2024-007", name: "Depolama Şartları Denetimi", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Ağustos 2024", year: "2024", status: "Devam Ediyor", progress: 50 },
      { planNo: "PLN-2024-006", name: "İkincil Parça Proses Denetimi", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Süreç Denetimi", category: "Elektronik", period: "Haziran 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-005", name: "ISO 27001 Bilgi Güvenliği Denetimi", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", category: "Metal", period: "Eylül 2024", year: "2024", status: "Devam Ediyor", progress: 90 },
      { planNo: "PLN-2024-004", name: "CNC Talaşlı İmalat Denetimi", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-003", name: "Plastik Enjeksiyon Proses Denetimi", supplier: "PlastikForm A.Ş.", logoInitials: "PF", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-002", name: "ESD Önlemleri Sistem Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Sistem Denetimi", category: "Elektronik", period: "Sonraki", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-001", name: "Yıllık Tedarikçi Kalite Denetimi", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Sonraki", year: "2024", status: "Gecikmiş", progress: 10 }
    ];

    function renderPlanCalendar() {
      const months = [
        { name: "Mayıs 2024", count: 0, items: [] },
        { name: "Haziran 2024", count: 0, items: [] },
        { name: "Temmuz 2024", count: 0, items: [] },
        { name: "Ağustos 2024", count: 0, items: [] },
        { name: "Eylül 2024", count: 0, items: [] },
        { name: "Sonraki Dönem", count: 0, items: [] }
      ];

      // Group all plans by period
      PLANS_DB.forEach(p => {
        let monthObj = null;
        if (p.period === "Mayıs 2024") monthObj = months[0];
        else if (p.period === "Haziran 2024") monthObj = months[1];
        else if (p.period === "Temmuz 2024") monthObj = months[2];
        else if (p.period === "Ağustos 2024") monthObj = months[3];
        else if (p.period === "Eylül 2024") monthObj = months[4];
        else monthObj = months[5];

        monthObj.count++;
        monthObj.items.push(p);
      });

      const calContainer = document.getElementById('plan-calendar-columns');
      if (!calContainer) return;
      calContainer.innerHTML = '';

      months.forEach(m => {
        const col = document.createElement('div');
        col.style.background = '#fafbfc';
        col.style.border = '1px solid var(--border-color)';
        col.style.borderRadius = 'var(--radius-lg)';
        col.style.padding = '14px';
        col.style.display = 'flex';
        col.style.flexDirection = 'column';
        col.style.gap = '10px';
        col.style.minHeight = '140px';

        col.innerHTML = `
          <div class="u-95ab9890">
            <span class="u-2d7fb284">${m.name}</span>
            <span class="u-9d9487c8">${m.count} Plan</span>
          </div>
          <div class="cal-items-wrapper u-60496a07">
          </div>
        `;

        const wrapper = col.querySelector('.cal-items-wrapper');

        // Render up to 2 items
        const visibleItems = m.items.slice(0, 2);
        visibleItems.forEach(item => {
          const itemEl = document.createElement('div');
          itemEl.style.background = 'white';
          itemEl.style.border = '1px solid var(--border-color)';
          itemEl.style.borderRadius = 'var(--radius-md)';
          itemEl.style.padding = '8px 10px';
          itemEl.style.display = 'flex';
          itemEl.style.alignItems = 'center';
          itemEl.style.justifyContent = 'space-between';
          itemEl.style.boxShadow = '0 1px 2px rgba(0,0,0,0.02)';

          // Indicator color (completed = check icon in green, ongoing/planned = clock in orange)
          let indicatorIcon = 'check-circle';
          let indicatorColor = 'var(--success)';
          if (item.status === 'Planlandı' || item.status === 'Gecikmiş' || item.status === 'Devam Ediyor') {
            indicatorIcon = 'clock';
            indicatorColor = 'var(--orange)';
          }

          itemEl.innerHTML = `
            <div class="u-56503243">
              <span class="u-7043b42d">${item.supplier}</span>
              <span class="u-a1ee9b49">${item.type}</span>
            </div>
            <i data-lucide="${indicatorIcon}" style="width: 13px; height: 13px; color: ${indicatorColor}; flex-shrink: 0;"></i>
          `;
          wrapper.appendChild(itemEl);
        });

        // Add link if there are remaining items
        if (m.items.length > 2) {
          const remainingCount = m.items.length - 2;
          const link = document.createElement('a');
          link.href = '#';
          link.style.fontSize = '10px';
          link.style.fontWeight = '600';
          link.style.color = 'var(--primary)';
          link.style.textDecoration = 'none';
          link.style.marginTop = '4px';
          link.textContent = `Diğer ${remainingCount} plan...`;
          link.addEventListener('click', (e) => {
            e.preventDefault();
            alert(`${m.name} dönemindeki tüm (${m.count}) denetim planları listeleniyor.`);
          });
          wrapper.appendChild(link);
        }

        calContainer.appendChild(col);
      });
    }

    function renderPlanCharts(filteredData) {
      // 1. Compute Plan Distribution
      let completed = 0, ongoing = 0, planned = 0, delayed = 0;
      filteredData.forEach(p => {
        if (p.status === 'Tamamlandı') completed++;
        else if (p.status === 'Devam Ediyor') ongoing++;
        else if (p.status === 'Planlandı') planned++;
        else if (p.status === 'Gecikmiş') delayed++;
      });
      const total = filteredData.length;

      // Render legend for Distribution
      const distLegend = document.getElementById('plan-distribution-legend');
      if (distLegend) {
        distLegend.innerHTML = `
          <div class="u-b2e9a9c7">
            <span class="u-d5e32b30"><span class="u-7ee1d124"></span>Tamamlandı</span>
            <span class="u-ebc1bf60">${completed} <span class="u-4350fd32">(%${total > 0 ? Math.round((completed / total) * 100) : 0})</span></span>
          </div>
          <div class="u-b2e9a9c7">
            <span class="u-d5e32b30"><span class="u-f8ce3b69"></span>Devam Ediyor</span>
            <span class="u-ebc1bf60">${ongoing} <span class="u-4350fd32">(%${total > 0 ? Math.round((ongoing / total) * 100) : 0})</span></span>
          </div>
          <div class="u-b2e9a9c7">
            <span class="u-d5e32b30"><span class="u-ea557167"></span>Planlandı</span>
            <span class="u-ebc1bf60">${planned} <span class="u-4350fd32">(%${total > 0 ? Math.round((planned / total) * 100) : 0})</span></span>
          </div>
          <div class="u-86c88aee">
            <span class="u-d5e32b30"><span class="u-c8889c9b"></span>Gecikmiş</span>
            <span class="u-ebc1bf60">${delayed} <span class="u-4350fd32">(%${total > 0 ? Math.round((delayed / total) * 100) : 0})</span></span>
          </div>
        `;
      }

      if (planDistributionDoughnutInstance) planDistributionDoughnutInstance.destroy();
      const distEl = document.getElementById('plan-distribution-doughnut');
      if (distEl) {
        const distCtx = distEl.getContext('2d');
        planDistributionDoughnutInstance = new Chart(distCtx, {
          type: 'doughnut',
          data: {
            labels: ['Tamamlandı', 'Devam Ediyor', 'Planlandı', 'Gecikmiş'],
            datasets: [{
              data: [completed, ongoing, planned, delayed],
              backgroundColor: ['#10b981', '#3b82f6', '#f97316', '#ef4444'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // 2. Compute Monthly Distribution
      let mMay = 0, mHaz = 0, mTem = 0, mAgu = 0, mEyl = 0, mSonraki = 0;
      filteredData.forEach(p => {
        if (p.period === 'Mayıs 2024') mMay++;
        else if (p.period === 'Haziran 2024') mHaz++;
        else if (p.period === 'Temmuz 2024') mTem++;
        else if (p.period === 'Ağustos 2024') mAgu++;
        else if (p.period === 'Eylül 2024') mEyl++;
        else mSonraki++;
      });

      if (planMonthlyBarInstance) planMonthlyBarInstance.destroy();
      const monthlyEl = document.getElementById('plan-monthly-bar');
      if (monthlyEl) {
        const monthlyCtx = monthlyEl.getContext('2d');
        planMonthlyBarInstance = new Chart(monthlyCtx, {
          type: 'bar',
          data: {
            labels: ['May 24', 'Haz 24', 'Tem 24', 'Ağu 24', 'Eyl 24', 'Sonraki'],
            datasets: [{
              data: [mMay, mHaz, mTem, mAgu, mEyl, mSonraki],
              backgroundColor: '#3b82f6',
              borderRadius: 4,
              barThickness: 16
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: {
                beginAtZero: true,
                ticks: { stepSize: 2, color: '#94a3b8', font: { size: 9 } },
                grid: { color: '#f1f5f9' },
                border: { display: false }
              },
              x: {
                ticks: { color: '#94a3b8', font: { size: 9 } },
                grid: { display: false },
                border: { display: false }
              }
            }
          }
        });
      }

      // 3. Compute Audit Type Distribution
      let tSurec = 0, tUrun = 0, tSistem = 0;
      filteredData.forEach(p => {
        if (p.type === 'Süreç Denetimi') tSurec++;
        else if (p.type === 'Ürün Denetimi') tUrun++;
        else if (p.type === 'Sistem Denetimi') tSistem++;
      });

      const typeLegend = document.getElementById('plan-type-legend');
      if (typeLegend) {
        typeLegend.innerHTML = `
          <div class="u-b2e9a9c7">
            <span class="u-d5e32b30"><span class="u-f8ce3b69"></span>Süreç Denetimi</span>
            <span class="u-ebc1bf60">${tSurec} <span class="u-4350fd32">(%${total > 0 ? Math.round((tSurec / total) * 100) : 0})</span></span>
          </div>
          <div class="u-b2e9a9c7">
            <span class="u-d5e32b30"><span class="u-7ee1d124"></span>Ürün Denetimi</span>
            <span class="u-ebc1bf60">${tUrun} <span class="u-4350fd32">(%${total > 0 ? Math.round((tUrun / total) * 100) : 0})</span></span>
          </div>
          <div class="u-86c88aee">
            <span class="u-d5e32b30"><span class="u-a11b4472"></span>Sistem Denetimi</span>
            <span class="u-ebc1bf60">${tSistem} <span class="u-4350fd32">(%${total > 0 ? Math.round((tSistem / total) * 100) : 0})</span></span>
          </div>
        `;
      }

      if (planTypeDoughnutInstance) planTypeDoughnutInstance.destroy();
      const typeEl = document.getElementById('plan-type-doughnut');
      if (typeEl) {
        const typeCtx = typeEl.getContext('2d');
        planTypeDoughnutInstance = new Chart(typeCtx, {
          type: 'doughnut',
          data: {
            labels: ['Süreç Denetimi', 'Ürün Denetimi', 'Sistem Denetimi'],
            datasets: [{
              data: [tSurec, tUrun, tSistem],
              backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }
    }

    function renderDenetimPlanData() {
      // 1. Get current filters
      const searchQuery = document.getElementById('plan-search-input').value.toLowerCase();
      const filterStatus = document.getElementById('plan-filter-status').value;
      const filterYear = document.getElementById('plan-filter-year').value;
      const filterPeriod = document.getElementById('plan-filter-period').value;
      const filterType = document.getElementById('plan-filter-type').value;
      const filterCategory = document.getElementById('plan-filter-category').value;

      // 2. Perform Filtering
      let filtered = PLANS_DB.filter(p => {
        const matchesQuery = p.planNo.toLowerCase().includes(searchQuery) ||
          p.name.toLowerCase().includes(searchQuery) ||
          p.supplier.toLowerCase().includes(searchQuery);

        const matchesStatus = filterStatus === 'Tümü' || p.status === filterStatus;
        const matchesYear = p.year === filterYear;
        const matchesPeriod = filterPeriod === 'Tümü' || p.period === filterPeriod;
        const matchesType = filterType === 'Tümü' || p.type === filterType;
        const matchesCategory = filterCategory === 'Tümü' || p.category === filterCategory;

        return matchesQuery && matchesStatus && matchesYear && matchesPeriod && matchesType && matchesCategory;
      });

      // 3. Pagination limits
      const totalFiltered = filtered.length;
      const maxPage = Math.ceil(totalFiltered / planLimit) || 1;
      if (planCurrentPage > maxPage) planCurrentPage = maxPage;

      const startIdx = (planCurrentPage - 1) * planLimit;
      const endIdx = startIdx + planLimit;
      const paginated = filtered.slice(startIdx, endIdx);

      // 4. Render Table Rows
      const tbody = document.getElementById('plan-tbody');
      if (tbody) {
        tbody.innerHTML = '';

        if (totalFiltered === 0) {
          tbody.innerHTML = `
            <tr>
              <td colspan="8" class="u-ea4c13c2">
                Arama kriterlerine uyan denetim planı bulunamadı.
              </td>
            </tr>
          `;
        } else {
          paginated.forEach(p => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border-color)';
            tr.style.height = '52px';

            // Badge colors
            let badgeClass = 'badge planned';
            if (p.status === 'Tamamlandı') badgeClass = 'badge completed';
            else if (p.status === 'Devam Ediyor') badgeClass = 'badge low';
            else if (p.status === 'Gecikmiş') badgeClass = 'badge passive';

            // Type Badge Colors
            let typePillStyle = 'background-color: var(--primary-light); color: var(--primary);';
            if (p.type === 'Ürün Denetimi') typePillStyle = 'background-color: var(--info-light); color: var(--info);';
            else if (p.type === 'Sistem Denetimi') typePillStyle = 'background-color: var(--teal-light); color: var(--teal);';

            const typePillHtml = `<span style="padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 600; ${typePillStyle}">${p.type}</span>`;

            // Generate initials logo or ABC logo
            let logoHtml = '';
            if (p.supplier === 'ABC Makine Ltd.') {
              logoHtml = `<div class="u-25681deb"><img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'>ABC</text></svg>" style="width: 100%; height: 100%; object-fit: contain;"/></div>`;
            } else {
              logoHtml = `<div class="u-559703ea">${p.logoInitials}</div>`;
            }

            // Progress Bar color
            let progressColor = 'var(--primary)';
            if (p.status === 'Tamamlandı') progressColor = 'var(--success)';
            else if (p.status === 'Gecikmiş') progressColor = 'var(--danger)';

            tr.innerHTML = `
              <td class="u-75b5c0c9">${p.planNo}</td>
              <td class="u-8d2fa0ce">${p.name}</td>
              <td>
                <div class="u-6b551596">
                  ${logoHtml}
                  <span class="u-8d2fa0ce">${p.supplier}</span>
                </div>
              </td>
              <td>${typePillHtml}</td>
              <td class="u-274ec1b3">${p.period}</td>
              <td class="u-7023da70"><span class="${badgeClass} u-b16ed210">${p.status}</span></td>
              <td>
                <div class="u-e799f887">
                  <span class="u-63c997c3">${p.progress}%</span>
                  <div class="u-95b04d37">
                    <div style="width: ${p.progress}%; height: 100%; background-color: ${progressColor}; border-radius: 2px;"></div>
                  </div>
                </div>
              </td>
              <td class="u-7023da70">
                <div class="u-d5e32b30">
                  <button class="btn u-89f57d84" onclick="alert('${p.planNo} plan detayı görüntüleniyor...')"><i data-lucide="eye" class="u-9e595149"></i></button>
                  <button class="btn u-89f57d84" onclick="alert('${p.planNo} planı düzenleniyor...')"><i data-lucide="edit-3" class="u-9e595149"></i></button>
                  <button class="btn u-89f57d84" onclick="alert('${p.planNo} diğer işlemler...')"><i data-lucide="more-horizontal" class="u-9e595149"></i></button>
                </div>
              </td>
            `;
            tbody.appendChild(tr);
          });
        }
      }

      // 5. Update pagination info
      const paginationInfo = document.getElementById('plan-pagination-info');
      if (paginationInfo) {
        const toNum = Math.min(endIdx, totalFiltered);
        paginationInfo.textContent = totalFiltered > 0 ? `${startIdx + 1} - ${toNum} / ${totalFiltered} plan` : '0 plan';
      }

      // 6. Populate Pagination buttons
      const pagBtns = document.getElementById('plan-pagination-buttons');
      if (pagBtns) {
        pagBtns.innerHTML = '';

        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `pagination-btn ${planCurrentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
        prevBtn.addEventListener('click', () => {
          if (planCurrentPage > 1) {
            planCurrentPage--;
            renderDenetimPlanData();
          }
        });
        pagBtns.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= maxPage; i++) {
          const btn = document.createElement('button');
          btn.className = `pagination-btn ${planCurrentPage === i ? 'active' : ''}`;
          btn.textContent = i;
          btn.addEventListener('click', () => {
            planCurrentPage = i;
            renderDenetimPlanData();
          });
          pagBtns.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `pagination-btn ${planCurrentPage === maxPage ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
        nextBtn.addEventListener('click', () => {
          if (planCurrentPage < maxPage) {
            planCurrentPage++;
            renderDenetimPlanData();
          }
        });
        pagBtns.appendChild(nextBtn);
      }

      // 7. Render charts and bottom calendar
      renderPlanCharts(filtered);
      renderPlanCalendar();

      // 8. Trigger Lucide Icons instantiation
      lucide.createIcons();
    }

    function initDenetimPlanEvents() {
      // Input event listener
      const searchInput = document.getElementById('plan-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Selector event listeners
      const filters = [
        'plan-filter-status',
        'plan-filter-year',
        'plan-filter-period',
        'plan-filter-type',
        'plan-filter-category'
      ];
      filters.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            planCurrentPage = 1;
            renderDenetimPlanData();
          });
        }
      });

      // Limit Select
      const limitSelect = document.getElementById('plan-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          planLimit = parseInt(e.target.value) || 8;
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Clear Filters Button
      const clearBtn = document.getElementById('plan-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          document.getElementById('plan-search-input').value = '';
          document.getElementById('plan-filter-status').value = 'Tümü';
          document.getElementById('plan-filter-year').value = '2024';
          document.getElementById('plan-filter-period').value = 'Tümü';
          document.getElementById('plan-filter-type').value = 'Tümü';
          document.getElementById('plan-filter-category').value = 'Tümü';
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Add buttons triggers
      const yeniBtn = document.getElementById('btn-yeni-denetim-plani');
      if (yeniBtn) {
        yeniBtn.addEventListener('click', () => {
          openYeniDenetimPlaniWizard();
        });
      }

      const exportBtn = document.getElementById('btn-denetim-plani-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Denetim plan raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }
    }

    // ==========================================
    // YENİ DENETİM PLANLAMA WIZARD CONTROLLER
    // ==========================================
    let currentWizardStep = 1;
    let selectedWizardLocations = [];
    let selectedWizardDepartments = [];
    let wizardUploadedFiles = [];

    function renderWizardLocationsChips() {
      const chipsContainer = document.getElementById('wz-step2-location-chips');
      if (!chipsContainer) return;
      chipsContainer.innerHTML = '';
      selectedWizardLocations.forEach(loc => {
        const chip = document.createElement('span');
        chip.className = 'wizard-chip';
        chip.style.cssText = 'background: rgba(30, 111, 253, 0.08); color: var(--primary); padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; border: 1px solid rgba(30, 111, 253, 0.16); margin-right: 8px; margin-bottom: 8px;';
        chip.innerHTML = `${loc} <span class="wizard-chip-remove u-3aba1205">×</span>`;
        
        chip.querySelector('.wizard-chip-remove').addEventListener('click', (e) => {
          e.stopPropagation();
          selectedWizardLocations = selectedWizardLocations.filter(item => item !== loc);
          renderWizardLocationsChips();
        });
        chipsContainer.appendChild(chip);
      });
      
      const selectEl = document.getElementById('wz-step2-locations');
      if (selectEl) {
        selectEl.setAttribute('data-selected-values', selectedWizardLocations.join(', '));
      }
    }

    function renderWizardDepartmentsChips() {
      const chipsContainer = document.getElementById('wz-step2-department-chips');
      if (!chipsContainer) return;
      chipsContainer.innerHTML = '';
      selectedWizardDepartments.forEach(dept => {
        const chip = document.createElement('span');
        chip.className = 'wizard-chip';
        chip.style.cssText = 'background: rgba(30, 111, 253, 0.08); color: var(--primary); padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 500; display: inline-flex; align-items: center; gap: 6px; border: 1px solid rgba(30, 111, 253, 0.16); margin-right: 8px; margin-bottom: 8px;';
        chip.innerHTML = `${dept} <span class="wizard-chip-remove u-3aba1205">×</span>`;
        
        chip.querySelector('.wizard-chip-remove').addEventListener('click', (e) => {
          e.stopPropagation();
          selectedWizardDepartments = selectedWizardDepartments.filter(item => item !== dept);
          renderWizardDepartmentsChips();
        });
        chipsContainer.appendChild(chip);
      });
      
      const selectEl = document.getElementById('wz-step2-departments');
      if (selectEl) {
        selectEl.setAttribute('data-selected-values', selectedWizardDepartments.join(', '));
      }
    }

    let selectedWizardTimeline = [
      {
        dayHeader: "17 Haziran 2024 - Pazartesi",
        items: [
          { time: "09:00 - 09:30", desc: "Açılış Toplantısı & Genel Değerlendirme" },
          { time: "09:30 - 11:00", desc: "Kalite Yönetim Sistemi İncelemesi" },
          { time: "11:00 - 12:30", desc: "Dokümantasyon & Kayıt İncelemesi" },
          { time: "13:30 - 15:00", desc: "Süreçlerin Yerinde İncelenmesi" },
          { time: "15:00 - 17:00", desc: "Üretim Alanı Gözlemleri" }
        ]
      },
      {
        dayHeader: "18 Haziran 2024 - Salı",
        items: [
          { time: "09:00 - 10:30", desc: "Üretim Süreçleri İncelemesi" },
          { time: "10:30 - 12:00", desc: "Bakım Yönetimi İncelemesi" },
          { time: "13:00 - 15:00", desc: "Depo & Lojistik Süreçleri" },
          { time: "15:00 - 17:00", desc: "Personel Görüşmeleri" }
        ]
      },
      {
        dayHeader: "19 Haziran 2024 - Çarşamba",
        items: [
          { time: "09:00 - 10:30", desc: "Kapanış Toplantısı" },
          { time: "10:30 - 12:00", desc: "Bulguların Değerlendirilmesi" },
          { time: "13:00 - 15:00", desc: "Rapor Taslağı Oluşturma" },
          { time: "15:00 - 16:00", desc: "Kapanış & Teşekkür" }
        ]
      },
      {
        dayHeader: "20 Haziran 2024 - Perşembe",
        items: [
          { time: "09:00 - 17:00", desc: "(Opsiyonel) Ek İncelemeler" }
        ]
      },
      {
        dayHeader: "21 Haziran 2024 - Cuma",
        items: [
          { time: "09:00 - 12:00", desc: "(Opsiyonel) Takip Görüşmeleri" }
        ]
      }
    ];
    let isEditingWizardTimeline = false;

    function renderWizardTimeline() {
      const container = document.getElementById('wz-schedule-container');
      if (!container) return;
      container.innerHTML = '';

      selectedWizardTimeline.forEach((dayObj, dayIndex) => {
        const dayDiv = document.createElement('div');

        if (isEditingWizardTimeline) {
          // EDIT MODE
          dayDiv.className = 'wizard-schedule-day-edit';

          // Day Header
          const headerDiv = document.createElement('div');
          headerDiv.className = 'wizard-schedule-day-header-edit';
          
          const titleSpan = document.createElement('span');
          titleSpan.textContent = dayObj.dayHeader;
          headerDiv.appendChild(titleSpan);
          dayDiv.appendChild(headerDiv);

          // Day Body
          const bodyDiv = document.createElement('div');
          bodyDiv.className = 'wizard-schedule-day-body-edit';

          dayObj.items.forEach((item, itemIndex) => {
            const itemRow = document.createElement('div');
            itemRow.className = 'wizard-schedule-row-edit';
            
            // Grip Handle
            const gripSpan = document.createElement('span');
            gripSpan.className = 'wizard-schedule-grip-edit';
            gripSpan.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-grip-vertical u-310ddef6"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>`;
            itemRow.appendChild(gripSpan);

            // Time input
            const timeInput = document.createElement('input');
            timeInput.type = 'text';
            timeInput.className = 'wizard-schedule-time-input-edit';
            timeInput.value = item.time;
            timeInput.placeholder = 'Saat (örn: 09:00 - 09:30)';
            timeInput.addEventListener('input', (e) => {
              item.time = e.target.value;
            });
            itemRow.appendChild(timeInput);

            // Description input
            const descInput = document.createElement('input');
            descInput.type = 'text';
            descInput.className = 'wizard-schedule-desc-input-edit';
            descInput.value = item.desc;
            descInput.placeholder = 'Açıklama';
            descInput.addEventListener('input', (e) => {
              item.desc = e.target.value;
            });
            itemRow.appendChild(descInput);

            // Actions Container
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'wizard-schedule-actions-edit';

            // Edit button (focuses time/desc)
            const editRowBtn = document.createElement('button');
            editRowBtn.type = 'button';
            editRowBtn.className = 'wizard-schedule-btn-action-edit edit-btn';
            editRowBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pencil"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`;
            editRowBtn.title = 'Düzenle';
            editRowBtn.addEventListener('click', () => {
              descInput.focus();
            });
            actionsDiv.appendChild(editRowBtn);

            // Delete button
            const deleteRowBtn = document.createElement('button');
            deleteRowBtn.type = 'button';
            deleteRowBtn.className = 'wizard-schedule-btn-action-edit delete-btn';
            deleteRowBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`;
            deleteRowBtn.title = 'Sil';
            deleteRowBtn.addEventListener('click', () => {
              dayObj.items.splice(itemIndex, 1);
              renderWizardTimeline();
            });
            actionsDiv.appendChild(deleteRowBtn);

            itemRow.appendChild(actionsDiv);
            bodyDiv.appendChild(itemRow);
          });

          // Add Row Button at bottom of card
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'wizard-schedule-add-btn-edit';
          addBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus u-14528271"><path d="M5 12h14"/><path d="M12 5v14"/></svg> Aşama Ekle`;
          addBtn.addEventListener('click', () => {
            dayObj.items.push({ time: '09:00 - 10:00', desc: 'Yeni Aktivite' });
            renderWizardTimeline();
          });
          bodyDiv.appendChild(addBtn);

          dayDiv.appendChild(bodyDiv);
        } else {
          // VIEW MODE
          dayDiv.className = 'wizard-schedule-day-view';

          // Day Header
          const headerDiv = document.createElement('div');
          headerDiv.className = 'wizard-schedule-day-header-view';
          headerDiv.textContent = dayObj.dayHeader;
          dayDiv.appendChild(headerDiv);

          // Day Body
          dayObj.items.forEach((item) => {
            const itemRow = document.createElement('div');
            itemRow.className = 'wizard-schedule-row-view';
            itemRow.innerHTML = `
              <span class="wizard-schedule-time-view">${item.time}</span>
              <span class="wizard-schedule-desc-view">${item.desc}</span>
            `;
            dayDiv.appendChild(itemRow);
          });
        }

        container.appendChild(dayDiv);
      });

      // Update the toggle button text/state
      const btnIcon = document.getElementById('wz-schedule-btn-icon');
      const btnText = document.getElementById('wz-schedule-btn-text');
      const editBtn = document.getElementById('wz-btn-edit-schedule');

      if (editBtn && btnText) {
        if (isEditingWizardTimeline) {
          editBtn.className = 'btn btn-primary is-padding-6px-12px-font-size-a73d67';
          editBtn.style.backgroundColor = '#10b981';
          editBtn.style.borderColor = '#10b981';
          btnText.textContent = 'Değişiklikleri Kaydet';
          if (btnIcon) {
            btnIcon.style.display = 'none';
          }
        } else {
          editBtn.className = 'btn btn-secondary is-padding-6px-12px-font-size-a73d67';
          editBtn.style.backgroundColor = '';
          editBtn.style.borderColor = '';
          btnText.textContent = 'Zaman Çizelgesi Düzenle';
          if (btnIcon) {
            btnIcon.style.display = 'inline-block';
          }
        }
      }
    }

    function openYeniDenetimPlaniWizard() {
      currentWizardStep = 1;
      const modal = document.getElementById('modal-yeni-denetim-plani');
      if (!modal) return;

      // Reset selected chips arrays to empty
      selectedWizardLocations = [];
      selectedWizardDepartments = [];
      wizardUploadedFiles = [];
      renderWizardLocationsChips();
      renderWizardDepartmentsChips();
      renderWizardUploadedFiles();

      // Reset schedule timeline to initial default
      selectedWizardTimeline = [
        {
          dayHeader: "17 Haziran 2024 - Pazartesi",
          items: [
            { time: "09:00 - 09:30", desc: "Açılış Toplantısı & Genel Değerlendirme" },
            { time: "09:30 - 11:00", desc: "Kalite Yönetim Sistemi İncelemesi" },
            { time: "11:00 - 12:30", desc: "Dokümantasyon & Kayıt İncelemesi" },
            { time: "13:30 - 15:00", desc: "Süreçlerin Yerinde İncelenmesi" },
            { time: "15:00 - 17:00", desc: "Üretim Alanı Gözlemleri" }
          ]
        },
        {
          dayHeader: "18 Haziran 2024 - Salı",
          items: [
            { time: "09:00 - 10:30", desc: "Üretim Süreçleri İncelemesi" },
            { time: "10:30 - 12:00", desc: "Bakım Yönetimi İncelemesi" },
            { time: "13:00 - 15:00", desc: "Depo & Lojistik Süreçleri" },
            { time: "15:00 - 17:00", desc: "Personel Görüşmeleri" }
          ]
        },
        {
          dayHeader: "19 Haziran 2024 - Çarşamba",
          items: [
            { time: "09:00 - 10:30", desc: "Kapanış Toplantısı" },
            { time: "10:30 - 12:00", desc: "Bulguların Değerlendirilmesi" },
            { time: "13:00 - 15:00", desc: "Rapor Taslağı Oluşturma" },
            { time: "15:00 - 16:00", desc: "Kapanış & Teşekkür" }
          ]
        },
        {
          dayHeader: "20 Haziran 2024 - Perşembe",
          items: [
            { time: "09:00 - 17:00", desc: "(Opsiyonel) Ek İncelemeler" }
          ]
        },
        {
          dayHeader: "21 Haziran 2024 - Cuma",
          items: [
            { time: "09:00 - 12:00", desc: "(Opsiyonel) Takip Görüşmeleri" }
          ]
        }
      ];
      isEditingWizardTimeline = false;
      // Sort initial timeline by default
      sortTimelineItems();
      renderWizardTimeline();

      // 1. Reset forms & values
      if (typeof validateWizardStep === 'function') validateWizardStep(0);
      document.getElementById('wz-step1-name').value = "";
      document.getElementById('wz-step1-desc').value = "";
      document.getElementById('wz-step1-goal').value = "";
      document.getElementById('wz-step1-priority').value = "Orta";
      document.getElementById('wz-step1-frequency').value = "Yıllık";
      document.getElementById('wz-step1-targetdate').value = "";

      const excludedInput = document.getElementById('wz-step2-excluded');
      if (excludedInput) excludedInput.value = "";

      const dateRangeInput = document.getElementById('wz-step3-daterange');
      if (dateRangeInput) dateRangeInput.value = "";

      // Clear dynamic criteria items
      document.querySelectorAll('.wizard-checkbox-grid .dynamic-criteria-item').forEach(item => item.remove());

      // Reset checked states of the 4 default checklists
      const ext1 = document.getElementById('wz-step2-ext1'); if (ext1) ext1.checked = true;
      const ext2 = document.getElementById('wz-step2-ext2'); if (ext2) ext2.checked = true;
      const ext3 = document.getElementById('wz-step2-ext3'); if (ext3) ext3.checked = false;
      const ext4 = document.getElementById('wz-step2-ext4'); if (ext4) ext4.checked = true;

      // Reset radio button card groupings to default selections
      document.querySelectorAll('.wizard-radio-option').forEach(opt => {
        opt.classList.remove('selected');
        const dot = opt.querySelector('.wizard-radio-dot');
        if (dot) dot.checked = false;
      });

      const defaultKapsam = document.querySelector('.wizard-radio-option[data-radio="kapsam"][data-value="Belirli Lokasyon(lar)"]');
      if (defaultKapsam) {
        defaultKapsam.classList.add('selected');
        const dot = defaultKapsam.querySelector('.wizard-radio-dot');
        if (dot) dot.checked = true;
      }

      const defaultKriter = document.querySelector('.wizard-radio-option[data-radio="kriter"][data-value="Standart / Sertifika"]');
      if (defaultKriter) {
        defaultKriter.classList.add('selected');
        const dot = defaultKriter.querySelector('.wizard-radio-dot');
        if (dot) dot.checked = true;
      }

      // Sync views visibility
      updateWizardScopeFields();
      updateWizardCriteriaFields();

      const prepDateInput = document.getElementById('wz-step3-prepdate');
      if (prepDateInput) prepDateInput.value = "";

      const noteInput = document.getElementById('wz-step3-note');
      if (noteInput) noteInput.value = "";

      // 2. Generate a new code based on PLANS_DB contents
      let maxNum = 24; // Default starting index
      PLANS_DB.forEach(p => {
        const parts = p.planNo.split('-');
        if (parts.length === 3) {
          const num = parseInt(parts[2]);
          if (!isNaN(num) && num > maxNum) maxNum = num;
        }
      });
      const nextNum = maxNum + 1;
      const formattedCode = `PLN-2024-${String(nextNum).padStart(3, '0')}`;
      document.getElementById('wz-step1-code').value = formattedCode;

      // 3. Dynamic Supplier dropdown load
      const supplierSelect = document.getElementById('wz-step1-supplier-select');
      if (supplierSelect) {
        supplierSelect.innerHTML = '<option value="">-- Tedarikçi Seçiniz --</option>';
        MOCK_DATA.suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.name;
          opt.textContent = `${s.name} (Skor: ${s.score.toFixed(1).replace('.', ',')})`;
          supplierSelect.appendChild(opt);
        });
      }

      // Restore supplier dropdown state
      document.getElementById('wz-supplier-dropdown-wrapper').style.display = 'block';
      document.getElementById('wz-supplier-selected-block').style.display = 'none';
      document.getElementById('wz-step1-lastdate').value = "-";

      // 4. Update wizard steps views
      updateWizardUI();

      // 5. Open modal (fade in)
      modal.style.display = 'flex';
      modal.style.opacity = '0';
      setTimeout(() => {
        modal.style.transition = 'opacity 0.25s ease';
        modal.style.opacity = '1';
      }, 10);

      // Recreate Lucide Icons
      lucide.createIcons();
    }

    function updateWizardUI() {
      // Hide all step screens
      const screens = document.querySelectorAll('.wizard-step-screen');
      screens.forEach(s => s.classList.remove('active'));

      // Show active screen
      const activeScreen = document.querySelector(`.wizard-step-screen[data-step="${currentWizardStep}"]`);
      if (activeScreen) activeScreen.classList.add('active');

      // Update progress bar circles
      const items = document.querySelectorAll('.wizard-step-item');
      items.forEach((item, idx) => {
        const stepNum = idx + 1;
        item.classList.remove('active', 'completed');
        if (stepNum === currentWizardStep) {
          item.classList.add('active');
        } else if (stepNum < currentWizardStep) {
          item.classList.add('completed');
        }
      });

      // Update progress fill line width
      const fill = document.getElementById('wizard-progress-fill');
      if (fill) {
        const pct = ((currentWizardStep - 1) / 4) * 100;
        fill.style.width = `${pct}%`;
      }

      // Update Footer buttons
      const btnBack = document.getElementById('wz-btn-back');
      const btnNext = document.getElementById('wz-btn-next');
      const btnDraft = document.getElementById('wz-btn-draft');
      const btnSave = document.getElementById('wz-btn-save');

      if (currentWizardStep === 1) {
        if (btnBack) btnBack.style.display = 'none';
        if (btnDraft) btnDraft.style.display = 'none';
        if (btnNext) {
          btnNext.style.display = 'flex';
          btnNext.querySelector('span').textContent = 'İleri';
        }
        if (btnSave) btnSave.style.display = 'none';
      } else if (currentWizardStep > 1 && currentWizardStep < 5) {
        if (btnBack) btnBack.style.display = 'flex';
        if (btnDraft) btnDraft.style.display = 'none';
        if (btnNext) {
          btnNext.style.display = 'flex';
          btnNext.querySelector('span').textContent = 'İleri';
        }
        if (btnSave) btnSave.style.display = 'none';
      } else if (currentWizardStep === 5) {
        if (btnBack) btnBack.style.display = 'flex';
        if (btnDraft) btnDraft.style.display = 'flex';
        if (btnNext) btnNext.style.display = 'none';
        if (btnSave) btnSave.style.display = 'flex';
        
        // Compile inputs and fill Preview Screen
        compilePreviewData();
      }

      // Scroll wizard body to top
      const body = document.querySelector('.wizard-modal-body');
      if (body) body.scrollTop = 0;
    }

    function compilePreviewData() {
      // 1. Genel Bilgiler
      const name = document.getElementById('wz-step1-name').value;
      const type = document.getElementById('wz-step1-type').value;
      const code = document.getElementById('wz-step1-code').value;
      
      const supplierSelect = document.getElementById('wz-step1-supplier-select');
      const isSupplierSelected = document.getElementById('wz-supplier-selected-block').style.display === 'flex';
      const supplierName = isSupplierSelected 
        ? document.getElementById('wz-selected-supplier-name').textContent 
        : (supplierSelect ? supplierSelect.value : "-");

      const location = document.getElementById('wz-step1-location').value;
      const dept = document.getElementById('wz-step1-department').value;
      const goal = document.getElementById('wz-step1-goal').value || "-";
      const priority = document.getElementById('wz-step1-priority').value;
      const durationNum = document.getElementById('wz-step3-duration').value;
      const desc = document.getElementById('wz-step1-desc').value || "-";

      document.getElementById('sm-type').textContent = type;
      document.getElementById('sm-name').textContent = name;
      document.getElementById('sm-code').textContent = code;
      document.getElementById('sm-supplier').textContent = supplierName || "-";
      document.getElementById('sm-location').textContent = location;
      document.getElementById('sm-dept').textContent = dept;
      document.getElementById('sm-goal').textContent = goal;
      document.getElementById('sm-priority').textContent = priority;
      document.getElementById('sm-duration').textContent = `${durationNum} gün`;
      document.getElementById('sm-desc').textContent = desc;

      // 2. Kapsam & Kriterler
      let scopeType = "Belirli Lokasyon(lar)";
      const scopeOptionSelected = document.querySelector('.wizard-radio-option.selected[data-radio="kapsam"]');
      if (scopeOptionSelected) {
        scopeType = scopeOptionSelected.getAttribute('data-value');
      }

      const scopeLocs = selectedWizardLocations.length > 0 ? selectedWizardLocations.join(', ') : "-";
      const scopeDepts = selectedWizardDepartments.length > 0 ? selectedWizardDepartments.join(', ') : "-";
      const scopeProcs = document.getElementById('wz-step2-processes').value;
      const scopeExcl = document.getElementById('wz-step2-excluded').value || "-";

      let critSrc = "Standart / Sertifika";
      const critOptionSelected = document.querySelector('.wizard-radio-option.selected[data-radio="kriter"]');
      if (critOptionSelected) {
        critSrc = critOptionSelected.getAttribute('data-value');
      }

      const critStd = document.getElementById('wz-step2-standard').value;
      const critDetails = document.getElementById('wz-step2-details').value;

      // Build checklist dynamically from ALL checked items in the grid
      let extArr = [];
      const checkboxes = document.querySelectorAll('.wizard-checkbox-grid input[type="checkbox"]');
      checkboxes.forEach(cb => {
        if (cb.checked) {
          // Try to get standard span sibling
          let labelText = "";
          const span = cb.nextElementSibling;
          if (span) {
            labelText = span.textContent.trim();
          } else {
            // Check if it's inside our custom dynamic item div container
            const siblingContainer = cb.closest('div');
            if (siblingContainer) {
              const labelSpan = siblingContainer.querySelector('span');
              if (labelSpan) labelText = labelSpan.textContent.trim();
            }
          }
          if (labelText) extArr.push(labelText);
        }
      });
      const critExt = extArr.length > 0 ? extArr.join(', ') : "-";

      document.getElementById('sm-scope-type').textContent = scopeType;
      document.getElementById('sm-scope-locs').textContent = scopeLocs;
      document.getElementById('sm-scope-depts').textContent = scopeDepts;
      document.getElementById('sm-scope-procs').textContent = scopeProcs;
      document.getElementById('sm-scope-excl').textContent = scopeExcl;
      document.getElementById('sm-crit-src').textContent = critSrc;
      document.getElementById('sm-crit-std').textContent = critStd;
      document.getElementById('sm-crit-details').textContent = critDetails;
      document.getElementById('sm-crit-ext').textContent = critExt;

      // 3. Planlama
      const planDate = document.getElementById('wz-step3-daterange').value;
      const startT = document.getElementById('wz-step3-starttime').value;
      const endT = document.getElementById('wz-step3-endtime').value;
      const locType = document.getElementById('wz-step3-location-type').value;
      const prepDate = document.getElementById('wz-step3-prepdate').value || "-";
      const planType = document.getElementById('wz-step3-type').value;
      const planNote = document.getElementById('wz-step3-note').value || "-";
      const recurrence = document.getElementById('wz-step3-recurrence').value;
      const prioSel = document.getElementById('wz-step3-priority-sel').value;

      document.getElementById('sm-plan-date').textContent = planDate;
      document.getElementById('sm-plan-duration').textContent = `${durationNum} gün`;
      document.getElementById('sm-plan-start').textContent = startT;
      document.getElementById('sm-plan-end').textContent = endT;
      document.getElementById('sm-plan-loc-type').textContent = locType;
      document.getElementById('sm-plan-prep').textContent = prepDate;
      document.getElementById('sm-plan-type').textContent = planType;
      document.getElementById('sm-plan-note').textContent = planNote;
      document.getElementById('sm-plan-recurrence').textContent = recurrence;
      document.getElementById('sm-plan-prio').textContent = prioSel;
      const fileNames = wizardUploadedFiles.map(f => f.name).join(', ') || "-";
      document.getElementById('sm-plan-files').textContent = fileNames;

      // 4. Ekip & Bildirimler
      // Count team rows
      const teamRows = document.querySelectorAll('#wz-team-list-container .wizard-team-row');
      let teamNames = [];
      teamRows.forEach(row => {
        const nameEl = row.querySelector('.wizard-team-name');
        const roleEl = row.querySelector('.wizard-team-badge');
        if (nameEl && roleEl) {
          teamNames.push(`${nameEl.textContent} (${roleEl.textContent})`);
        }
      });
      document.getElementById('sm-team-members').textContent = teamNames.join(', ') || "-";

      const notifyUsers = document.getElementById('wz-step4-notified-users').value;
      
      let chanArr = [];
      if (document.getElementById('wz-step4-chan-email').checked) chanArr.push("E-posta");
      if (document.getElementById('wz-step4-chan-sys').checked) chanArr.push("Sistem");
      if (document.getElementById('wz-step4-chan-sms').checked) chanArr.push("SMS");
      
      let timesArr = [];
      if (document.getElementById('wz-step4-time1').checked) timesArr.push("Oluşturulduğunda");
      if (document.getElementById('wz-step4-time2').checked) timesArr.push("Güncellendiğinde");
      if (document.getElementById('wz-step4-time3').checked) timesArr.push("2 gün önce hatırlatma");

      document.getElementById('sm-notify-users').textContent = notifyUsers;
      document.getElementById('sm-notify-chans').textContent = chanArr.join(', ') || "-";
      document.getElementById('sm-notify-times').textContent = timesArr.join(', ') || "-";

      // 5. Onay & Paylaşım
      const approver = document.getElementById('wz-step4-approver').value;
      const approveDeadline = document.getElementById('wz-step4-approve-deadline').value || "-";
      const accessLvl = document.getElementById('wz-step4-access-lvl').value;
      const extraAccessSelect = document.getElementById('wz-step4-extra-access');
      const extraAccess = extraAccessSelect ? (extraAccessSelect.value || "Yok") : "Yok";

      document.getElementById('sm-approve-by').textContent = approver;
      document.getElementById('sm-approve-date').textContent = approveDeadline;
      document.getElementById('sm-share-lvl').textContent = accessLvl;
      document.getElementById('sm-share-extra').textContent = extraAccess;
    }

    function initWizardEvents() {
      // Hook closing and cancel triggers
      const closeBtn = document.getElementById('wizard-btn-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeWizardModal);
      }

      const cancelBtn = document.getElementById('wz-btn-cancel');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', closeWizardModal);
      }

      // Close modal on escape key
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeWizardModal();
        }
      });

      // Hook back button
      const backBtn = document.getElementById('wz-btn-back');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          if (currentWizardStep > 1) {
            currentWizardStep--;
            updateWizardUI();
          }
        });
      }

      function validateWizardStep(step) {
        const modal = document.getElementById('modal-yeni-denetim-plani');
        if (modal) {
          modal.querySelectorAll('.wz-invalid').forEach(el => {
            el.classList.remove('wz-invalid');
          });
          modal.querySelectorAll('.wz-validation-error').forEach(el => {
            el.remove();
          });
        }

        if (step === 0) return true;

        let isValid = true;

        if (step === 1) {
          const nameInput = document.getElementById('wz-step1-name');
          const nameVal = nameInput ? nameInput.value.trim() : "";
          
          const supplierSelect = document.getElementById('wz-step1-supplier-select');
          const isSupplierSelected = document.getElementById('wz-supplier-selected-block').style.display === 'flex';
          const supplierVal = isSupplierSelected 
            ? document.getElementById('wz-selected-supplier-name').textContent.trim() 
            : (supplierSelect ? supplierSelect.value : "");

          if (!nameVal) {
            isValid = false;
            if (nameInput) {
              nameInput.classList.add('wz-invalid');
              let errMsg = document.createElement('div');
              errMsg.className = 'wz-validation-error';
              errMsg.textContent = 'Lütfen denetim adını giriniz.';
              nameInput.parentNode.appendChild(errMsg);

              nameInput.addEventListener('input', () => {
                nameInput.classList.remove('wz-invalid');
                errMsg.remove();
              }, { once: true });
            }
          }

          if (!supplierVal) {
            isValid = false;
            if (supplierSelect) {
              supplierSelect.classList.add('wz-invalid');
              let errMsg = document.createElement('div');
              errMsg.className = 'wz-validation-error';
              errMsg.textContent = 'Lütfen denetime dahil edilecek tedarikçiyi seçiniz.';
              supplierSelect.parentNode.appendChild(errMsg);

              supplierSelect.addEventListener('change', () => {
                supplierSelect.classList.remove('wz-invalid');
                errMsg.remove();
              }, { once: true });
            }
          }
        } else if (step === 3) {
          const dateRangeInput = document.getElementById('wz-step3-daterange');
          const dateRangeVal = dateRangeInput ? dateRangeInput.value.trim() : "";

          if (!dateRangeVal) {
            isValid = false;
            if (dateRangeInput) {
              dateRangeInput.classList.add('wz-invalid');
              let errMsg = document.createElement('div');
              errMsg.className = 'wz-validation-error';
              errMsg.textContent = 'Lütfen planlanan denetim tarihini giriniz.';
              dateRangeInput.parentNode.parentNode.appendChild(errMsg);

              dateRangeInput.addEventListener('input', () => {
                dateRangeInput.classList.remove('wz-invalid');
                errMsg.remove();
              }, { once: true });
            }
          }
        }

        return isValid;
      }

      // Hook next button
      const nextBtn = document.getElementById('wz-btn-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          // Perform basic step validation
          if (!validateWizardStep(currentWizardStep)) {
            return;
          }

          if (currentWizardStep < 5) {
            currentWizardStep++;
            updateWizardUI();
          }
        });
      }

      // Allow clicking on progress steps if they are before or equal to current step (or any step for demo flexibility)
      const steps = document.querySelectorAll('.wizard-step-item');
      steps.forEach(item => {
        item.addEventListener('click', () => {
          const stepNum = parseInt(item.getAttribute('data-target-step'));
          if (!isNaN(stepNum)) {
            // Demo flexibility: allow clicking any step!
            currentWizardStep = stepNum;
            updateWizardUI();
          }
        });
      });

      // Hook supplier select dropdown change
      const supplierSelect = document.getElementById('wz-step1-supplier-select');
      if (supplierSelect) {
        supplierSelect.addEventListener('change', (e) => {
          const val = e.target.value;
          if (val) {
            // Find in MOCK_DATA
            const supp = MOCK_DATA.suppliers.find(s => s.name === val);
            if (supp) {
              document.getElementById('wz-selected-supplier-name').textContent = supp.name;
              document.getElementById('wz-selected-supplier-code').textContent = `Tedarikçi Kodu: TED-00${supp.id}`;
              document.getElementById('wz-step1-lastdate').value = supp.lastAudit || "-";
              
              // Hide dropdown, show badge box
              document.getElementById('wz-supplier-dropdown-wrapper').style.display = 'none';
              const selectedBlock = document.getElementById('wz-supplier-selected-block');
              selectedBlock.style.display = 'flex';
            }
          }
        });
      }

      // Hook remove selected supplier button
      const removeSuppBtn = document.getElementById('wz-btn-remove-supplier');
      if (removeSuppBtn) {
        removeSuppBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (supplierSelect) supplierSelect.value = "";
          document.getElementById('wz-step1-lastdate').value = "-";
          
          document.getElementById('wz-supplier-selected-block').style.display = 'none';
          document.getElementById('wz-supplier-dropdown-wrapper').style.display = 'block';
        });
      }

      // Hook radio card groups click and make them fully robust and dynamic
      const radioOptions = document.querySelectorAll('.wizard-radio-option');
      radioOptions.forEach(opt => {
        opt.addEventListener('click', (e) => {
          // If click was directly on input dot, let the input's own listener handle it
          if (e.target.classList.contains('wizard-radio-dot')) return;
          
          const radioName = opt.getAttribute('data-radio');
          const siblings = document.querySelectorAll(`.wizard-radio-option[data-radio="${radioName}"]`);
          siblings.forEach(sib => {
            sib.classList.remove('selected');
            const dot = sib.querySelector('.wizard-radio-dot');
            if (dot) dot.checked = false;
          });

          opt.classList.add('selected');
          const dot = opt.querySelector('.wizard-radio-dot');
          if (dot) {
            dot.checked = true;
            // Dispatch a change event so listeners are notified
            dot.dispatchEvent(new Event('change', { bubbles: true }));
          }
          
          // Trigger field updates immediately
          updateWizardScopeFields();
          updateWizardCriteriaFields();
        });
      });

      // Hook radio inputs direct click/change to avoid duplicate bubbling and ensure syncing
      const radioInputs = document.querySelectorAll('.wizard-radio-dot');
      radioInputs.forEach(dot => {
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
        });
        dot.addEventListener('change', () => {
          const opt = dot.closest('.wizard-radio-option');
          if (opt) {
            const radioName = opt.getAttribute('data-radio');
            const siblings = document.querySelectorAll(`.wizard-radio-option[data-radio="${radioName}"]`);
            siblings.forEach(sib => {
              sib.classList.remove('selected');
            });
            opt.classList.add('selected');
          }
          updateWizardScopeFields();
          updateWizardCriteriaFields();
        });
      });

      // Hook Step 2 locations select to dynamic chips
      const locsSelectEl = document.getElementById('wz-step2-locations');
      if (locsSelectEl) {
        locsSelectEl.addEventListener('change', (e) => {
          const val = e.target.value;
          if (val && !selectedWizardLocations.includes(val)) {
            selectedWizardLocations.push(val);
            renderWizardLocationsChips();
          }
          e.target.value = ""; // Reset select dropdown
        });
      }

      // Hook Step 2 departments select to dynamic chips
      const deptsSelectEl = document.getElementById('wz-step2-departments');
      if (deptsSelectEl) {
        deptsSelectEl.addEventListener('change', (e) => {
          const val = e.target.value;
          if (val && !selectedWizardDepartments.includes(val)) {
            selectedWizardDepartments.push(val);
            renderWizardDepartmentsChips();
          }
          e.target.value = ""; // Reset select dropdown
        });
      }

      // Hook Step 3 schedule timeline edit toggle button
      const editScheduleBtn = document.getElementById('wz-btn-edit-schedule');
      if (editScheduleBtn) {
        editScheduleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          
          // If we are currently in edit mode and saving changes, sort robustly
          if (isEditingWizardTimeline) {
            sortTimelineItems();
          }
          
          isEditingWizardTimeline = !isEditingWizardTimeline;
          renderWizardTimeline();
        });
      }

      // Dynamic File Input for Planlama Ekleri (Step 3 Uploads)
      const wzFileInput = document.createElement('input');
      wzFileInput.type = 'file';
      wzFileInput.multiple = true;
      wzFileInput.accept = '.pdf,.docx,.xlsx';
      wzFileInput.style.display = 'none';
      document.body.appendChild(wzFileInput);

      const wzUploadZone = document.getElementById('wz-upload-zone');
      if (wzUploadZone) {
        // Trigger file input dialog when upload zone is clicked
        wzUploadZone.addEventListener('click', (e) => {
          if (e.target.tagName !== 'BUTTON') {
            wzFileInput.click();
          }
        });

        // Add file dialog button listener
        const selectBtn = wzUploadZone.querySelector('button');
        if (selectBtn) {
          selectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            wzFileInput.click();
          });
        }

        // Drag over handlers
        wzUploadZone.addEventListener('dragover', (e) => {
          e.preventDefault();
          wzUploadZone.style.borderColor = 'var(--primary)';
          wzUploadZone.style.backgroundColor = 'rgba(30, 111, 253, 0.04)';
        });

        wzUploadZone.addEventListener('dragleave', () => {
          wzUploadZone.style.borderColor = '';
          wzUploadZone.style.backgroundColor = '';
        });

        wzUploadZone.addEventListener('drop', (e) => {
          e.preventDefault();
          wzUploadZone.style.borderColor = '';
          wzUploadZone.style.backgroundColor = '';
          const files = e.dataTransfer.files;
          if (files.length > 0) {
            handleWizardFileUploads(files);
          }
        });
      }

      wzFileInput.addEventListener('change', () => {
        const files = wzFileInput.files;
        if (files.length > 0) {
          handleWizardFileUploads(files);
        }
      });

      // Hook Step 2 add custom criteria button (Sleek Inline Flow)
      const criteriaInput = document.getElementById('wz-step2-new-criteria-input');
      const criteriaSave = document.getElementById('wz-step2-new-criteria-save');

      if (criteriaInput && criteriaSave) {
        // Save and add new criteria with high fidelity and elegant delete action
        const handleAddCriteria = () => {
          const val = criteriaInput.value.trim();
          if (val !== '') {
            const grid = document.querySelector('.wizard-checkbox-grid');
            if (grid) {
              const nextIndex = grid.querySelectorAll('input[type="checkbox"]').length + 1;
              const label = document.createElement('label');
              label.className = 'wizard-checkbox-item dynamic-criteria-item';
              label.style.display = 'flex';
              label.style.alignItems = 'center';
              label.style.justifyContent = 'space-between';
              label.style.padding = '6px 10px';
              label.style.background = '#f8fafc';
              label.style.borderRadius = '6px';
              label.style.border = '1px solid #e2e8f0';
              label.style.cursor = 'pointer';
              label.style.transition = 'all 0.15s ease';
              
              label.innerHTML = `
                <div class="u-8c90e7c6">
                  <input type="checkbox" id="wz-step2-ext${nextIndex}" checked class="u-23fc59a5">
                  <span class="u-94ae3732">${val}</span>
                </div>
                <button type="button" class="delete-criteria-btn u-5dbf4b61" title="Kriteri Sil">
                  <i data-lucide="x" class="u-9e595149"></i>
                </button>
              `;
              
              grid.appendChild(label);
              
              // Bind remove listener
              const deleteBtn = label.querySelector('.delete-criteria-btn');
              deleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                label.remove();
              });
              
              if (window.lucide) window.lucide.createIcons();
            }
          }
          criteriaInput.value = '';
          criteriaInput.focus();
        };

        criteriaSave.addEventListener('click', (e) => {
          e.preventDefault();
          handleAddCriteria();
        });

        // Pressing Enter key triggers adding
        criteriaInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleAddCriteria();
          }
        });
      }

      // Hook PDF Preview simulator
      const pdfBtn = document.getElementById('wz-btn-pdf-preview');
      if (pdfBtn) {
        pdfBtn.addEventListener('click', () => {
          alert('Denetim Plan Özeti PDF dosyası arka planda oluşturuldu. İndirme simülasyonu başlatılıyor...\nDosya Adı: Denetim_Plani_Ozeti.pdf');
        });
      }

      // Hook Draft button saving
      const draftBtn = document.getElementById('wz-btn-draft');
      if (draftBtn) {
        draftBtn.addEventListener('click', () => {
          savePlanToDatabase("Taslak");
        });
      }

      // Hook Save button saving
      const saveBtn = document.getElementById('wz-btn-save');
      if (saveBtn) {
        saveBtn.addEventListener('click', () => {
          savePlanToDatabase("Planlandı");
        });
      }
    }

    function closeWizardModal() {
      const modal = document.getElementById('modal-yeni-denetim-plani');
      if (modal) {
        modal.style.transition = 'opacity 0.2s ease';
        modal.style.opacity = '0';
        setTimeout(() => {
          modal.style.display = 'none';
        }, 200);
      }
    }

    function renderWizardUploadedFiles() {
      const listContainer = document.getElementById('wz-attached-files-list');
      if (!listContainer) return;
      listContainer.innerHTML = '';

      if (wizardUploadedFiles.length === 0) {
        listContainer.style.display = 'none';
        return;
      }
      listContainer.style.display = 'block';

      wizardUploadedFiles.forEach((file, index) => {
        const row = document.createElement('div');
        row.className = 'wizard-team-row';
        row.style.cssText = 'display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border: 1px solid var(--border-color); border-radius: var(--radius-md); background-color: #f8fafc; margin-bottom: 8px;';
        
        const isUploading = file.status === 'uploading';
        const fileIcon = isUploading ? 'loader' : 'file-text';
        const sizeText = isUploading ? `Yükleniyor...` : `${file.ext} • ${file.size}`;
        
        let spinnerStyle = '';
        if (isUploading) {
          spinnerStyle = `
            border: 2px solid rgba(0,0,0,0.1);
            border-top: 2px solid var(--primary);
            border-radius: 50%;
            width: 14px;
            height: 14px;
            animation: saas-spin 0.8s linear infinite;
            display: inline-block;
          `;
        }

        row.innerHTML = `
          <div class="wizard-team-user u-6b551596">
            ${isUploading 
              ? `<span style="${spinnerStyle}"></span>`
              : `<i data-lucide="file-text" class="u-6e95a645"></i>`
            }
            <div class="wizard-team-info">
              <span class="wizard-team-name u-8262e487">${file.name}</span>
              <span class="wizard-team-spec u-84ec814a">${sizeText}</span>
            </div>
          </div>
          <div class="wizard-team-actions u-245375e5">
            ${!isUploading && file.url 
              ? `<button class="wizard-team-btn download-btn u-a4359d18" title="İndir"><i data-lucide="download" class="u-9e595149"></i></button>`
              : ''
            }
            <button class="wizard-team-btn delete-btn u-c5ffd1ea" title="Kaldır"><i data-lucide="trash-2" class="u-9e595149"></i></button>
          </div>
        `;

        // Bind download event
        const downloadBtn = row.querySelector('.download-btn');
        if (downloadBtn) {
          downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.open(file.url, '_blank');
          });
        }

        // Bind delete event
        const deleteBtn = row.querySelector('.delete-btn');
        if (deleteBtn) {
          deleteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            wizardUploadedFiles.splice(index, 1);
            renderWizardUploadedFiles();
          });
        }

        listContainer.appendChild(row);
      });

      if (window.lucide) window.lucide.createIcons();
    }

    async function handleWizardFileUploads(files) {
      for (const file of files) {
        if (file.size > 10 * 1024 * 1024) {
          showToast(`Dosya boyutu çok büyük: ${file.name} (Maks. 10MB)`, 'error');
          continue;
        }

        const ext = file.name.split('.').pop().toUpperCase();
        const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
        
        // Add to our files list with uploading status
        const fileObj = {
          name: file.name,
          size: sizeStr,
          ext: ext,
          status: 'uploading',
          url: ''
        };
        wizardUploadedFiles.push(fileObj);
        renderWizardUploadedFiles();

        const storagePath = `${ACTIVE_COMPANY_ID}/wizard_${Date.now()}_${file.name}`;
        
        try {
          // Upload to Supabase Storage supplier-documents bucket
          const { data, error } = await supabaseClient.storage
            .from('supplier-documents')
            .upload(storagePath, file);

          if (error) throw error;

          // Retrieve Public CDN URL
          const { data: urlData } = supabaseClient.storage
            .from('supplier-documents')
            .getPublicUrl(storagePath);

          fileObj.url = urlData.publicUrl;
          fileObj.status = 'completed';
          showToast(`Dosya başarıyla yüklendi: ${file.name}`, 'success');
        } catch (err) {
          console.error("Supabase Storage error:", err);
          fileObj.status = 'failed';
          fileObj.size = 'Yükleme başarısız';
          showToast(`Dosya yüklenemedi: ${file.name}`, 'error');
        }
        
        renderWizardUploadedFiles();
      }
    }

    function sortTimelineItems() {
      if (!selectedWizardTimeline) return;
      selectedWizardTimeline.forEach(dayObj => {
        if (!dayObj.items) return;
        dayObj.items.sort((a, b) => {
          const parseTime = (timeStr) => {
            if (!timeStr) return 9999;
            const match = timeStr.trim().match(/(\d{1,2})[:.](\d{2})/);
            if (match) {
              return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
            }
            const hourMatch = timeStr.trim().match(/^(\d{1,2})/);
            if (hourMatch) {
              return parseInt(hourMatch[1], 10) * 60;
            }
            return 9999;
          };
          return parseTime(a.time) - parseTime(b.time);
        });
      });
    }

    function updateWizardScopeFields() {
      const scopeLocsGroup = document.getElementById('wz-group-locations');
      const scopeDeptsGroup = document.getElementById('wz-group-departments');
      const scopeProcsGroup = document.getElementById('wz-group-processes');
      
      if (!scopeLocsGroup || !scopeDeptsGroup || !scopeProcsGroup) return;
      
      // Find selected kapsam type
      let scopeType = "Belirli Lokasyon(lar)";
      const scopeOptionSelected = document.querySelector('.wizard-radio-option.selected[data-radio="kapsam"]');
      if (scopeOptionSelected) {
        scopeType = scopeOptionSelected.getAttribute('data-value');
      }
      
      // Hide all initially
      scopeLocsGroup.style.display = 'none';
      scopeDeptsGroup.style.display = 'none';
      scopeProcsGroup.style.display = 'none';
      
      // Show based on selection
      if (scopeType === "Tüm Organizasyon") {
        // Keep hidden
      } else if (scopeType === "Belirli Lokasyon(lar)") {
        scopeLocsGroup.style.display = 'block';
      } else if (scopeType === "Belirli Departman(lar)") {
        scopeDeptsGroup.style.display = 'block';
      } else if (scopeType === "Süreç Bazlı") {
        scopeProcsGroup.style.display = 'block';
      }
    }

    function updateWizardCriteriaFields() {
      const stdGroup = document.getElementById('wz-group-standard');
      const detailsGroup = document.getElementById('wz-group-details');
      
      if (!stdGroup || !detailsGroup) return;
      
      let critSrc = "Standart / Sertifika";
      const critOptionSelected = document.querySelector('.wizard-radio-option.selected[data-radio="kriter"]');
      if (critOptionSelected) {
        critSrc = critOptionSelected.getAttribute('data-value');
      }
      
      if (critSrc === "Standart / Sertifika") {
        stdGroup.style.display = 'block';
        detailsGroup.style.display = 'block';
      } else {
        stdGroup.style.display = 'none';
        detailsGroup.style.display = 'none';
      }
    }

    function savePlanToDatabase(statusText) {
      // Make sure timeline is fully sorted by time before saving
      sortTimelineItems();
      
      // 1. Collect inputs
      const name = document.getElementById('wz-step1-name').value.trim() || "Yeni Denetim Planı";
      const type = document.getElementById('wz-step1-type').value;
      const code = document.getElementById('wz-step1-code').value;
      
      const supplierSelect = document.getElementById('wz-step1-supplier-select');
      const isSupplierSelected = document.getElementById('wz-supplier-selected-block').style.display === 'flex';
      const supplierName = isSupplierSelected 
        ? document.getElementById('wz-selected-supplier-name').textContent.trim() 
        : (supplierSelect ? supplierSelect.value : "ABC Makine Ltd.");

      const durationNum = document.getElementById('wz-step3-duration').value;
      const prio = document.getElementById('wz-step1-priority').value;

      // Extract category from chosen supplier in MOCK_DATA
      const supp = MOCK_DATA.suppliers.find(s => s.name === supplierName);
      const category = supp ? supp.category : "Genel";
      const initials = supplierName.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase() || "TED";

      // 2. Format Period e.g. "Haziran 2024"
      const dateRangeVal = document.getElementById('wz-step3-daterange').value;
      let periodText = "Haziran 2024";
      if (dateRangeVal.includes(".")) {
        const parts = dateRangeVal.split('.');
        if (parts.length >= 3) {
          const monthsList = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
          const monthIdx = parseInt(parts[1]) - 1;
          if (monthIdx >= 0 && monthIdx < 12) {
            periodText = `${monthsList[monthIdx]} 2024`;
          }
        }
      }

      // 3. Create database record for plans list
      const newPlan = {
        planNo: code,
        name: name,
        supplier: supplierName,
        logoInitials: initials,
        type: type,
        category: category,
        period: periodText,
        year: "2024",
        status: statusText,
        progress: statusText === "Taslak" ? 15 : 0,
        timeline: JSON.parse(JSON.stringify(selectedWizardTimeline)),
        attachments: wizardUploadedFiles.filter(f => f.status === 'completed').map(f => ({ name: f.name, size: f.size, url: f.url }))
      };

      // Push to PLANS_DB array
      PLANS_DB.unshift(newPlan);

      // 3.1. Save to Supabase synced audits list
      try {
        const dataStore = getData();
        if (dataStore && Array.isArray(dataStore.audits)) {
          let dayVal = "15";
          let monthShort = "Haz";
          let yearVal = "2024";

          if (dateRangeVal && dateRangeVal.includes(".")) {
            const cleanDate = dateRangeVal.split('-')[0].trim();
            const dateParts = cleanDate.split('.');
            if (dateParts.length >= 3) {
              dayVal = dateParts[0].padStart(2, '0');
              const mIdx = parseInt(dateParts[1]) - 1;
              const shortMonths = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
              if (mIdx >= 0 && mIdx < 12) {
                monthShort = shortMonths[mIdx];
              }
              yearVal = dateParts[2].trim();
            }
          }

          let maxAuditId = 0;
          dataStore.audits.forEach(a => {
            if (a.id > maxAuditId) maxAuditId = a.id;
          });
          const nextAuditId = maxAuditId + 1;

          const newAudit = {
            id: nextAuditId,
            date: dayVal,
            month: monthShort,
            year: yearVal,
            supplier: supplierName,
            type: type || "Süreç Denetimi",
            auditor: "Sistem Yöneticisi",
            status: statusText === "Taslak" ? "Taslak" : "Planlandı"
          };

          dataStore.audits.unshift(newAudit);
          saveData(dataStore);

          if (typeof renderDashboardData === 'function') {
            renderDashboardData();
          }
        }
      } catch (err) {
        console.error("Error saving planned audit to Supabase:", err);
      }

      // 4. Reset table paginator and render again
      planCurrentPage = 1;
      renderDenetimPlanData();
      renderPlanCalendar();

      // 5. Success Alert and close
      closeWizardModal();
      
      // Beautiful custom floating toast representation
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
        <span>Denetim planı (${code}) başarıyla oluşturuldu!</span>
      `;
      document.body.appendChild(toast);
      lucide.createIcons();

      setTimeout(() => {
        toast.style.animation = 'fadeOut 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
      }, 4000);
    }


    // Render and manage charts inside Denetim Raporu Page
    function renderDenetimRaporData() {
      // Initialize Overall Score Gauge Chart
      if (raporGaugeChartInstance) {
        raporGaugeChartInstance.destroy();
      }

      const gaugeCtx = document.getElementById('rapor-gauge-canvas');
      if (gaugeCtx) {
        raporGaugeChartInstance = new Chart(gaugeCtx.getContext('2d'), {
          type: 'doughnut',
          data: {
            datasets: [{
              data: [92, 8],
              backgroundColor: ['#10b981', '#f1f5f9'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            rotation: 0,
            circumference: 360,
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false }
            }
          }
        });
      }

      // Initialize Non-conformance distribution doughnut
      if (raporNcDoughnutInstance) {
        raporNcDoughnutInstance.destroy();
      }

      const ncCtx = document.getElementById('rapor-nc-doughnut');
      if (ncCtx) {
        raporNcDoughnutInstance = new Chart(ncCtx.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Major', 'Minör', 'Gözlem'],
            datasets: [{
              data: [1, 3, 2],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // Refresh lucide icons
      lucide.createIcons();
    }

    function initDenetimRaporEvents() {
      // Navigation sub-tabs interactivity is handled by switchDenetimRaporuTab
    }

    // ---- DENETIM RAPORU SUB-TAB SWITCHER ----
    const raporTabNames = {
      'ozet': 'Genel Özet',
      'kriter': 'Kriter Performansları',
      'uygunsuzluk': 'Uygunsuzluklar',
      'gozlem': 'Gözlemler',
      'iyi-uygulama': 'İyi Uygulamalar',
      'duzeltici-faaliyet': 'Düzeltici Faaliyetler',
      'ekler': 'Ekler'
    };

    function switchDenetimRaporuTab(tabId, clickedEl) {
      // 1. Update tab link active states
      const navContainer = document.getElementById('rapor-navigation-tabs');
      if (navContainer) {
        navContainer.querySelectorAll('.tab-link').forEach(link => {
          link.classList.remove('active');
          // Swap CSS class for inactive/active styling
          link.classList.remove('u-4cf56396');
          link.classList.add('u-59f7ad88');
        });
      }
      if (clickedEl) {
        clickedEl.classList.add('active');
        clickedEl.classList.remove('u-59f7ad88');
        clickedEl.classList.add('u-4cf56396');
      }

      // 2. Switch active content pane
      document.querySelectorAll('.rapor-tab-pane').forEach(pane => {
        pane.classList.remove('active-pane');
      });
      const targetPane = document.getElementById('rapor-tab-pane-' + tabId);
      if (targetPane) {
        targetPane.classList.add('active-pane');
      }

      // 3. Update breadcrumb
      const breadcrumbSep = document.getElementById('rapor-breadcrumb-sep');
      const breadcrumbActive = document.getElementById('rapor-breadcrumb-active-tab');
      if (tabId === 'ozet') {
        if (breadcrumbSep) breadcrumbSep.style.display = 'none';
        if (breadcrumbActive) breadcrumbActive.style.display = 'none';
      } else {
        if (breadcrumbSep) breadcrumbSep.style.display = '';
        if (breadcrumbActive) {
          breadcrumbActive.style.display = '';
          breadcrumbActive.textContent = raporTabNames[tabId] || tabId;
        }
      }

      // 4. Initialize charts for the selected tab (on-demand)
      initRaporTabCharts(tabId);

      // 5. Refresh Lucide icons for the new tab content
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // Chart initialization helper – creates curated Chart.js visualizations
    function initRaporTabCharts(tabId) {
      const chartColors = {
        primary: '#1e6ffd',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
        info: '#8b5cf6',
        teal: '#14b8a6',
        orange: '#f97316',
        blue: '#3b82f6',
        gray: '#64748b',
        pink: '#ec4899',
        indigo: '#6366f1',
        lime: '#84cc16'
      };

      function safeCreate(canvasId, instanceVar, config) {
        // Destroy existing instance
        if (window['_rapor_' + canvasId]) {
          window['_rapor_' + canvasId].destroy();
          window['_rapor_' + canvasId] = null;
        }
        const ctx = document.getElementById(canvasId);
        if (ctx) {
          window['_rapor_' + canvasId] = new Chart(ctx.getContext('2d'), config);
        }
      }

      if (tabId === 'kriter') {
        // Kriter Performansları – Success Distribution Bar Chart
        safeCreate('kriter-perf-dist-canvas', 'kriterPerfDistInstance', {
          type: 'bar',
          data: {
            labels: ['Kalite', 'Teslimat', 'Fiyat', 'Hizmet', 'Dokümantasyon', 'Teknik Yeterlilik', 'İletişim', 'Sürdürülebilirlik'],
            datasets: [{
              label: 'Başarı Puanı',
              data: [96, 94, 92, 95, 90, 92, 94, 88],
              backgroundColor: [
                chartColors.primary, chartColors.teal, chartColors.success,
                chartColors.info, chartColors.warning, chartColors.orange,
                chartColors.blue, chartColors.lime
              ],
              borderRadius: 6,
              borderSkipped: false
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, max: 100, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 } } },
              x: { grid: { display: false }, ticks: { font: { size: 9 }, maxRotation: 45 } }
            }
          }
        });

        // Weighted Score Doughnut
        safeCreate('kriter-weighted-score-canvas', 'kriterWeightedScoreInstance', {
          type: 'doughnut',
          data: {
            labels: ['Kalite', 'Teslimat', 'Fiyat', 'Hizmet', 'Dokümantasyon', 'Teknik', 'İletişim', 'Sürdürülebilirlik'],
            datasets: [{
              data: [24.0, 18.8, 13.8, 14.3, 9.0, 4.6, 4.7, 4.4],
              backgroundColor: [
                chartColors.primary, chartColors.teal, chartColors.success,
                chartColors.info, chartColors.warning, chartColors.orange,
                chartColors.blue, chartColors.lime
              ],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false, cutout: '70%',
            plugins: { legend: { display: false }, tooltip: { enabled: true } }
          }
        });
      }

      if (tabId === 'uygunsuzluk') {
        // Uygunsuzluk Kriter Dağılımı
        safeCreate('uyg-kriter-dist-canvas', 'uygKriterDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Kalite', 'Dokümantasyon', 'Hizmet', 'Teknik', 'Diğer'],
            datasets: [{
              data: [2, 1, 1, 1, 1],
              backgroundColor: [chartColors.danger, chartColors.warning, chartColors.info, chartColors.teal, chartColors.gray],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });

        // Ciddiyet Dağılımı
        safeCreate('uyg-severity-dist-canvas', 'uygSeverityDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Majör', 'Minör', 'Gözlem'],
            datasets: [{
              data: [1, 3, 2],
              backgroundColor: [chartColors.danger, chartColors.warning, chartColors.blue],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });

        // Durum Dağılımı
        safeCreate('uyg-status-dist-canvas', 'uygStatusDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Açık', 'Devam Eden', 'Kapatıldı'],
            datasets: [{
              data: [2, 2, 2],
              backgroundColor: [chartColors.danger, chartColors.warning, chartColors.success],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });
      }

      if (tabId === 'gozlem') {
        // Gözlem Türü Dağılımı
        safeCreate('gozlem-type-dist-canvas', 'gozlemTypeDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['İyileştirme Fırsatı', 'Potansiyel Risk', 'Bilgi Notu'],
            datasets: [{
              data: [4, 2, 2],
              backgroundColor: [chartColors.blue, chartColors.warning, chartColors.teal],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });

        // Alan Dağılımı
        safeCreate('gozlem-area-dist-canvas', 'gozlemAreaDistInstance', {
          type: 'bar',
          data: {
            labels: ['Üretim', 'Depo', 'Kalite Lab', 'Sevkiyat', 'Ofis'],
            datasets: [{
              label: 'Gözlem Sayısı',
              data: [3, 2, 1, 1, 1],
              backgroundColor: [chartColors.primary, chartColors.teal, chartColors.info, chartColors.orange, chartColors.gray],
              borderRadius: 5, borderSkipped: false
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false, indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: {
              x: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
              y: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
          }
        });

        // Aylık Gözlem Trendi
        safeCreate('gozlem-monthly-dist-canvas', 'gozlemMonthlyDistInstance', {
          type: 'line',
          data: {
            labels: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz'],
            datasets: [{
              label: 'Gözlem',
              data: [1, 2, 1, 3, 2, 1],
              borderColor: chartColors.primary,
              backgroundColor: 'rgba(30, 111, 253, 0.08)',
              fill: true, tension: 0.4, pointRadius: 4,
              pointBackgroundColor: chartColors.primary, pointBorderColor: '#ffffff', pointBorderWidth: 2
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
              x: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
          }
        });
      }

      if (tabId === 'iyi-uygulama') {
        // İyi Uygulama Kriter Dağılımı
        safeCreate('iyi-uyg-kriter-dist-canvas', 'iyiUygKriterDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Kalite', 'Üretim', 'Depo', 'Hizmet', 'İletişim'],
            datasets: [{
              data: [3, 2, 1, 1, 1],
              backgroundColor: [chartColors.success, chartColors.primary, chartColors.teal, chartColors.info, chartColors.blue],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });

        // Etki Seviyesi
        safeCreate('iyi-uyg-impact-dist-canvas', 'iyiUygImpactDistInstance', {
          type: 'bar',
          data: {
            labels: ['Yüksek', 'Orta', 'Düşük'],
            datasets: [{
              label: 'İyi Uygulama',
              data: [4, 3, 1],
              backgroundColor: [chartColors.success, chartColors.blue, chartColors.gray],
              borderRadius: 5, borderSkipped: false
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
              x: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
          }
        });

        // Paylaşılabilirlik
        safeCreate('iyi-uyg-share-dist-canvas', 'iyiUygShareDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Paylaşılabilir', 'Spesifik'],
            datasets: [{
              data: [6, 2],
              backgroundColor: [chartColors.success, chartColors.gray],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });
      }

      if (tabId === 'duzeltici-faaliyet') {
        // DFA Durum Dağılımı
        safeCreate('dfa-status-dist-canvas', 'dfaStatusDistInstance', {
          type: 'doughnut',
          data: {
            labels: ['Tamamlandı', 'Devam Ediyor', 'Gecikti', 'Başlanmadı'],
            datasets: [{
              data: [2, 3, 1, 1],
              backgroundColor: [chartColors.success, chartColors.blue, chartColors.danger, chartColors.gray],
              borderWidth: 2, borderColor: '#ffffff'
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }
        });

        // Hedef Tarih Uyumu
        safeCreate('dfa-target-dist-canvas', 'dfaTargetDistInstance', {
          type: 'bar',
          data: {
            labels: ['Zamanında', 'Gecikmiş', 'Yaklaşan'],
            datasets: [{
              label: 'Faaliyet',
              data: [3, 2, 2],
              backgroundColor: [chartColors.success, chartColors.danger, chartColors.warning],
              borderRadius: 5, borderSkipped: false
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
              x: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
          }
        });

        // İlerleme Hızı
        safeCreate('dfa-progress-dist-canvas', 'dfaProgressDistInstance', {
          type: 'line',
          data: {
            labels: ['1. Hafta', '2. Hafta', '3. Hafta', '4. Hafta'],
            datasets: [{
              label: 'Tamamlanan',
              data: [1, 2, 4, 5],
              borderColor: chartColors.success,
              backgroundColor: 'rgba(16, 185, 129, 0.08)',
              fill: true, tension: 0.4, pointRadius: 4,
              pointBackgroundColor: chartColors.success, pointBorderColor: '#ffffff', pointBorderWidth: 2
            }, {
              label: 'Hedeflenen',
              data: [2, 4, 5, 7],
              borderColor: chartColors.gray,
              borderDash: [5, 5],
              fill: false, tension: 0.4, pointRadius: 3,
              pointBackgroundColor: chartColors.gray
            }]
          },
          options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, usePointStyle: true, padding: 12 } } },
            scales: {
              y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { font: { size: 10 }, stepSize: 1 } },
              x: { grid: { display: false }, ticks: { font: { size: 10 } } }
            }
          }
        });
      }
    }