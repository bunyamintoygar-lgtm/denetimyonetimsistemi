// ==========================================================================
// TEDARIKCILER CONTROLLER (Tedarikciler View Logic)
// ==========================================================================

window.supplierCurrentPage = 1;
window.supplierLimitPerPage = 10;

    // ==========================================
    // Tedarikçiler Dynamic Rendering & Actions  
    // ==========================================
    // managed globally
    // managed globally

    window.renderTedarikcilerData = function() {
      const data = getData();

      // Update KPIs based on total store data
      const totalCount = data.suppliers.length;
      const activeCount = data.suppliers.filter(s => s.status === 'Aktif').length;
      const approvedCount = data.suppliers.filter(s => s.approvalStatus === 'Onaylı').length;
      const pendingCount = data.suppliers.filter(s => s.approvalStatus === 'Beklemede').length;
      const passiveCount = data.suppliers.filter(s => s.approvalStatus === 'Pasif').length;
      const newCount = 5; // Fixed mockup value for new suppliers

      document.getElementById('t-kpi-total').textContent = totalCount;
      document.getElementById('t-kpi-active').textContent = activeCount;
      document.getElementById('t-kpi-approved').textContent = approvedCount;
      document.getElementById('t-kpi-pending').textContent = pendingCount;
      document.getElementById('t-kpi-passive').textContent = passiveCount;
      document.getElementById('t-kpi-new').textContent = newCount;

      // Fetch filter inputs
      const searchQuery = '';
      const selectedCategory = 'Tümü';
      const selectedApproval = 'Tümü';
      const selectedStatus = 'Tümü';
      const selectedScore = 'Tümü';

      // Filter list
      let filtered = data.suppliers.filter(s => {
        // Search matches
        const matchesSearch = !searchQuery ||
          s.name.toLowerCase().includes(searchQuery) ||
          s.category.toLowerCase().includes(searchQuery) ||
          s.city.toLowerCase().includes(searchQuery);

        // Category matches
        const matchesCategory = selectedCategory === 'Tümü' || s.category === selectedCategory;

        // Approval Status matches
        const matchesApproval = selectedApproval === 'Tümü' || s.approvalStatus === selectedApproval;

        // Status matches
        const matchesStatus = selectedStatus === 'Tümü' || s.status === selectedStatus;

        // Score matches
        let matchesScore = true;
        if (selectedScore !== 'Tümü') {
          if (selectedScore === 'mükemmel') matchesScore = s.score >= 90;
          else if (selectedScore === 'iyi') matchesScore = s.score >= 75 && s.score < 90;
          else if (selectedScore === 'orta') matchesScore = s.score >= 60 && s.score < 75;
          else if (selectedScore === 'zayıf') matchesScore = s.score < 60;
        }

        return matchesSearch && matchesCategory && matchesApproval && matchesStatus && matchesScore;
      });

      // Sort by ID in descending order so that the most recently added supplier is always at the very top
      filtered.sort((a, b) => b.id - a.id);

      if (!window.suppliersGrid) {
        window.suppliersGrid = new PremiumGrid({
          containerId: 'tedarikciler-tbody',
          paginationId: 'pagination-buttons-container',
          statsId: 'pagination-info-text',
          gridType: 'tedarikciler',
          pageSize: supplierLimitPerPage,
          columns: [
            {
              key: 'name',
              label: 'Tedarikçi Ünvanı',
              render: (val, row) => {
                const initials = (val || 'TE').substring(0, 2).toUpperCase();
                return `
                  <div class="u-a243fd81" style="display: flex; align-items: center; gap: 10px;">
                    <div class="supplier-avatar" style="width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #fff; flex-shrink: 0; background: linear-gradient(135deg,#3b82f6,#2563eb);">${initials}</div>
                    <div class="u-ad67f16e" style="display: flex; flex-direction: column;">
                      <span class="u-5758004e" style="font-weight: 600; color: #0f172a; line-height: 1.3;">${val}</span>
                      <span class="u-5a74a146" style="font-size: 11px; color: #64748b;">ID: SUP-${row.id.toString().padStart(4, '0')}</span>
                    </div>
                  </div>
                `;
              }
            },
            {
              key: 'category',
              label: 'Kategori'
            },
            {
              key: 'city',
              label: 'Şehir'
            },
            {
              key: 'approvalStatus',
              label: 'Onay Durumu',
              render: (val) => {
                let approvalBadgeClass = val === 'Onaylı' ? 'active-status' : (val === 'Beklemede' ? 'pending-status' : 'passive-status');
                return `<span class="badge ${approvalBadgeClass}">${val}</span>`;
              }
            },
            {
              key: 'score',
              label: 'Performans Skoru',
              render: (val) => {
                let starCount = 1;
                if (val >= 90) starCount = 5;
                else if (val >= 80) starCount = 4;
                else if (val >= 70) starCount = 3;
                else if (val >= 60) starCount = 2;

                let starsHTML = '<div class="stars-container" style="display: flex; align-items: center; margin-top: 2px;">';
                for (let i = 1; i <= 5; i++) {
                  if (i <= starCount) {
                    starsHTML += '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star" style="margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
                  } else {
                    starsHTML += '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star" style="margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
                  }
                }
                starsHTML += '</div>';

                let scoreBadgeColor = val >= 90 ? 'var(--success)' : (val >= 75 ? 'var(--primary)' : (val >= 60 ? 'var(--orange)' : 'var(--danger)'));
                let scoreBg = val >= 90 ? 'var(--success-light)' : (val >= 75 ? 'var(--primary-light)' : (val >= 60 ? 'var(--warning-light)' : 'var(--danger-light)'));

                return `
                  <div class="u-6b551596" style="display: flex; align-items: center; gap: 8px;">
                    <span class="score-badge" style="background-color: ${scoreBg}; color: ${scoreBadgeColor}; font-weight: 700; padding: 2px 6px; border-radius: 4px; font-size: 11px;">${val.toString().replace('.', ',')}</span>
                    ${starsHTML}
                  </div>
                `;
              }
            },
            {
              key: 'lastAudit',
              label: 'Son Denetim',
              render: (val) => val || '-'
            },
            {
              key: 'status',
              label: 'Sistem Durumu',
              style: 'text-align: center;',
              render: (val) => {
                const isAktif = val === 'Aktif';
                return `
                  <div style="display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; color: ${isAktif ? 'var(--success)' : 'var(--text-muted)'}; gap: 6px;">
                    <span class="status-dot ${isAktif ? 'active' : 'passive'}"></span>
                    <span>${val}</span>
                  </div>
                `;
              }
            }
          ],
          customActions: [
            {
              name: 'view',
              title: 'İncele',
              class: 'sh-action-btn--info',
              icon: `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
              onClick: (id, row) => {
                window.openSupplierDetails(id);
              }
            }
          ],
          onDelete: (id) => {
            window.deleteSupplier(id);
          }
        });

        // Override editRow to open the popup modal instead of inline editing
        window.suppliersGrid.editRow = function(id) {
          window.openSupplierEditModal(id);
        };

        // Override insertRow to open the popup modal instead of inline adding
        window.suppliersGrid.insertRow = function() {
          window.openSupplierAddModal();
        };
      } else {
        window.suppliersGrid.pageSize = supplierLimitPerPage;
        window.suppliersGrid.currentPage = supplierCurrentPage;
      }

      window.suppliersGrid.setData(filtered);

      if (window.lucide) window.lucide.createIcons();
    };

    window.openSupplierDetails = function(id) {
      const supplier = getData().suppliers.find(s => s.id === id);
      if (!supplier) return;

      // Switch views
      document.getElementById('view-tedarikciler').classList.remove('active-view');
      document.getElementById('view-tedarikci-detay').classList.add('active-view');
      document.getElementById('view-tedarikci-detay').style.display = 'block';

      // Initials avatar
      const nameWords = (supplier.name || 'TED').split(' ').filter(w => w.length > 0);
      const initials = nameWords.length > 1 
        ? (nameWords[0][0] + nameWords[1][0]).toUpperCase()
        : nameWords[0].substring(0, 3).toUpperCase();
      const avatarBox = document.getElementById('d-avatar-box');
      if (avatarBox) {
        avatarBox.innerHTML = `${initials}<br><span class="u-bd9a96a3">TEDARİKÇİ</span>`;
      }

      // Company Name & Status Badge
      const statusText = supplier.status || 'Aktif';
      const isAktif = statusText === 'Aktif';
      const compNameEl = document.getElementById('d-company-name');
      if (compNameEl) {
        compNameEl.innerHTML = `
          ${supplier.name}
          <span class="detay-status-badge ${isAktif ? 'aktif' : 'pasif'}">
            <span class="status-dot ${isAktif ? 'active' : ''}"></span> <span>${statusText}</span>
          </span>
        `;
      }

      // Metadata fields
      document.getElementById('d-meta-code').textContent = supplier.code || ('TED-' + supplier.id);
      document.getElementById('d-meta-category').textContent = supplier.category || 'Makine & Ekipman';

      // Approval Status Badge
      const approvalEl = document.getElementById('d-meta-approval');
      if (approvalEl) {
        const approval = supplier.approvalStatus || 'Onaylı';
        let badgeClass = 'badge-success';
        let bgColor = '#ecfdf5';
        let textColor = '#10b981';
        if (approval === 'Beklemede') {
          badgeClass = 'badge-warning';
          bgColor = '#fffbeb';
          textColor = '#d97706';
        } else if (approval === 'Pasif' || approval === 'Reddedildi') {
          badgeClass = 'badge-danger';
          bgColor = '#fef2f2';
          textColor = '#ef4444';
        }
        approvalEl.innerHTML = `<span class="badge ${badgeClass}" style="background-color: ${bgColor}; color: ${textColor}; font-weight: 700; font-size: 11px; padding: 2px 8px; border-radius: 12px;">${approval}</span>`;
      }

      // Metadata approval date and last audit date
      document.getElementById('d-meta-approval-date').textContent = supplier.approvalDate || '15.02.2024';
      document.getElementById('d-meta-last-audit').textContent = supplier.lastAudit || 'Yok';

      // Scores & Circle Progress fill
      const scoreVal = parseFloat(supplier.score) || 0;
      let scoreText = 'Zayıf';
      let scoreColor = '#ef4444';
      let bgColor = '#fef2f2';
      if (scoreVal >= 90) { 
        scoreText = 'Mükemmel'; scoreColor = '#10b981'; bgColor = '#ecfdf5';
      } else if (scoreVal >= 75) { 
        scoreText = 'İyi'; scoreColor = '#3b82f6'; bgColor = '#eff6ff';
      } else if (scoreVal >= 60) { 
        scoreText = 'Orta'; scoreColor = '#f59e0b'; bgColor = '#fffbeb';
      }

      document.getElementById('d-score-val').textContent = scoreVal.toFixed(1);
      const scoreTextEl = document.getElementById('d-score-text');
      if (scoreTextEl) {
        scoreTextEl.textContent = scoreText;
        scoreTextEl.style.color = scoreColor;
      }
      const circleFill = document.getElementById('d-score-circle-fill');
      if (circleFill) {
        circleFill.style.borderColor = scoreColor;
      }

      document.getElementById('d-meta-worked-year').textContent = supplier.year || '-';
      document.getElementById('d-status-text-dot').textContent = statusText;
      document.getElementById('d-status-text-dot').parentElement.style.color = isAktif ? '#10b981' : '#64748b';
      const dotSpan = document.getElementById('d-status-text-dot').previousElementSibling;
      if (dotSpan) {
        if (isAktif) dotSpan.classList.add('active');
        else dotSpan.classList.remove('active');
      }

      // Firma Bilgileri Table
      document.getElementById('d-trade-title').textContent = supplier.tradeTitle || supplier.name;
      document.getElementById('d-info-code').textContent = supplier.code || ('TED-' + supplier.id);
      document.getElementById('d-tax-no').textContent = supplier.taxNo || '-';
      
      const websiteEl = document.getElementById('d-info-website');
      if (websiteEl) {
        const site = supplier.website || '';
        if (site) {
          websiteEl.setAttribute('href', site.startsWith('http') ? site : 'http://' + site);
          websiteEl.innerHTML = `${site} <i data-lucide="external-link" class="detay-icon-12"></i>`;
          websiteEl.style.display = 'inline-flex';
        } else {
          websiteEl.textContent = '-';
          websiteEl.removeAttribute('href');
        }
      }

      document.getElementById('d-tax-office').textContent = supplier.taxOffice || '-';
      document.getElementById('d-info-employees').textContent = supplier.employees || '-';
      document.getElementById('d-mersis-no').textContent = supplier.mersisNo || '-';
      document.getElementById('d-info-sermaye').textContent = supplier.sermaye || '-';
      document.getElementById('d-info-year').textContent = supplier.year || '-';
      document.getElementById('d-info-scale').textContent = supplier.scale || (supplier.employees ? (parseInt(supplier.employees) > 250 ? 'Büyük Ölçekli' : 'Orta Ölçekli') : '-');

      // Hizmet & Ürün Kategorileri
      const catContainer = document.getElementById('d-categories-container');
      if (catContainer) {
        catContainer.innerHTML = '';
        const mainCat = supplier.category || 'Makine & Ekipman';
        const span = document.createElement('span');
        span.className = 'detay-pill';
        span.textContent = mainCat;
        catContainer.appendChild(span);
        
        // Add dynamic products
        if (supplier.products && supplier.products.length > 0) {
          supplier.products.forEach(p => {
            const pSpan = document.createElement('span');
            pSpan.className = 'detay-pill';
            pSpan.style.backgroundColor = '#f1f5f9';
            pSpan.style.color = '#334155';
            pSpan.textContent = p.name || p.tr || 'Ürün';
            catContainer.appendChild(pSpan);
          });
        }
      }

      // Notlar
      document.getElementById('d-info-notes').textContent = supplier.notes || 'Özel bir not bulunmamaktadır.';

      // Çalışma Bilgileri
      document.getElementById('d-first-work-date').textContent = supplier.firstWorkDate || ('12.03.' + (supplier.year || '2010'));
      document.getElementById('d-last-work-date').textContent = supplier.lastWorkDate || '-';
      document.getElementById('d-total-orders').textContent = supplier.totalOrders || '0';
      document.getElementById('d-total-spend').textContent = supplier.totalSpend || '0 TL';

      // İletişim Bilgileri
      document.getElementById('d-contact-phone').textContent = supplier.contactPhone || supplier.phone || '-';
      
      const emailEl = document.getElementById('d-contact-email');
      if (emailEl) {
        const email = supplier.contactEmail || supplier.email || '';
        if (email) {
          emailEl.setAttribute('href', 'mailto:' + email);
          emailEl.textContent = email;
          emailEl.style.display = 'inline';
        } else {
          emailEl.textContent = '-';
          emailEl.removeAttribute('href');
        }
      }
      document.getElementById('d-contact-address').textContent = supplier.contactAddress || supplier.address || '-';

      // Performans Özeti
      document.getElementById('d-perf-score-badge').textContent = scoreVal.toFixed(1);
      document.getElementById('d-perf-score-text').textContent = scoreText;
      document.getElementById('d-perf-score-badge').style.backgroundColor = bgColor;
      document.getElementById('d-perf-score-badge').style.color = scoreColor;
      document.getElementById('d-perf-score-text').style.color = scoreColor;

      document.getElementById('d-perf-deliv-badge').textContent = Math.min(100, scoreVal + 1.5).toFixed(1);
      document.getElementById('d-perf-qual-badge').textContent = Math.max(0, scoreVal - 1.5).toFixed(1);
      document.getElementById('d-perf-serv-badge').textContent = Math.max(0, scoreVal - 2.5).toFixed(1);
      document.getElementById('d-perf-price-badge').textContent = Math.min(100, scoreVal + 2.5).toFixed(1);

      // Son 5 Denetim
      const auditBody = document.getElementById('d-audit-history-body');
      if (auditBody) {
        auditBody.innerHTML = '';
        const auditNo = 'DNM-2024-' + (100 + supplier.id);
        const auditDate = supplier.lastAudit || '05.05.2024';
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="u-8d2fa0ce">${auditNo}</td>
          <td>Süreç Denetimi</td>
          <td>${auditDate}</td>
          <td>
            <div class="u-6b551596">
              <img class="audit-avatar" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&fit=crop" alt="avatar">
              <span class="u-5c863497">Mehmet Kaya</span>
            </div>
          </td>
          <td>
            <span class="badge badge-success detay-approval-badge">Başarılı</span>
          </td>
          <td>
            <div class="detay-audit-score-circle">
              ${scoreVal.toFixed(1)}
            </div>
          </td>
          <td>
            <div class="detay-audit-status-completed">
              <span class="status-dot active"></span> <span>Tamamlandı</span>
            </div>
          </td>
          <td class="detay-audit-chevron-cell">&gt;</td>
        `;
        auditBody.appendChild(tr);
      }

      if (window.lucide) window.lucide.createIcons();

      // Bind close and breadcrumb clicks
      const goBack = (e) => {
        if (e) e.preventDefault();
        document.getElementById('view-tedarikci-detay').classList.remove('active-view');
        document.getElementById('view-tedarikci-detay').style.display = 'none';
        document.getElementById('view-tedarikciler').classList.add('active-view');
      };

      document.getElementById('detay-close-btn').onclick = goBack;
      const headerClose = document.getElementById('detay-header-close-btn');
      if (headerClose) headerClose.onclick = goBack;
      document.getElementById('detay-breadcrumb-back').onclick = goBack;
      document.getElementById('detay-breadcrumb-list').onclick = goBack;

      // Bind details edit button directly to reuse our beautiful edit modal flow
      document.getElementById('detay-edit-btn').onclick = () => {
        goBack();
        window.openSupplierEditModal(supplier.id);
      };
    };

    window.openSupplierEditModal = function(id) {
      const supplier = getData().suppliers.find(s => s.id === id);
      if (!supplier) return;
      
      window.editingSupplierId = id;
      
      // Open Modal
      const modal = document.getElementById('add-supplier-modal');
      if (!modal) return;
      
      // Populate step 1 & step 2 inputs
      document.getElementById('s-name').value = supplier.name || '';
      if (document.getElementById('s-trade-title')) document.getElementById('s-trade-title').value = supplier.tradeTitle || '';
      if (document.getElementById('s-tax-no')) document.getElementById('s-tax-no').value = supplier.taxNo || '';
      if (document.getElementById('s-tax-office')) document.getElementById('s-tax-office').value = supplier.taxOffice || '';
      if (document.getElementById('s-code')) document.getElementById('s-code').value = supplier.code || '';
      if (document.getElementById('s-category')) document.getElementById('s-category').value = supplier.category || 'Makine & Ekipman';
      if (document.getElementById('s-year')) document.getElementById('s-year').value = supplier.year || '';
      if (document.getElementById('s-city')) document.getElementById('s-city').value = supplier.city || '';
      if (document.getElementById('s-employees')) document.getElementById('s-employees').value = supplier.employees || '';
      if (document.getElementById('s-website')) document.getElementById('s-website').value = supplier.website || '';
      if (document.getElementById('s-address')) document.getElementById('s-address').value = supplier.address || '';
      
      // Contact info (Step 2)
      if (document.getElementById('s-contact-name')) document.getElementById('s-contact-name').value = supplier.contactName || '';
      if (document.getElementById('s-contact-title')) document.getElementById('s-contact-title').value = supplier.contactTitle || '';
      if (document.getElementById('s-contact-email')) document.getElementById('s-contact-email').value = supplier.contactEmail || '';
      if (document.getElementById('s-contact-alt-email')) document.getElementById('s-contact-alt-email').value = supplier.contactAltEmail || '';
      if (document.getElementById('s-contact-phone')) document.getElementById('s-contact-phone').value = supplier.contactPhone || '';
      if (document.getElementById('s-contact-mobile')) document.getElementById('s-contact-mobile').value = supplier.contactMobile || '';
      if (document.getElementById('s-contact-address')) document.getElementById('s-contact-address').value = supplier.contactAddress || '';
      if (document.getElementById('s-contact-fax')) document.getElementById('s-contact-fax').value = supplier.contactFax || '';
      if (document.getElementById('s-contact-pref')) document.getElementById('s-contact-pref').value = supplier.contactPref || 'email';
      if (document.getElementById('s-contact-lang')) document.getElementById('s-contact-lang').value = supplier.contactLang || 'tr';
      
      // Evaluation & Status settings
      if (document.getElementById('s-approval')) document.getElementById('s-approval').value = supplier.approvalStatus || 'Beklemede';
      if (document.getElementById('s-score')) document.getElementById('s-score').value = supplier.score || '0';
      if (document.getElementById('s-status')) document.getElementById('s-status').value = supplier.status || 'Aktif';
      
      if (supplier.lastAudit) {
        const parts = supplier.lastAudit.split('.');
        if (parts.length === 3) {
          document.getElementById('s-audit').value = `${parts[2]}-${parts[1]}-${parts[0]}`;
        } else {
          document.getElementById('s-audit').value = '';
        }
      } else {
        document.getElementById('s-audit').value = '';
      }
      if (document.getElementById('s-eval-frequency')) document.getElementById('s-eval-frequency').value = supplier.evalFrequency || 'yearly';
      
      // Map products back (Step 3)
      window.wizardProducts = (supplier.products || []).map((p, idx) => {
        let unitKey = "Adet";
        const typeLower = (p.type || '').toLowerCase();
        if (typeLower === "kilogram" || typeLower === "kg") unitKey = "kg";
        else if (typeLower === "litre" || typeLower === "lt") unitKey = "lt";
        else if (typeLower === "ton" || typeLower === "ton") unitKey = "ton";
        else if (typeLower === "metre" || typeLower === "m") unitKey = "m";
        else if (typeLower === "kutu" || typeLower === "kutu") unitKey = "kutu";
        
        return {
          id: idx + 1,
          tr: p.name,
          en: p.name,
          de: p.name,
          unit: unitKey
        };
      });
      renderDefaultProducts();
      
      // Map documents back (Step 5)
      const tbody = document.getElementById('s-uploaded-table-body');
      if (tbody) {
        tbody.innerHTML = '';
        (supplier.documents || []).forEach(doc => {
          const rowId = 'doc-upload-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
          const ext = doc.name.split('.').pop().toUpperCase();
          
          const tr = document.createElement('tr');
          tr.id = rowId;
          tr.innerHTML = `
            <td class="u-7d598cc9">
              <div class="u-e5c61e34">
                <span class="s-doc-display-name">${doc.name}</span>
                <span class="u-5ec97458">${ext}</span>
              </div>
            </td>
            <td class="u-4e9a4f24">
              <select class="supp-wz-select s-doc-type-select u-2cc22348">
                ${getDocTypeDropdownOptionsHtml()}
              </select>
            </td>
            <td class="u-67e31bdf">
              <div class="doc-actions-wrapper u-473fdb69">
                <button type="button" class="s-upload-edit-btn u-5ba88840"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit-2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path><path d="m15 5 4 4"></path></svg></button>
                <button type="button" class="s-upload-delete-btn u-29226d92"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg></button>
              </div>
            </td>
          `;
          
          const select = tr.querySelector('.s-doc-type-select');
          if (select) {
            const docsList = MOCK_DATA.def_supplier_required_documents || [];
            const match = docsList.find(d => d.name === doc.type || d.id === doc.type);
            if (select && match) {
              select.value = match.id;
            } else if (select) {
              select.value = 'other';
            }
            select.addEventListener('change', () => {
              updateRequiredDocsStatus();
            });
          }
          tbody.appendChild(tr);
        });
        
        updateUploadCount();
        updateRequiredDocsStatus();
      }
      
      currentStep = 1;
      updateWizard();
      modal.classList.add('active');
    };

    // Delete Supplier from Store
    window.deleteSupplier = function(id) {
      const check = window.DbRelations.canDeleteSupplier(id);
      if (!check.allowed) {
        showToast(check.reason, "error");
        return;
      }
      if (confirm('Bu tedarikçiyi silmek istediğinize emin misiniz?')) {
        const data = getData();
        data.suppliers = data.suppliers.filter(s => s.id !== id);
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        renderTedarikcilerData();
      }
    }

    window.openSupplierAddModal = function() {
      window.editingSupplierId = null;
      const modal = document.getElementById('add-supplier-modal');
      const addForm = document.getElementById('add-supplier-form');
      if (!modal || !addForm) return;

      // Reset form inputs
      addForm.reset();
      // Set today's date as default for son denetim
      const auditEl = document.getElementById('s-audit');
      if (auditEl) auditEl.value = new Date().toISOString().split('T')[0];
      // Reset local products list so it starts completely empty for the new supplier
      window.wizardProducts = [];
      if (typeof renderDefaultProducts === 'function') renderDefaultProducts();
      // Render required docs list from database
      if (typeof window.renderRequiredDocuments === 'function') window.renderRequiredDocuments();
      modal.classList.add('active');
    };

    // Setup Tedarikçiler Page Events
    window.initTedarikcilerEvents = function() {
      // Limit selection change
      document.getElementById('pagination-limit-select').addEventListener('change', (e) => {
        supplierLimitPerPage = parseInt(e.target.value);
        supplierCurrentPage = 1;
        renderTedarikcilerData();
      });

      // Modal Open/Close Event Listeners
      const modal = document.getElementById('add-supplier-modal');
      const openModalBtn = document.getElementById('add-supplier-btn');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const cancelModalBtn = document.getElementById('cancel-modal-btn');
      const addForm = document.getElementById('add-supplier-form');

      if (openModalBtn) {
        openModalBtn.addEventListener('click', () => {
          window.openSupplierAddModal();
        });
      }

      function closeModal() {
        if (modal) modal.classList.remove('active');
      }

      if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

      // Form Submit
      if (addForm) {
        addForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('s-name').value.trim();
        const tradeTitle = document.getElementById('s-trade-title') ? document.getElementById('s-trade-title').value.trim() : '';
        const taxNo = document.getElementById('s-tax-no') ? document.getElementById('s-tax-no').value.trim() : '';
        const taxOffice = document.getElementById('s-tax-office') ? document.getElementById('s-tax-office').value.trim() : '';
        const code = document.getElementById('s-code') ? document.getElementById('s-code').value.trim() : 'TED-129';
        const category = document.getElementById('s-category').value;
        const year = document.getElementById('s-year') ? document.getElementById('s-year').value : '';
        const city = document.getElementById('s-city').value;
        const employees = document.getElementById('s-employees') ? document.getElementById('s-employees').value : '';
        const website = document.getElementById('s-website') ? document.getElementById('s-website').value.trim() : '';
        const address = document.getElementById('s-address') ? document.getElementById('s-address').value.trim() : '';

        // Contact info
        const contactName = document.getElementById('s-contact-name') ? document.getElementById('s-contact-name').value.trim() : '';
        const contactTitle = document.getElementById('s-contact-title') ? document.getElementById('s-contact-title').value.trim() : '';
        const contactEmail = document.getElementById('s-contact-email') ? document.getElementById('s-contact-email').value.trim() : '';
        const contactAltEmail = document.getElementById('s-contact-alt-email') ? document.getElementById('s-contact-alt-email').value.trim() : '';
        const contactPhone = document.getElementById('s-contact-phone') ? document.getElementById('s-contact-phone').value.trim() : '';
        const contactMobile = document.getElementById('s-contact-mobile') ? document.getElementById('s-contact-mobile').value.trim() : '';
        const contactAddress = document.getElementById('s-contact-address') ? document.getElementById('s-contact-address').value.trim() : '';
        const contactFax = document.getElementById('s-contact-fax') ? document.getElementById('s-contact-fax').value.trim() : '';
        const contactPref = document.getElementById('s-contact-pref') ? document.getElementById('s-contact-pref').value : 'email';
        const contactLang = document.getElementById('s-contact-lang') ? document.getElementById('s-contact-lang').value : 'tr';

        const approval = document.getElementById('s-approval').value;
        const score = parseFloat(document.getElementById('s-score').value) || 0;
        const status = document.getElementById('s-status').value;
        const auditVal = document.getElementById('s-audit').value;

        // Evaluation settings
        const evalFrequency = document.getElementById('s-eval-frequency') ? document.getElementById('s-eval-frequency').value : 'yearly';

        let lastAudit = '';
        if (auditVal) {
          const dateObj = new Date(auditVal);
          const day = dateObj.getDate().toString().padStart(2, '0');
          const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
          const year = dateObj.getFullYear();
          lastAudit = `${day}.${month}.${year}`;
        }

        // Gather products from local memory store
        const products = wizardProducts.map(p => ({
          name: p.tr,
          type: getLocalizedUnitName(p.unit),
          capacity: ""
        }));

        // Gather uploaded documents
        const documents = [];
        const documentRows = document.querySelectorAll('#s-uploaded-table-body tr');
        documentRows.forEach(row => {
          const cells = row.querySelectorAll('td');
          if (cells.length >= 2) {
            const nameSpan = row.querySelector('.s-doc-display-name');
            const docName = nameSpan ? nameSpan.textContent.trim() : '';
            
            const selectEl = row.querySelector('.s-doc-type-select');
            let docTypeText = 'Diğer';
            if (selectEl) {
              const selectedOpt = selectEl.options[selectEl.selectedIndex];
              docTypeText = selectedOpt ? selectedOpt.textContent.trim() : 'Diğer';
            }
            
            documents.push({
              name: docName,
              type: docTypeText,
              date: new Date().toLocaleDateString('tr-TR'),
              size: '1.2 MB',
              url: ''
            });
          }
        });

        const data = getData();

        if (editingSupplierId !== null) {
          // Edit Mode
          const supplierIdx = data.suppliers.findIndex(s => s.id === editingSupplierId);
          if (supplierIdx !== -1) {
            const existingSupp = data.suppliers[supplierIdx];
            
            const updatedSupplier = {
              ...existingSupp,
              name: name,
              tradeTitle: tradeTitle,
              taxNo: taxNo,
              taxOffice: taxOffice,
              code: code,
              category: category,
              year: year,
              city: city,
              employees: employees,
              website: website,
              address: address,
              
              contactName: contactName,
              contactTitle: contactTitle,
              contactEmail: contactEmail,
              contactAltEmail: contactAltEmail,
              contactPhone: contactPhone,
              contactMobile: contactMobile,
              contactAddress: contactAddress,
              contactFax: contactFax,
              contactPref: contactPref,
              contactLang: contactLang,

              approvalStatus: approval,
              score: score,
              lastAudit: lastAudit,
              status: status,
              evalFrequency: evalFrequency,
              products: products,
              documents: documents
            };
            
            const oldName = existingSupp.name;
            
            // Remove from old position and prepend to top of list
            data.suppliers.splice(supplierIdx, 1);
            data.suppliers.unshift(updatedSupplier);

            if (oldName !== name) {
              (data.audits || []).forEach(a => {
                if (a.supplier === oldName || a.supplierId === existingSupp.id) {
                  a.supplier = name;
                }
              });

              (data.uygunsuzluklar || []).forEach(nc => {
                if (nc.supplier === oldName || nc.supplierId === existingSupp.id) {
                  nc.supplier = name;
                }
              });

              (data.riskDegerlendirmeleri || []).forEach(r => {
                if (r.supplierName === oldName || r.supplierId === existingSupp.id) {
                  r.supplierName = name;
                }
              });

              (data.duzelticiFaaliyetler || []).forEach(dfa => {
                if (dfa.supplierName === oldName) {
                  dfa.supplierName = name;
                }
              });
            }
          }
          
          editingSupplierId = null; // reset
        } else {
          // Add Mode
          const nextId = data.suppliers.length > 0 ? Math.max(...data.suppliers.map(s => s.id)) + 1 : 1;
          
          const newSupplier = {
            id: nextId,
            rank: nextId,
            name: name,
            tradeTitle: tradeTitle,
            taxNo: taxNo,
            taxOffice: taxOffice,
            code: code,
            category: category,
            year: year,
            city: city,
            employees: employees,
            website: website,
            address: address,
            
            contactName: contactName,
            contactTitle: contactTitle,
            contactEmail: contactEmail,
            contactAltEmail: contactAltEmail,
            contactPhone: contactPhone,
            contactMobile: contactMobile,
            contactAddress: contactAddress,
            contactFax: contactFax,
            contactPref: contactPref,
            contactLang: contactLang,

            approvalStatus: approval,
            score: score,
            trend: [score - 5, score - 2, score],
            lastAudit: lastAudit,
            status: status,

            evalFrequency: evalFrequency,
            products: products,
            documents: documents
          };
          
          data.suppliers.unshift(newSupplier);
        }

        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));

        closeModal();
        renderTedarikcilerData();
      });
      }

      // Excel export simulation
      const exportExcelBtn = document.getElementById('export-excel-btn');
      if (exportExcelBtn) {
        exportExcelBtn.addEventListener('click', () => {
          alert('Tedarikçi listesi Excel (.xlsx) formatında başarıyla dışa aktarıldı (Simüle Edildi).');
        });
      }
    }
