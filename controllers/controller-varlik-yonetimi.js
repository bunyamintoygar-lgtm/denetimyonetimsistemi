// ==========================================================================
// VARLIK YONETIMI CONTROLLER
// ==========================================================================



    // ==========================================
    // Varlık Yönetimi – Dynamic DOM Population, CRUD & Toggles
    // ==========================================
    const critClassMap = {
      'Çok Yüksek': 'very-high',
      'Yüksek': 'high',
      'Orta': 'medium',
      'Düşük': 'low',
      'Çok Düşük': 'very-low'
    };

    function renderVarlikPagination(containerId, currentPage, totalPages, onPageChange) {
      const container = document.getElementById(containerId);
      if (!container) return;
      
      container.innerHTML = '';
      
      const prevBtn = document.createElement('button');
      prevBtn.className = 'org-pagination-nav-btn';
      if (currentPage === 1) prevBtn.disabled = true;
      prevBtn.innerHTML = '<i data-lucide="chevron-left"></i>';
      prevBtn.addEventListener('click', () => onPageChange(currentPage - 1));
      container.appendChild(prevBtn);
      
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + 4);
      for (let i = startPage; i <= Math.max(totalPages, 1); i++) {
        const pageBtn = document.createElement('button');
        if (i === currentPage) {
          pageBtn.className = 'org-pagination-page-indicator';
        } else {
          pageBtn.className = 'org-pagination-nav-btn';
        }
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => onPageChange(i));
        container.appendChild(pageBtn);
      }
      
      const nextBtn = document.createElement('button');
      nextBtn.className = 'org-pagination-nav-btn';
      if (currentPage === totalPages || totalPages <= 1) nextBtn.disabled = true;
      nextBtn.innerHTML = '<i data-lucide="chevron-right"></i>';
      nextBtn.addEventListener('click', () => onPageChange(currentPage + 1));
      container.appendChild(nextBtn);
      
      if (window.lucide) {
        window.lucide.createIcons({ node: container });
      }
    }

    window.initVarlikEvents = function() {
      if (varlikEventsInitialized) return;
      varlikEventsInitialized = true;

      // Tab switching
      const tabs = document.querySelectorAll('.varlik-tab');
      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          const tabName = tab.getAttribute('data-varlik-tab') || tab.getAttribute('data-tab') || tab.textContent.trim().toLowerCase();
          let targetTab = 'envanteri';
          if (tabName.includes('envanter')) targetTab = 'envanteri';
          else if (tabName.includes('grup')) targetTab = 'gruplari';
          else if (tabName.includes('kategori')) targetTab = 'kategorileri';
          else if (tabName.includes('etiket')) targetTab = 'etiketleri';
          else if (tabName.includes('seviye')) targetTab = 'seviyeleri';
          else if (tabName.includes('lokasyon')) targetTab = 'lokasyonlar';
          else if (tabName.includes('sahip')) targetTab = 'sahipler';

          varlikActiveTab = targetTab;
          
          document.querySelectorAll('.varlik-sub-view').forEach(view => {
            view.classList.add('sh-hidden');
          });
          
          const activeView = document.getElementById('varlik-tab-content-' + targetTab);
          if (activeView) activeView.classList.remove('sh-hidden');
          
          renderVarlikYonetimiData();
        });
      });

      // Filter inputs
      const filterSearch = document.getElementById('varlik-filter-search');
      if (filterSearch) {
        filterSearch.addEventListener('input', () => {
          varlikInvCurrentPage = 1;
          renderVarlikYonetimiData();
        });
      }

      const filterSearchKat = document.getElementById('varlik-kategori-search-input');
      if (filterSearchKat) {
        filterSearchKat.addEventListener('input', () => {
          varlikKategoriCurrentPage = 1;
          renderVarlikYonetimiData();
        });
      }

      const filterSearchEtiket = document.getElementById('varlik-etiket-search-input');
      if (filterSearchEtiket) {
        filterSearchEtiket.addEventListener('input', () => {
          varlikEtiketCurrentPage = 1;
          renderVarlikYonetimiData();
        });
      }

      const filterSearchSeviye = document.getElementById('varlik-seviye-search-input');
      if (filterSearchSeviye) {
        filterSearchSeviye.addEventListener('input', () => {
          varlikSeviyeCurrentPage = 1;
          renderVarlikYonetimiData();
        });
      }

      const filterSelects = ['varlik-filter-grup', 'varlik-filter-kategori', 'varlik-filter-sahip', 'varlik-filter-kritiklik', 'varlik-filter-lokasyon', 'varlik-filter-durum'];
      filterSelects.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            varlikInvCurrentPage = 1;
            renderVarlikYonetimiData();
          });
        }
      });

      const filterReset = document.getElementById('varlik-filter-reset');
      if (filterReset) {
        filterReset.addEventListener('click', () => {
          if (filterSearch) filterSearch.value = '';
          filterSelects.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
          });
          varlikInvCurrentPage = 1;
          renderVarlikYonetimiData();
        });
      }

      // Add asset / group / category / etiket / seviye button listeners
      const addVarlikBtn = document.getElementById('varlik-btn-add-varlik');
      if (addVarlikBtn) {
        addVarlikBtn.addEventListener('click', () => {
          if (window.envanterGrid) window.envanterGrid.insertRow();
        });
      }
      
      const addGrupBtn = document.getElementById('varlik-btn-add-grup');
      if (addGrupBtn) {
        addGrupBtn.addEventListener('click', () => {
          if (window.grupGrid) window.grupGrid.insertRow();
        });
      }

      const addKategoriBtn = document.getElementById('varlik-btn-add-kategori');
      if (addKategoriBtn) {
        addKategoriBtn.addEventListener('click', () => {
          if (window.kategoriGrid) window.kategoriGrid.insertRow();
        });
      }

      const addEtiketBtn = document.getElementById('varlik-btn-add-etiket');
      if (addEtiketBtn) {
        addEtiketBtn.addEventListener('click', () => {
          if (window.etiketGrid) window.etiketGrid.insertRow();
        });
      }

      const addSeviyeBtn = document.getElementById('varlik-btn-add-seviye');
      if (addSeviyeBtn) {
        addSeviyeBtn.addEventListener('click', () => {
          if (window.seviyeGrid) window.seviyeGrid.insertRow();
        });
      }

      const addLokasyonBtn = document.getElementById('varlik-btn-add-lokasyon');
      if (addLokasyonBtn) {
        addLokasyonBtn.addEventListener('click', () => {
          if (window.lokasyonGrid) window.lokasyonGrid.insertRow();
        });
      }

      const addSahipBtn = document.getElementById('varlik-btn-add-sahip');
      if (addSahipBtn) {
        addSahipBtn.addEventListener('click', () => {
          if (window.sahipGrid) window.sahipGrid.insertRow();
        });
      }

      // Drawer close
      const drawerClose = document.getElementById('varlik-drawer-close');
      if (drawerClose) {
        drawerClose.addEventListener('click', () => {
          closeVarlikDrawer();
        });
      }

      // Drawer tab buttons
      const drawerTabBtns = document.querySelectorAll('.varlik-drawer-tab-btn');
      drawerTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          drawerTabBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const tabName = btn.getAttribute('data-drawer-tab') || 'genel';
          varlikDrawerActiveTab = tabName;
          
          document.querySelectorAll('.varlik-drawer-tab-content').forEach(content => {
            content.classList.add('sh-hidden');
          });
          const activeContent = document.getElementById('varlik-drawer-content-' + tabName);
          if (activeContent) activeContent.classList.remove('sh-hidden');
        });
      });

      const btnDelete = document.getElementById('varlik-drawer-btn-delete');
      if (btnDelete) {
        btnDelete.addEventListener('click', () => {
          if (selectedVarlikId) deleteVarlik(selectedVarlikId);
        });
      }
    };

    window.renderVarlikYonetimiData = function() {
      const data = getData();
      if (!data.varlikYonetimi) {
        data.varlikYonetimi = { envanter: [], gruplar: [], kategoriler: [], etiketler: [], seviyeler: [], lokasyonlar: [], sahipler: [] };
      }

      const envanter = data.varlikYonetimi.envanter || [];
      const gruplar = data.varlikYonetimi.gruplar || [];
      const kategoriler = data.varlikYonetimi.kategoriler || [];
      const etiketler = data.varlikYonetimi.etiketler || [];
      const seviyeler = data.varlikYonetimi.seviyeler || [];
      const lokasyonlar = data.varlikYonetimi.lokasyonlar || [];
      const sahipler = data.varlikYonetimi.sahipler || [];

      // Update KPI cards for groups
      const totalGroups = gruplar.length;
      const totalGroupAssets = envanter.length;
      const activeGroups = gruplar.filter(g => g.durum === 'Aktif').length;
      const pasifGroups = gruplar.filter(g => g.durum !== 'Aktif').length;

      const grupTotalEl = document.getElementById('varlik-grup-kpi-toplam');
      if (grupTotalEl) grupTotalEl.textContent = totalGroups;
      const grupAssetEl = document.getElementById('varlik-grup-kpi-varlik');
      if (grupAssetEl) grupAssetEl.textContent = totalGroupAssets;
      const grupActiveEl = document.getElementById('varlik-grup-kpi-aktif');
      if (grupActiveEl) grupActiveEl.textContent = activeGroups;
      const grupPasifEl = document.getElementById('varlik-grup-kpi-pasif');
      if (grupPasifEl) grupPasifEl.textContent = pasifGroups;

      // Update KPI cards for categories
      const totalCats = kategoriler.length;
      const activeCats = kategoriler.filter(c => c.durum === 'Aktif').length;
      const pasifCats = kategoriler.filter(c => c.durum !== 'Aktif').length;
      const totalCatAssets = envanter.length;

      const catTotalEl = document.getElementById('varlik-kategori-kpi-toplam');
      if (catTotalEl) catTotalEl.textContent = totalCats;
      const catActiveEl = document.getElementById('varlik-kategori-kpi-aktif');
      if (catActiveEl) catActiveEl.textContent = activeCats;
      const catPasifEl = document.getElementById('varlik-kategori-kpi-pasif');
      if (catPasifEl) catPasifEl.textContent = pasifCats;
      const catAssetEl = document.getElementById('varlik-kategori-kpi-varlik');
      if (catAssetEl) catAssetEl.textContent = totalCatAssets;

      // Update KPI cards for labels
      const totalLabels = etiketler.length;
      const activeLabels = etiketler.filter(t => t.durum === 'Aktif').length;
      const pasifLabels = etiketler.filter(t => t.durum !== 'Aktif').length;
      const totalLabelUsage = etiketler.reduce((acc, curr) => acc + (curr.kullanim || 0), 0);

      const etiketTotalEl = document.getElementById('varlik-etiket-kpi-toplam');
      if (etiketTotalEl) etiketTotalEl.textContent = totalLabels;
      const etiketActiveEl = document.getElementById('varlik-etiket-kpi-aktif');
      if (etiketActiveEl) etiketActiveEl.textContent = activeLabels;
      const etiketPasifEl = document.getElementById('varlik-etiket-kpi-pasif');
      if (etiketPasifEl) etiketPasifEl.textContent = pasifLabels;
      const etiketKullanimEl = document.getElementById('varlik-etiket-kpi-kullanim');
      if (etiketKullanimEl) etiketKullanimEl.textContent = totalLabelUsage;

      // Update KPI cards for levels
      const totalLevels = seviyeler.length;
      const activeLevels = seviyeler.filter(l => l.durum === 'Aktif').length;
      const pasifLevels = seviyeler.filter(l => l.durum !== 'Aktif').length;
      const defaultLevels = seviyeler.filter(l => l.varsayilan === 'Evet').length;

      const seviyeTotalEl = document.getElementById('varlik-seviye-kpi-toplam');
      if (seviyeTotalEl) seviyeTotalEl.textContent = totalLevels;
      const seviyeActiveEl = document.getElementById('varlik-seviye-kpi-aktif');
      if (seviyeActiveEl) seviyeActiveEl.textContent = activeLevels;
      const seviyePasifEl = document.getElementById('varlik-seviye-kpi-pasif');
      if (seviyePasifEl) seviyePasifEl.textContent = pasifLevels;
      const seviyeDefaultEl = document.getElementById('varlik-seviye-kpi-varsayilan');
      if (seviyeDefaultEl) seviyeDefaultEl.textContent = defaultLevels;

      // Populate filter dropdowns dynamically
      const filterGrup = document.getElementById('varlik-filter-grup');
      if (filterGrup && filterGrup.options.length <= 1) {
        const uniqGroups = [...new Set(envanter.map(e => e.grup).filter(Boolean))];
        uniqGroups.forEach(g => {
          const opt = document.createElement('option');
          opt.value = g;
          opt.textContent = g;
          filterGrup.appendChild(opt);
        });
      }
      const filterKat = document.getElementById('varlik-filter-kategori');
      if (filterKat && filterKat.options.length <= 1) {
        const uniqCats = [...new Set(envanter.map(e => e.kategori).filter(Boolean))];
        uniqCats.forEach(c => {
          const opt = document.createElement('option');
          opt.value = c;
          opt.textContent = c;
          filterKat.appendChild(opt);
        });
      }
      const filterSahip = document.getElementById('varlik-filter-sahip');
      if (filterSahip && filterSahip.options.length <= 1) {
        const uniqSahipler = [...new Set(envanter.map(e => e.sahip).filter(Boolean))];
        uniqSahipler.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s;
          opt.textContent = s;
          filterSahip.appendChild(opt);
        });
      }
      const filterLokasyon = document.getElementById('varlik-filter-lokasyon');
      if (filterLokasyon && filterLokasyon.options.length <= 1) {
        const uniqLokasyonlar = [...new Set(envanter.map(e => e.lokasyon).filter(Boolean))];
        uniqLokasyonlar.forEach(l => {
          const opt = document.createElement('option');
          opt.value = l;
          opt.textContent = l;
          filterLokasyon.appendChild(opt);
        });
      }

      // Render based on active tab
      if (varlikActiveTab === 'envanteri') {
        let filteredEnv = [...envanter];

        const searchVal = document.getElementById('varlik-filter-search') ? document.getElementById('varlik-filter-search').value.toLowerCase().trim() : '';
        if (searchVal) {
          filteredEnv = filteredEnv.filter(e => 
            e.name.toLowerCase().includes(searchVal) || 
            e.code.toLowerCase().includes(searchVal) ||
            (e.aciklama && e.aciklama.toLowerCase().includes(searchVal))
          );
        }

        const gSel = document.getElementById('varlik-filter-grup') ? document.getElementById('varlik-filter-grup').value : '';
        if (gSel && gSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.grup === gSel);
        }

        const cSel = document.getElementById('varlik-filter-kategori') ? document.getElementById('varlik-filter-kategori').value : '';
        if (cSel && cSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.kategori === cSel);
        }

        const sSel = document.getElementById('varlik-filter-sahip') ? document.getElementById('varlik-filter-sahip').value : '';
        if (sSel && sSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.sahip === sSel);
        }

        const kSel = document.getElementById('varlik-filter-kritiklik') ? document.getElementById('varlik-filter-kritiklik').value : '';
        if (kSel && kSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.kritiklik === kSel);
        }

        const lSel = document.getElementById('varlik-filter-lokasyon') ? document.getElementById('varlik-filter-lokasyon').value : '';
        if (lSel && lSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.lokasyon === lSel);
        }

        const dSel = document.getElementById('varlik-filter-durum') ? document.getElementById('varlik-filter-durum').value : '';
        if (dSel && dSel !== 'Tümü') {
          filteredEnv = filteredEnv.filter(e => e.durum === dSel);
        }

        if (!window.envanterGrid) {
          window.envanterGrid = new PremiumGrid({
            containerId: 'varlik-table-tbody-envanteri',
            paginationId: 'varlik-pagination-envanteri',
            statsId: 'varlik-envanter-pagination-stats',
            gridType: 'envanter',
            pageSize: varlikInvPageSize,
            selectedId: selectedVarlikId,
            columns: [
              {
                key: 'code',
                label: 'Kod',
                type: 'text',
                editable: true,
                required: true,
                className: 'sh-question-code',
                defaultValue: () => {
                  const db = getData();
                  const nextId = db.varlikYonetimi.envanter.length > 0 ? Math.max(...db.varlikYonetimi.envanter.map(e => e.id)) + 1 : 1;
                  return 'VAR-' + String(nextId).padStart(4, '0');
                }
              },
              {
                key: 'name',
                label: 'Varlık Adı',
                type: 'text',
                editable: true,
                required: true,
                render: (val, row) => `
                  <div class="varlik-name-title">${window.varlikSanitize(val)}</div>
                  <div class="varlik-name-desc">${window.varlikSanitize(row.aciklama || '')}</div>
                `
              },
              {
                key: 'grup',
                label: 'Grup',
                type: 'select',
                editable: true,
                options: () => gruplar.map(g => g.name),
                render: (val) => `<span class="sh-cat-badge">${window.varlikSanitize(val)}</span>`
              },
              {
                key: 'kategori',
                label: 'Kategori',
                type: 'select',
                editable: true,
                options: () => kategoriler.map(c => c.name),
                render: (val) => `<span class="sh-cat-badge">${window.varlikSanitize(val)}</span>`
              },
              {
                key: 'sahip',
                label: 'Sahip',
                type: 'text',
                editable: true
              },
              {
                key: 'kritiklik',
                label: 'Kritiklik',
                type: 'select',
                editable: true,
                options: ['Çok Yüksek', 'Yüksek', 'Orta', 'Düşük', 'Çok Düşük'],
                render: (val) => {
                  const critClass = critClassMap[val] || 'medium';
                  return `<span class="sh-risk-badge sh-risk--${critClass}">${window.varlikSanitize(val)}</span>`;
                }
              },
              {
                key: 'lokasyon',
                label: 'Lokasyon',
                type: 'text',
                editable: true
              },
              {
                key: 'durum',
                label: 'Durum',
                type: 'badge',
                editable: true,
                options: ['Aktif', 'Pasif'],
                badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv'
              }
            ],
            onSave: (rowData, isNew) => {
              const db = getData();
              const valid = window.validateVarlikEntity(rowData.code, rowData.name, db.varlikYonetimi.envanter, isNew ? null : rowData.id);
              if (!valid) {
                window.envanterGrid.render();
                return;
              }

              if (isNew) {
                const newId = db.varlikYonetimi.envanter.length > 0 ? Math.max(...db.varlikYonetimi.envanter.map(e => e.id)) + 1 : 1;
                const newAsset = {
                  id: newId,
                  code: valid.code,
                  name: valid.name,
                  grup: rowData.grup || (gruplar[0] ? gruplar[0].name : 'Donanım'),
                  kategori: rowData.kategori || (kategoriler[0] ? kategoriler[0].name : 'Sunucu'),
                  sahip: window.varlikSanitize(rowData.sahip) || '-',
                  sorumlu: window.varlikSanitize(rowData.sahip) || '-',
                  kritiklik: rowData.kritiklik || 'Orta',
                  lokasyon: window.varlikSanitize(rowData.lokasyon) || '-',
                  durum: rowData.durum || 'Aktif',
                  created: new Date().toLocaleString('tr-TR'),
                  updated: new Date().toLocaleString('tr-TR'),
                  aciklama: '',
                  etiketler: []
                };
                db.varlikYonetimi.envanter.unshift(newAsset);
                saveData(db);
                showToast('Varlık başarıyla eklendi.', 'success');
                selectedVarlikId = newId;
                window.envanterGrid.setSelectedId(newId);
                renderVarlikYonetimiData();
                openVarlikDrawer(newId);
              } else {
                const idx = db.varlikYonetimi.envanter.findIndex(e => e.id === rowData.id);
                if (idx !== -1) {
                  const originalAsset = db.varlikYonetimi.envanter[idx];
                  db.varlikYonetimi.envanter[idx] = {
                    ...originalAsset,
                    code: valid.code,
                    name: valid.name,
                    grup: rowData.grup,
                    kategori: rowData.kategori,
                    sahip: window.varlikSanitize(rowData.sahip) || '-',
                    sorumlu: window.varlikSanitize(rowData.sahip) || '-',
                    kritiklik: rowData.kritiklik,
                    lokasyon: window.varlikSanitize(rowData.lokasyon) || '-',
                    durum: rowData.durum,
                    updated: new Date().toLocaleString('tr-TR')
                  };
                  saveData(db);
                  showToast('Varlık başarıyla güncellendi.', 'success');
                  selectedVarlikId = rowData.id;
                  window.envanterGrid.setSelectedId(rowData.id);
                  renderVarlikYonetimiData();
                  openVarlikDrawer(rowData.id);
                }
              }
            },
            onDelete: (id) => {
              const db = getData();
              db.varlikYonetimi.envanter = db.varlikYonetimi.envanter.filter(e => e.id !== id);
              saveData(db);
              closeVarlikDrawer();
              showToast('Varlık başarıyla silindi.', 'success');
              renderVarlikYonetimiData();
            },
            onRowClick: (id, row) => {
              openVarlikDrawer(id);
            }
          });
        }

        if (varlikInvCurrentPage === 1 && window.envanterGrid) {
          window.envanterGrid.currentPage = 1;
        }

        window.envanterGrid.setSelectedId(selectedVarlikId);
        window.envanterGrid.setData(filteredEnv);

        // Auto-select first row on first render (no selection yet)
        if (!selectedVarlikId && filteredEnv.length > 0) {
          const firstAsset = filteredEnv[0];
          selectedVarlikId = firstAsset.id;
          window.envanterGrid.setSelectedId(firstAsset.id);
          openVarlikDrawer(firstAsset.id);
        }

        if (window.lucide) {
          window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-envanteri') });
        }
      } else if (varlikActiveTab === 'gruplari') {
        let filteredGrup = [...gruplar];
        const searchInputGrup = document.getElementById('varlik-grup-search-input');
        const searchValGrup = searchInputGrup ? searchInputGrup.value.toLowerCase().trim() : '';
        if (searchValGrup) {
          filteredGrup = filteredGrup.filter(g =>
            g.name.toLowerCase().includes(searchValGrup) ||
            g.code.toLowerCase().includes(searchValGrup) ||
            (g.aciklama && g.aciklama.toLowerCase().includes(searchValGrup))
          );
        }

        // Always recreate to avoid stale container reference
        window.grupGrid = new PremiumGrid({
          containerId: 'varlik-table-tbody-gruplari',
          paginationId: 'varlik-pagination-gruplari',
          statsId: 'varlik-grup-pagination-stats',
          gridType: 'gruplar',
          pageSize: varlikGrupPageSize,
          data: filteredGrup,
          columns: [
            {
              key: 'code',
              label: 'Grup Kodu',
              type: 'text',
              editable: true,
              required: true,
              className: 'sh-question-code',
              defaultValue: () => 'GRP-' + String(Math.floor(100 + Math.random() * 900))
            },
            {
              key: 'name',
              label: 'Grup Adı',
              type: 'text',
              editable: true,
              required: true,
              style: 'font-weight: 600;',
              className: 'varlik-grup-name-cell'
            },
            {
              key: 'aciklama',
              label: 'Açıklama',
              type: 'text',
              editable: true,
              placeholder: 'Açıklama giriniz...'
            },
            {
              key: 'varlikSayisi',
              label: 'Varlık Sayısı',
              type: 'readonly',
              className: 'varlik-grup-count-badge',
              render: (val, row) => {
                const db = getData();
                const env = db.varlikYonetimi.envanter || [];
                return env.filter(e => row && e.grup === row.name).length;
              }
            },
            {
              key: 'sahip',
              label: 'Sahip',
              type: 'select',
              editable: true,
              options: () => {
                const db = getData();
                return (db.varlikYonetimi.sahipler || []).map(s => s.name);
              },
              defaultValue: 'Mehmet Kaya'
            },
            {
              key: 'durum',
              label: 'Durum',
              type: 'badge',
              editable: true,
              badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
              options: ['Aktif', 'Pasif']
            }
          ],
          onSave: (rowData, isNew) => {
            const data = getData();
            if (isNew) {
              const nextId = data.varlikYonetimi.gruplar.length > 0 ? Math.max(...data.varlikYonetimi.gruplar.map(g => g.id)) + 1 : 1;
              rowData.id = nextId;
              rowData.varlikSayisi = 0;
              data.varlikYonetimi.gruplar.push(rowData);
              showToast('Grup başarıyla eklendi.', 'success');
            } else {
              const idx = data.varlikYonetimi.gruplar.findIndex(g => g.id === rowData.id);
              if (idx !== -1) {
                data.varlikYonetimi.gruplar[idx] = rowData;
                showToast('Grup başarıyla güncellendi.', 'success');
              }
            }
            saveData(data);
            renderVarlikYonetimiData();
          },
          onDelete: (id) => {
            const check = window.DbRelations.canDeleteAssetGroup(id);
            if (!check.allowed) {
              showToast(check.reason, "error");
              return;
            }
            const data = getData();
            data.varlikYonetimi.gruplar = data.varlikYonetimi.gruplar.filter(g => g.id !== id);
            saveData(data);
            showToast('Grup başarıyla silindi.', 'success');
            renderVarlikYonetimiData();
          }
        });

        if (window.lucide) {
          window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-gruplari') });
        }
      } else if (varlikActiveTab === 'kategorileri') {
        let filteredKat = [...kategoriler];
        const searchInputKat = document.getElementById('varlik-kategori-search-input');
        const searchValKat = searchInputKat ? searchInputKat.value.toLowerCase().trim() : '';
        if (searchValKat) {
          filteredKat = filteredKat.filter(c => 
            c.name.toLowerCase().includes(searchValKat) || 
            c.code.toLowerCase().includes(searchValKat) ||
            (c.aciklama && c.aciklama.toLowerCase().includes(searchValKat))
          );
        }

        window.kategoriGrid = new PremiumGrid({
          containerId: 'varlik-table-tbody-kategorileri',
          paginationId: 'varlik-pagination-kategorileri',
          statsId: 'varlik-kategori-pagination-stats',
          gridType: 'kategoriler',
          pageSize: varlikKategoriPageSize,
          data: filteredKat,
          columns: [
            {
              key: 'name',
              label: 'Kategori Adı',
              type: 'text',
              editable: true,
              required: true,
              style: 'font-weight: 600;',
              render: (val, row) => {
                return `<strong class="varlik-kat-name-text">${val}</strong>`;
              }
            },
            {
              key: 'code',
              label: 'Kategori Kodu',
              type: 'text',
              editable: true,
              required: true,
              className: 'sh-question-code',
              defaultValue: () => 'CAT-' + String(Math.floor(100 + Math.random() * 900))
            },
            {
              key: 'aciklama',
              label: 'Açıklama',
              type: 'text',
              editable: true,
              placeholder: 'Açıklama giriniz...'
            },
            {
              key: 'varlikSayisi',
              label: 'Varlık Sayısı',
              type: 'readonly',
              render: (val, row) => {
                const db = getData();
                const env = db.varlikYonetimi.envanter || [];
                return env.filter(e => row && e.kategori === row.name).length;
              }
            },
            {
              key: 'ustKategori',
              label: 'Üst Kategori',
              type: 'text',
              editable: true,
              defaultValue: 'Donanım',
              placeholder: 'Üst kategori'
            },
            {
              key: 'durum',
              label: 'Durum',
              type: 'badge',
              editable: true,
              badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
              options: ['Aktif', 'Pasif']
            }
          ],
          onSave: (rowData, isNew) => {
            const data = getData();
            if (isNew) {
              const nextId = data.varlikYonetimi.kategoriler.length > 0 ? Math.max(...data.varlikYonetimi.kategoriler.map(c => c.id)) + 1 : 1;
              rowData.id = nextId;
              rowData.varlikSayisi = 0;
              data.varlikYonetimi.kategoriler.push(rowData);
              showToast('Kategori başarıyla eklendi.', 'success');
            } else {
              const idx = data.varlikYonetimi.kategoriler.findIndex(c => c.id === rowData.id);
              if (idx !== -1) {
                data.varlikYonetimi.kategoriler[idx] = rowData;
                showToast('Kategori başarıyla güncellendi.', 'success');
              }
            }
            saveData(data);
            renderVarlikYonetimiData();
          },
          onDelete: (id) => {
            const data = getData();
            data.varlikYonetimi.kategoriler = data.varlikYonetimi.kategoriler.filter(c => c.id !== id);
            saveData(data);
            showToast('Kategori başarıyla silindi.', 'success');
            renderVarlikYonetimiData();
          }
        });
        if (window.lucide) {
          window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-kategorileri') });
        }

      } else if (varlikActiveTab === 'etiketleri') {
        let filteredEtiket = [...etiketler];
        const searchInputEtiket = document.getElementById('varlik-etiket-search-input');
        const searchValEtiket = searchInputEtiket ? searchInputEtiket.value.toLowerCase().trim() : '';
        if (searchValEtiket) {
          filteredEtiket = filteredEtiket.filter(t => 
            t.name.toLowerCase().includes(searchValEtiket) || 
            t.code.toLowerCase().includes(searchValEtiket) ||
            (t.aciklama && t.aciklama.toLowerCase().includes(searchValEtiket))
          );
        }

        window.etiketGrid = new PremiumGrid({
            containerId: 'varlik-table-tbody-etiketleri',
            paginationId: 'varlik-pagination-etiketleri',
            statsId: 'varlik-etiket-pagination-stats',
            gridType: 'etiketler',
            pageSize: varlikEtiketPageSize,
            data: filteredEtiket,
            columns: [
              {
                key: 'name',
                label: 'Etiket Adı',
                type: 'text',
                editable: true,
                required: true,
                style: 'font-weight: 600;'
              },
              {
                key: 'code',
                label: 'Etiket Kodu',
                type: 'text',
                editable: true,
                required: true,
                className: 'sh-question-code',
                defaultValue: () => "TAG-" + String(Math.floor(100 + Math.random() * 900))
              },
              {
                key: 'aciklama',
                label: 'Açıklama',
                type: 'text',
                editable: true,
                placeholder: 'Açıklama giriniz...'
              },
              {
                key: 'renk',
                label: 'Renk',
                type: 'color',
                editable: true,
                colorNames: {
                  "#e53935": "Kırmızı",
                  "#fb8c00": "Turuncu",
                  "#8e24aa": "Mor",
                  "#1e88e5": "Mavi",
                  "#43a047": "Yeşil",
                  "#00acc1": "Turkuaz",
                  "#5e35b1": "Çivit",
                  "#6d4c41": "Kahverengi",
                  "#546e7a": "Mavi Gri",
                  "#90a4ae": "Gri"
                },
                colors: [
                  { value: '#e53935', text: 'Kırmızı' },
                  { value: '#fb8c00', text: 'Turuncu' },
                  { value: '#8e24aa', text: 'Mor' },
                  { value: '#1e88e5', text: 'Mavi' },
                  { value: '#43a047', text: 'Yeşil' },
                  { value: '#00acc1', text: 'Turkuaz' },
                  { value: '#5e35b1', text: 'Çivit' },
                  { value: '#6d4c41', text: 'Kahverengi' },
                  { value: '#546e7a', text: 'Mavi Gri' },
                  { value: '#90a4ae', text: 'Gri' }
                ],
                render: (hex) => {
                  const getColorClass = (hVal) => {
                    const h = (hVal || '').toLowerCase();
                    if (h.includes('e53935')) return 'color-pill--red';
                    if (h.includes('fb8c00')) return 'color-pill--orange';
                    if (h.includes('8e24aa')) return 'color-pill--purple';
                    if (h.includes('1e88e5')) return 'color-pill--blue';
                    if (h.includes('43a047')) return 'color-pill--green';
                    if (h.includes('00acc1')) return 'color-pill--cyan';
                    if (h.includes('5e35b1')) return 'color-pill--indigo';
                    if (h.includes('6d4c41')) return 'color-pill--brown';
                    if (h.includes('546e7a')) return 'color-pill--bluegray';
                    if (h.includes('90a4ae')) return 'color-pill--gray';
                    return 'color-pill--gray';
                  };
                  const cClass = getColorClass(hex);
                  return `<span class="varlik-etiket-color-pill ${cClass}">${hex}</span>`;
                }
              },
              {
                key: 'durum',
                label: 'Durum',
                type: 'badge',
                editable: true,
                badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
                options: ['Aktif', 'Pasif']
              },
              {
                key: 'kullanim',
                label: 'Kullanım',
                type: 'readonly',
                render: (val, row) => {
                  const data = getData();
                  const env = data.varlikYonetimi.envanter || [];
                  return env.filter(e => row && e.etiketler && e.etiketler.includes(row.name)).length;
                }
              }
            ],
            onSave: (rowData, isNew) => {
              const data = getData();
              if (isNew) {
                const nextId = data.varlikYonetimi.etiketler.length > 0 ? Math.max(...data.varlikYonetimi.etiketler.map(t => t.id)) + 1 : 1;
                rowData.id = nextId;
                rowData.kullanim = 0;
                data.varlikYonetimi.etiketler.push(rowData);
                showToast("Etiket başarıyla eklendi.", "success");
              } else {
                const idx = data.varlikYonetimi.etiketler.findIndex(t => t.id === rowData.id);
                if (idx !== -1) {
                  data.varlikYonetimi.etiketler[idx] = rowData;
                  showToast("Etiket başarıyla güncellendi.", "success");
                }
              }
              saveData(data);
              renderVarlikYonetimiData();
            },
            onDelete: (id) => {
              const data = getData();
              data.varlikYonetimi.etiketler = data.varlikYonetimi.etiketler.filter(t => t.id !== id);
              saveData(data);
              showToast('Etiket başarıyla silindi.', 'success');
              renderVarlikYonetimiData();
            }
          });
          if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-etiketleri') });
          }
      } else if (varlikActiveTab === 'seviyeleri') {
        let filteredSeviye = [...seviyeler];
        const searchInputSeviye = document.getElementById('varlik-seviye-search-input');
        const searchValSeviye = searchInputSeviye ? searchInputSeviye.value.toLowerCase().trim() : '';
        if (searchValSeviye) {
          filteredSeviye = filteredSeviye.filter(l => 
            l.name.toLowerCase().includes(searchValSeviye) || 
            l.code.toLowerCase().includes(searchValSeviye) ||
            (l.aciklama && l.aciklama.toLowerCase().includes(searchValSeviye))
          );
        }

        window.seviyeGrid = new PremiumGrid({
            containerId: 'varlik-table-tbody-seviyeleri',
            paginationId: 'varlik-pagination-seviyeleri',
            statsId: 'varlik-seviye-pagination-stats',
            gridType: 'seviyeler',
            pageSize: varlikSeviyePageSize,
            data: filteredSeviye,
            columns: [
              {
                key: 'code',
                label: 'Seviye Kodu',
                type: 'text',
                editable: true,
                required: true,
                className: 'sh-question-code',
                defaultValue: () => "LVL-" + String(Math.floor(100 + Math.random() * 900))
              },
              {
                key: 'name',
                label: 'Seviye Adı',
                type: 'text',
                editable: true,
                required: true,
                style: 'font-weight: 600;',
                render: (val, row) => {
                  const critClassMap = {
                    'Çok Yüksek': 'very-high',
                    'Yüksek': 'high',
                    'Orta': 'medium',
                    'Düşük': 'low'
                  };
                  const cClass = critClassMap[val] || 'medium';
                  return `<span class="sh-risk-badge sh-risk--${cClass}">${val}</span>`;
                }
              },
              {
                key: 'aciklama',
                label: 'Açıklama',
                type: 'text',
                editable: true,
                placeholder: 'Açıklama giriniz...'
              },
              {
                key: 'etki',
                label: 'Etki',
                type: 'select',
                editable: true,
                options: ['5 - Kritik', '4 - Yüksek', '3 - Orta', '2 - Düşük', '1 - Çok Düşük'],
                defaultValue: '3 - Orta'
              },
              {
                key: 'renk',
                label: 'Renk',
                type: 'color',
                editable: true,
                colorNames: {
                  "#EF4444": "Kırmızı",
                  "#F59E0B": "Turuncu",
                  "#3B82F6": "Mavi",
                  "#10B981": "Yeşil",
                  "#9CA3AF": "Gri"
                },
                colors: [
                  { value: '#EF4444', text: 'Kırmızı' },
                  { value: '#F59E0B', text: 'Turuncu' },
                  { value: '#3B82F6', text: 'Mavi' },
                  { value: '#10B981', text: 'Yeşil' },
                  { value: '#9CA3AF', text: 'Gri' }
                ],
                render: (hex) => {
                  const getColorClass = (hVal) => {
                    const h = (hVal || '').toLowerCase();
                    if (h.includes('ef4444')) return 'color-pill--red';
                    if (h.includes('f59e0b')) return 'color-pill--orange';
                    if (h.includes('3b82f6')) return 'color-pill--blue';
                    if (h.includes('10b981')) return 'color-pill--green';
                    return 'color-pill--gray';
                  };
                  const cClass = getColorClass(hex);
                  return `<span class="varlik-etiket-color-pill ${cClass}">${hex || '-'}</span>`;
                }
              },
              {
                key: 'varsayilan',
                label: 'Varsayılan',
                type: 'select',
                editable: true,
                options: ['Evet', 'Hayır'],
                defaultValue: 'Hayır',
                render: (val) => {
                  const defaultBadgeClass = val === 'Evet' ? 'yes' : 'no';
                  return `<span class="seviye-default-badge ${defaultBadgeClass}">${val || 'Hayır'}</span>`;
                }
              },
              {
                key: 'durum',
                label: 'Durum',
                type: 'badge',
                editable: true,
                badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
                options: ['Aktif', 'Pasif']
              }
            ],
            onSave: (rowData, isNew) => {
              const data = getData();
              if (isNew) {
                const nextId = data.varlikYonetimi.seviyeler.length > 0 ? Math.max(...data.varlikYonetimi.seviyeler.map(l => l.id)) + 1 : 1;
                rowData.id = nextId;
                data.varlikYonetimi.seviyeler.push(rowData);
                showToast("Seviye derecesi başarıyla eklendi.", "success");
              } else {
                const idx = data.varlikYonetimi.seviyeler.findIndex(l => l.id === rowData.id);
                if (idx !== -1) {
                  data.varlikYonetimi.seviyeler[idx] = rowData;
                  showToast("Seviye derecesi başarıyla güncellendi.", "success");
                }
              }
              saveData(data);
              renderVarlikYonetimiData();
            },
            onDelete: (id) => {
              const data = getData();
              data.varlikYonetimi.seviyeler = data.varlikYonetimi.seviyeler.filter(l => l.id !== id);
              saveData(data);
              showToast("Seviye derecesi başarıyla silindi.", "success");
              renderVarlikYonetimiData();
            }
          });
          if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-seviyeleri') });
          }
      } else if (varlikActiveTab === 'lokasyonlar') {
        let filteredLokasyon = [...lokasyonlar];

        window.lokasyonGrid = new PremiumGrid({
            containerId: 'varlik-table-tbody-lokasyonlar',
            paginationId: 'varlik-pagination-lokasyonlar',
            statsId: 'varlik-lokasyon-pagination-stats',
            gridType: 'lokasyonlar',
            pageSize: varlikLokasyonPageSize,
            data: filteredLokasyon,
            columns: [
              {
                key: 'code',
                label: 'Lokasyon Kodu',
                type: 'text',
                editable: true,
                required: true,
                className: 'sh-question-code',
                defaultValue: () => "LOC-" + String(Math.floor(100 + Math.random() * 900))
              },
              {
                key: 'name',
                label: 'Lokasyon Adı',
                type: 'text',
                editable: true,
                required: true,
                style: 'font-weight: 600;'
              },
              {
                key: 'tur',
                label: 'Lokasyon Türü',
                type: 'select',
                editable: true,
                options: ['Merkez', 'Ofis', 'Veri Merkezi', 'Tesis', 'Depo'],
                defaultValue: 'Ofis'
              },
              {
                key: 'ustLokasyon',
                label: 'Üst Lokasyon',
                type: 'select',
                editable: true,
                options: () => {
                  const data = getData();
                  return ['-'].concat((data.varlikYonetimi.lokasyonlar || []).map(l => l.name));
                },
                defaultValue: '-'
              },
              {
                key: 'aciklama',
                label: 'Açıklama',
                type: 'text',
                editable: true,
                placeholder: 'Açıklama giriniz...'
              },
              {
                key: 'varlikSayisi',
                label: 'Varlık Sayısı',
                type: 'readonly',
                render: (val, row) => {
                  const data = getData();
                  const env = data.varlikYonetimi.envanter || [];
                  const count = env.filter(e => row && e.lokasyon === row.name).length;
                  return `${count} Varlık`;
                }
              },
              {
                key: 'durum',
                label: 'Durum',
                type: 'badge',
                editable: true,
                badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
                options: ['Aktif', 'Pasif']
              }
            ],
            onSave: (rowData, isNew) => {
              const data = getData();
              if (isNew) {
                const nextId = data.varlikYonetimi.lokasyonlar.length > 0 ? Math.max(...data.varlikYonetimi.lokasyonlar.map(l => l.id)) + 1 : 1;
                rowData.id = nextId;
                rowData.varlikSayisi = 0;
                data.varlikYonetimi.lokasyonlar.push(rowData);
                showToast("Lokasyon başarıyla eklendi.", "success");
              } else {
                const idx = data.varlikYonetimi.lokasyonlar.findIndex(l => l.id === rowData.id);
                if (idx !== -1) {
                  data.varlikYonetimi.lokasyonlar[idx] = rowData;
                  showToast("Lokasyon başarıyla güncellendi.", "success");
                }
              }
              saveData(data);
              renderVarlikYonetimiData();
            },
            onDelete: (id) => {
              const check = window.DbRelations.canDeleteLocation(id);
              if (!check.allowed) {
                showToast(check.reason, "error");
                return;
              }
              const data = getData();
              data.varlikYonetimi.lokasyonlar = data.varlikYonetimi.lokasyonlar.filter(l => l.id !== id);
              saveData(data);
              showToast("Lokasyon başarıyla silindi.", "success");
              renderVarlikYonetimiData();
            }
          });
          if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-lokasyonlar') });
          }
      } else if (varlikActiveTab === 'sahipler') {
        let filteredSahip = [...sahipler];

        window.sahipGrid = new PremiumGrid({
            containerId: 'varlik-table-tbody-sahipler',
            paginationId: 'varlik-pagination-sahipler',
            statsId: 'varlik-sahip-pagination-stats',
            gridType: 'sahipler',
            pageSize: varlikSahipPageSize,
            data: filteredSahip,
            columns: [
              {
                key: 'code',
                label: 'Sahip Kodu',
                type: 'text',
                editable: true,
                required: true,
                className: 'sh-question-code',
                defaultValue: () => "OWN-" + String(Math.floor(100 + Math.random() * 900))
              },
              {
                key: 'name',
                label: 'Sahip Adı',
                type: 'text',
                editable: true,
                required: true,
                style: 'font-weight: 600;',
                render: (val, row) => {
                  const getAvatarText = (name) => {
                    const parts = (name || '').split(' ');
                    if (parts.length >= 2) {
                      return (parts[0][0] + parts[1][0]).toUpperCase();
                    }
                    return (name || 'S').substring(0, 2).toUpperCase();
                  };
                  const getAvatarColorClass = (name) => {
                    const sum = (name || '').split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
                    const colors = ['', 'orange', 'purple', 'green', 'blue'];
                    return colors[sum % colors.length];
                  };
                  const av = getAvatarText(val);
                  const avColor = getAvatarColorClass(val);
                  return `
                    <div class="varlik-owner-avatar-cell">
                      <div class="varlik-owner-avatar ${avColor}">${av}</div>
                      <div class="varlik-owner-name-group">
                        <span class="varlik-owner-name">${val}</span>
                      </div>
                    </div>
                  `;
                }
              },
              {
                key: 'tur',
                label: 'Türü',
                type: 'select',
                editable: true,
                options: ['Kişi', 'Birim'],
                defaultValue: 'Kişi'
              },
              {
                key: 'departman',
                label: 'Departman',
                type: 'select',
                editable: true,
                options: ['Bilgi Teknolojileri', 'Bilgi Güvenliği', 'İç Denetim', 'Mali İşler', 'İnsan Kaynakları', 'Üretim', 'Satın Alma'],
                defaultValue: 'Bilgi Teknolojileri'
              },
              {
                key: 'eposta',
                label: 'E-Posta',
                type: 'text',
                editable: true,
                placeholder: 'ornek@eposta.com'
              },
              {
                key: 'telefon',
                label: 'Telefon',
                type: 'text',
                editable: true,
                placeholder: '+90 5...'
              },
              {
                key: 'sahiplikSayisi',
                label: 'Sahiplik Sayısı',
                type: 'readonly',
                render: (val, row) => {
                  const data = getData();
                  const env = data.varlikYonetimi.envanter || [];
                  const count = env.filter(e => row && e.sahip === row.name).length;
                  return `${count} Varlık`;
                }
              },
              {
                key: 'durum',
                label: 'Durum',
                type: 'badge',
                editable: true,
                badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv',
                options: ['Aktif', 'Pasif']
              }
            ],
            onSave: (rowData, isNew) => {
              const data = getData();
              if (isNew) {
                const nextId = data.varlikYonetimi.sahipler.length > 0 ? Math.max(...data.varlikYonetimi.sahipler.map(s => s.id)) + 1 : 1;
                rowData.id = nextId;
                rowData.sahiplikSayisi = 0;
                data.varlikYonetimi.sahipler.push(rowData);
                showToast("Sahip başarıyla eklendi.", "success");
              } else {
                const idx = data.varlikYonetimi.sahipler.findIndex(s => s.id === rowData.id);
                if (idx !== -1) {
                  data.varlikYonetimi.sahipler[idx] = rowData;
                  showToast("Sahip başarıyla güncellendi.", "success");
                }
              }
              saveData(data);
              renderVarlikYonetimiData();
            },
            onDelete: (id) => {
              const data = getData();
              data.varlikYonetimi.sahipler = data.varlikYonetimi.sahipler.filter(s => s.id !== id);
              saveData(data);
              showToast("Sahip başarıyla silindi.", "success");
              renderVarlikYonetimiData();
            }
          });
          if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('varlik-table-tbody-sahipler') });
          }
      }

      if (window.lucide) {
        window.lucide.createIcons();
      }
    };

    function openVarlikDrawer(id) {
      selectedVarlikId = id;
      const data = getData();
      const asset = data.varlikYonetimi.envanter.find(e => e.id === id);
      if (!asset) return;

      const drawer = document.getElementById('varlik-drawer-detail');
      if (drawer) {
        drawer.classList.remove('hidden');
      }

      document.querySelectorAll('#varlik-table-tbody-envanteri .varlik-grid-row').forEach(row => {
        if (row.getAttribute('data-id') === String(id)) {
          row.classList.add('selected');
        } else {
          row.classList.remove('selected');
        }
      });

      document.getElementById('varlik-detail-hero-title').textContent = asset.name;
      document.getElementById('varlik-detail-hero-code').textContent = asset.code;
      
      const statusBadge = document.getElementById('varlik-detail-hero-status');
      if (statusBadge) {
        statusBadge.className = 'varlik-badge-status ' + (asset.durum === 'Aktif' ? 'active' : 'inactive');
        statusBadge.innerHTML = `<span class="varlik-badge-status-dot"></span>${asset.durum}`;
      }

      document.getElementById('varlik-detail-aciklama').textContent = asset.aciklama || '-';
      document.getElementById('varlik-detail-grubu').textContent = asset.grup || '-';
      document.getElementById('varlik-detail-kategorisi').textContent = asset.kategori || '-';
      document.getElementById('varlik-detail-sahip').textContent = asset.sahip || '-';
      document.getElementById('varlik-detail-sorumlu').textContent = asset.sorumlu || '-';
      document.getElementById('varlik-detail-kritiklik').textContent = asset.kritiklik || '-';
      document.getElementById('varlik-detail-lokasyon').textContent = asset.lokasyon || '-';
      document.getElementById('varlik-detail-created').textContent = asset.created || '-';
      document.getElementById('varlik-detail-updated').textContent = asset.updated || '-';

      const labelContainer = document.getElementById('varlik-detail-etiketler');
      if (labelContainer) {
        labelContainer.innerHTML = '';
        if (asset.etiketler && asset.etiketler.length > 0) {
          asset.etiketler.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'varlik-drawer-pill';
            span.textContent = tag;
            labelContainer.appendChild(span);
          });
        } else {
          labelContainer.innerHTML = '<span class="varlik-drawer-pill">Etiket yok</span>';
        }
      }
    }

    function closeVarlikDrawer() {
      selectedVarlikId = null;
      const drawer = document.getElementById('varlik-drawer-detail');
      if (drawer) {
        drawer.classList.add('hidden');
      }
      document.querySelectorAll('#varlik-table-tbody-envanteri .varlik-grid-row').forEach(row => {
        row.classList.remove('selected');
      });
    }

    window.varlikSanitize = function(str) {
      if (!str) return '';
      return str.toString().replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'}[m]));
    };

    window.validateVarlikEntity = function(code, name, existingCollection, currentId = null) {
      const sCode = window.varlikSanitize(code ? code.trim() : '');
      const sName = window.varlikSanitize(name ? name.trim() : '');
      
      if (!sCode || !sName) {
        showToast('Kod ve Ad alanları zorunludur.', 'error');
        return null;
      }
      if (sCode.length > 50) { showToast('Kod 50 karakterden uzun olamaz.', 'error'); return null; }
      if (sName.length > 100) { showToast('Ad 100 karakterden uzun olamaz.', 'error'); return null; }

      const codeRegex = /^[A-Za-z0-9\-_]+$/;
      if (!codeRegex.test(sCode)) {
        showToast('Geçersiz Kod. Sadece harf, rakam, tire ve alt çizgi kullanılabilir.', 'error');
        return null;
      }

      if (existingCollection.some(e => e.code.toLowerCase() === sCode.toLowerCase() && e.id !== currentId)) {
        showToast('Bu Kod zaten mevcut.', 'error');
        return null;
      }

      return { code: sCode, name: sName };
    };

    function addVarlikModalShow() {
      const tbodyEnv = document.getElementById('varlik-table-tbody-envanteri');
      if (!tbodyEnv) return;

      // If there is already a new-row form open, focus its first input and return
      const existing = tbodyEnv.querySelector('[data-new-row="true"]');
      if (existing) {
        const firstInput = existing.querySelector('input, select');
        if (firstInput) firstInput.focus();
        return;
      }

      const data = getData();
      const gruplar = (data.varlikYonetimi && data.varlikYonetimi.gruplar) || [];
      const kategoriler = (data.varlikYonetimi && data.varlikYonetimi.kategoriler) || [];

      const grupOptions = gruplar.map(g => `<option value="${g.name}">${g.name}</option>`).join('')
        || '<option value="Donanım">Donanım</option><option value="Yazılım">Yazılım</option>';
      const katOptions = kategoriler.map(c => `<option value="${c.name}">${c.name}</option>`).join('')
        || '<option value="Sunucu">Sunucu</option><option value="Uygulama">Uygulama</option>';

      const newRow = document.createElement('div');
      newRow.setAttribute('data-new-row', 'true');
      newRow.className = 'varlik-grid-row varlik-grid-row--editing';
      newRow.innerHTML = `
        <div class="varlik-grid-cell" data-label="Kod"><input class="varlik-inline-input" id="vnew-code" placeholder="Varlık Kodu" /></div>
        <div class="varlik-grid-cell" data-label="Varlık Adı"><input class="varlik-inline-input" id="vnew-name" placeholder="Varlık Adı" /></div>
        <div class="varlik-grid-cell" data-label="Grup">
          <select class="varlik-inline-select" id="vnew-grup">
            <option value="">Grup Seçin</option>
            ${grupOptions}
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Kategori">
          <select class="varlik-inline-select" id="vnew-kategori">
            <option value="">Kategori Seçin</option>
            ${katOptions}
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Sahip"><input class="varlik-inline-input" id="vnew-sahip" placeholder="Sahip" /></div>
        <div class="varlik-grid-cell" data-label="Kritiklik">
          <select class="varlik-inline-select" id="vnew-kritiklik">
            <option value="Orta">Orta</option>
            <option value="Yüksek">Yüksek</option>
            <option value="Çok Yüksek">Çok Yüksek</option>
            <option value="Düşük">Düşük</option>
            <option value="Çok Düşük">Çok Düşük</option>
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Lokasyon"><input class="varlik-inline-input" id="vnew-lokasyon" placeholder="Lokasyon" /></div>
        <div class="varlik-grid-cell" data-label="Durum">
          <select class="varlik-inline-select" id="vnew-durum">
            <option value="Aktif">Aktif</option>
            <option value="Pasif">Pasif</option>
          </select>
        </div>
        <div class="varlik-grid-cell actions-cell" data-label="İşlemler">
          <button class="sh-action-btn sh-action-btn--save" id="vnew-save-btn" title="Kaydet"><i data-lucide="check"></i></button>
          <button class="sh-action-btn sh-action-btn--cancel" id="vnew-cancel-btn" title="İptal"><i data-lucide="x"></i></button>
        </div>
      `;

      tbodyEnv.insertBefore(newRow, tbodyEnv.firstChild);
      if (window.lucide) window.lucide.createIcons();
      document.getElementById('vnew-code').focus();

      document.getElementById('vnew-save-btn').addEventListener('click', () => {
        const rawCode = document.getElementById('vnew-code').value;
        const rawName = document.getElementById('vnew-name').value;
        const db = getData();
        const valid = window.validateVarlikEntity(rawCode, rawName, db.varlikYonetimi.envanter);
        if (!valid) return;

        const code = valid.code;
        const name = valid.name;
        const grup = document.getElementById('vnew-grup').value;
        const kategori = document.getElementById('vnew-kategori').value;
        const sahip = window.varlikSanitize(document.getElementById('vnew-sahip').value);
        const kritiklik = document.getElementById('vnew-kritiklik').value;
        const lokasyon = window.varlikSanitize(document.getElementById('vnew-lokasyon').value);
        const durum = document.getElementById('vnew-durum').value;

        const newId = db.varlikYonetimi.envanter.length > 0
          ? Math.max(...db.varlikYonetimi.envanter.map(e => e.id)) + 1 : 1;

        const newAsset = {
          id: newId,
          code,
          name,
          grup: grup || 'Donanım',
          kategori: kategori || 'Sunucu',
          sahip: sahip || '-',
          sorumlu: sahip || '-',
          kritiklik,
          lokasyon: lokasyon || '-',
          durum,
          created: new Date().toLocaleString('tr-TR'),
          updated: new Date().toLocaleString('tr-TR'),
          aciklama: '',
          etiketler: []
        };

        db.varlikYonetimi.envanter.unshift(newAsset);
        saveData(db);
        showToast('Varlık başarıyla eklendi.', 'success');
        selectedVarlikId = newId;
        renderVarlikYonetimiData();
      });

      document.getElementById('vnew-cancel-btn').addEventListener('click', () => {
        newRow.remove();
      });
    }

    function editVarlik(id) {
      const tbodyEnv = document.getElementById('varlik-table-tbody-envanteri');
      if (!tbodyEnv) return;

      // Remove any open new-row form first
      const newRowExisting = tbodyEnv.querySelector('[data-new-row="true"]');
      if (newRowExisting) newRowExisting.remove();

      // Remove any existing edit row
      const existingEdit = tbodyEnv.querySelector('[data-edit-row="true"]');
      if (existingEdit) existingEdit.remove();

      const data = getData();
      const asset = data.varlikYonetimi.envanter.find(e => e.id === id);
      if (!asset) return;

      // Hide the original row
      const originalRow = tbodyEnv.querySelector(`[data-id="${id}"]`);
      if (originalRow) originalRow.classList.add('sh-hidden');

      const gruplar = (data.varlikYonetimi && data.varlikYonetimi.gruplar) || [];
      const kategoriler = (data.varlikYonetimi && data.varlikYonetimi.kategoriler) || [];

      const grupOptions = gruplar.map(g =>
        `<option value="${g.name}" ${g.name === asset.grup ? 'selected' : ''}>${g.name}</option>`
      ).join('') || `<option value="${asset.grup}" selected>${asset.grup}</option>`;

      const katOptions = kategoriler.map(c =>
        `<option value="${c.name}" ${c.name === asset.kategori ? 'selected' : ''}>${c.name}</option>`
      ).join('') || `<option value="${asset.kategori}" selected>${asset.kategori}</option>`;

      const kritiklikOptions = ['Çok Yüksek','Yüksek','Orta','Düşük','Çok Düşük'].map(k =>
        `<option value="${k}" ${k === asset.kritiklik ? 'selected' : ''}>${k}</option>`
      ).join('');

      const durumOptions = ['Aktif','Pasif'].map(d =>
        `<option value="${d}" ${d === asset.durum ? 'selected' : ''}>${d}</option>`
      ).join('');

      const editRow = document.createElement('div');
      editRow.setAttribute('data-edit-row', 'true');
      editRow.setAttribute('data-edit-id', id);
      editRow.className = 'varlik-grid-row varlik-grid-row--editing';
      editRow.innerHTML = `
        <div class="varlik-grid-cell" data-label="Kod"><input class="varlik-inline-input" id="vedit-code" value="${asset.code}" /></div>
        <div class="varlik-grid-cell" data-label="Varlık Adı"><input class="varlik-inline-input" id="vedit-name" value="${asset.name}" /></div>
        <div class="varlik-grid-cell" data-label="Grup">
          <select class="varlik-inline-select" id="vedit-grup">
            ${grupOptions}
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Kategori">
          <select class="varlik-inline-select" id="vedit-kategori">
            ${katOptions}
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Sahip"><input class="varlik-inline-input" id="vedit-sahip" value="${asset.sahip || ''}" /></div>
        <div class="varlik-grid-cell" data-label="Kritiklik">
          <select class="varlik-inline-select" id="vedit-kritiklik">
            ${kritiklikOptions}
          </select>
        </div>
        <div class="varlik-grid-cell" data-label="Lokasyon"><input class="varlik-inline-input" id="vedit-lokasyon" value="${asset.lokasyon || ''}" /></div>
        <div class="varlik-grid-cell" data-label="Durum">
          <select class="varlik-inline-select" id="vedit-durum">
            ${durumOptions}
          </select>
        </div>
        <div class="varlik-grid-cell actions-cell" data-label="İşlemler">
          <button class="sh-action-btn sh-action-btn--save" id="vedit-save-btn" title="Kaydet"><i data-lucide="check"></i></button>
          <button class="sh-action-btn sh-action-btn--cancel" id="vedit-cancel-btn" title="İptal"><i data-lucide="x"></i></button>
        </div>
      `;

      // Insert edit row right after the original row (which is now hidden)
      if (originalRow && originalRow.nextSibling) {
        tbodyEnv.insertBefore(editRow, originalRow.nextSibling);
      } else {
        tbodyEnv.appendChild(editRow);
      }

      if (window.lucide) window.lucide.createIcons();
      document.getElementById('vedit-code').focus();

      document.getElementById('vedit-save-btn').addEventListener('click', () => {
        const rawCode = document.getElementById('vedit-code').value;
        const rawName = document.getElementById('vedit-name').value;
        const valid = window.validateVarlikEntity(rawCode, rawName, data.varlikYonetimi.envanter, id);
        if (!valid) return;

        const code = valid.code;
        const name = valid.name;
        asset.code = code;
        asset.name = name;
        asset.grup = document.getElementById('vedit-grup').value;
        asset.kategori = document.getElementById('vedit-kategori').value;
        asset.sahip = window.varlikSanitize(document.getElementById('vedit-sahip').value);
        asset.kritiklik = document.getElementById('vedit-kritiklik').value;
        asset.lokasyon = window.varlikSanitize(document.getElementById('vedit-lokasyon').value);
        asset.durum = document.getElementById('vedit-durum').value;
        asset.updated = new Date().toLocaleString('tr-TR');

        saveData(data);
        showToast('Varlık başarıyla güncellendi.', 'success');
        selectedVarlikId = id;
        renderVarlikYonetimiData();
        openVarlikDrawer(id);
      });

      document.getElementById('vedit-cancel-btn').addEventListener('click', () => {
        editRow.remove();
        if (originalRow) originalRow.classList.remove('sh-hidden');
      });
    }

    function copyVarlik(id) {
      const data = getData();
      const asset = data.varlikYonetimi.envanter.find(e => e.id === id);
      if (!asset) return;
      
      const nextId = data.varlikYonetimi.envanter.length > 0 ? Math.max(...data.varlikYonetimi.envanter.map(e => e.id)) + 1 : 1;
      const copyAsset = {
        ...asset,
        id: nextId,
        name: asset.name + " (Kopya)",
        code: asset.code + "-KPY",
        created: new Date().toLocaleString('tr-TR'),
        updated: new Date().toLocaleString('tr-TR')
      };
      
      data.varlikYonetimi.envanter.unshift(copyAsset);
      saveData(data);
      showToast("Varlık kopyalandı.", "success");
      renderVarlikYonetimiData();
    }

    function deleteVarlik(id) {
      const data = getData();
      data.varlikYonetimi.envanter = data.varlikYonetimi.envanter.filter(e => e.id !== id);
      saveData(data);
      
      closeVarlikDrawer();
      showToast("Varlık başarıyla silindi.", "success");
      renderVarlikYonetimiData();
    }

    window.toggleVarlikInlineConfirm = function(prefix, id, showConfirm) {
      const actGroup = document.getElementById(prefix + '-action-group-' + id);
      const confGroup = document.getElementById(prefix + '-confirm-group-' + id);
      if (actGroup && confGroup) {
        if (showConfirm) {
          actGroup.style.display = 'none';
          confGroup.style.display = 'flex';
          confGroup.classList.remove('sh-hidden');
        } else {
          confGroup.style.display = 'none';
          confGroup.classList.add('sh-hidden');
          actGroup.style.display = 'flex';
        }
      }
    };

    window.confirmDeleteVarlik = (id) => toggleVarlikInlineConfirm('varlik', id, true);
    window.cancelDeleteVarlik = (id) => toggleVarlikInlineConfirm('varlik', id, false);

    window.editVarlik = editVarlik;
    window.copyVarlik = copyVarlik;
    window.deleteVarlik = deleteVarlik;

    // PremiumGrid architecture now handles all inline editing and CRUD operations dynamically.

