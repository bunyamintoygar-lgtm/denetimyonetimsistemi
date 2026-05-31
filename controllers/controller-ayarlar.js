// ==========================================================================
// AYARLAR CONTROLLER
// ==========================================================================



    // Helper to dynamically apply selected theme color across the portal
    function applyThemeColor(colorName) {
      const colors = {
        blue: '#1e6ffd',
        green: '#10b981',
        purple: '#8b5cf6',
        orange: '#f59e0b',
        red: '#ef4444',
        cyan: '#06b6d4',
        grey: '#6b7280'
      };
      const hex = colors[colorName] || '#1e6ffd';
      document.documentElement.style.setProperty('--primary', hex);
      
      // Select the correct palette item in the UI
      document.querySelectorAll('.ayarlar-color-circle').forEach(circle => {
        if (circle.getAttribute('data-color') === colorName) {
          circle.classList.add('active');
        } else {
          circle.classList.remove('active');
        }
      });
    }

    // Dynamic renderer for settings view
    function renderAyarlarData() {
      const data = getData();
      
      // 1. Apply persisted theme color
      if (data.settings && data.settings.themeColor) {
        applyThemeColor(data.settings.themeColor);
      }

      // 2. Render 12 Categories Grid
      const categoriesGrid = document.getElementById('ayarlar-categories-grid');
      if (categoriesGrid) {
        const categories = [
          { title: "Genel Ayarlar", desc: "Sistem adı, dil, para birimi ve yerel ayarları yönetin.", status: "Aktif", icon: "settings", color: "blue", key: "ayarlar" },
          { title: "Tedarikçiler", desc: "Tedarikçi veri tabanını, onay durumlarını ve detaylarını yönetin.", status: "9 tedarikçi", icon: "users", color: "blue", key: "tedarikciler" },
          { title: "Kullanıcılar", desc: "Kullanıcıları, rolleri ve yetkileri yönetin.", status: "12 kullanıcı", icon: "users", color: "green", key: "kullanicilar" },
          { title: "Roller & Yetkiler", desc: "Rolleri ve sayfa yetkilendirmelerini düzenleyin.", status: "6 rol", icon: "shield", color: "purple", key: "roller-yetkiler" },
          { title: "Tedarikçi Kategorileri", desc: "Tedarikçi kategori yapılarını yönetin.", status: "9 kategori", icon: "folder", color: "yellow" },
          { title: "Performans Kriterleri", desc: "Performans değerlendirme kriterlerini belirleyin.", status: "15 kriter", icon: "target", color: "blue" },
          { title: "Denetim Ayarları", desc: "Denetim sıklığı, tipi ve kurallarını belirleyin.", status: "6 denetim tipi", icon: "calendar", color: "cyan" },
          { title: "Uygunsuzluk Ayarları", desc: "Öncelik sınıfları ve otomatik kapama sürelerini belirleyin.", status: "4 öncelik seviyesi", icon: "alert-circle", color: "red" },
          { title: "Düzeltici Faaliyet Ayarları", desc: "DÖF akışları ve SLA sürelerini tasarlayın.", status: "4 kulvar, 10 adım", icon: "edit-3", color: "orange", key: "surec-editoru2" },
          { title: "Risk Değerlendirme Ayarları", desc: "Risk matrisi boyut ve ağırlıklarını düzenleyin.", status: "5x5 matris", icon: "alert-triangle", color: "pink" },
          { title: "Bildirim Ayarları", desc: "Sistem, mobil ve e-posta bildirim kanallarını yönetin.", status: "E-posta, Sistem içi", icon: "bell", color: "blue" },
          { title: "Doküman Ayarları", desc: "Belge kod şablonları ve arşiv kurallarını tanımlayın.", status: "Otomatik kodlama: Aktif", icon: "file-text", color: "green" },
          { title: "Organizasyon Yapısı", desc: "Sistemdeki departmanları görüntüleyin, yeni departman ekleyin ve düzenleyin.", status: "10 departman", icon: "building", color: "blue", key: "departmanlar" },
          { title: "Varlık Yönetimi", desc: "Sistem varlık envanteri, gruplar ve risk seviyelerini yönetin.", status: "5 tab, 25+ varlık", icon: "server", color: "purple", key: "varlik-yonetimi" },
          { title: "Süreç Yönetimi", desc: "Organizasyonel süreçleri, kategorileri ve sahiplerini yönetin.", status: "3 tab, 10+ süreç", icon: "git-branch", color: "orange", key: "surec-yonetimi" },
          { title: "Entegrasyonlar", desc: "REST API, LDAP ve SSO bağlantılarını yapılandırın.", status: "3 aktif entegrasyon", icon: "link", color: "blue" }
        ];

        categoriesGrid.innerHTML = categories.map(cat => {
          const clickAction = cat.key
            ? `navigateToView('${cat.key}')`
            : `alert('${cat.title} yönetim paneli açıldı. Yetkiniz dahilinde düzenlemeler yapabilirsiniz.')`;
          return `
            <div class="ayarlar-card" onclick="${clickAction}">
              <div class="ayarlar-card-left">
                <div class="ayarlar-card-icon-wrapper ${cat.color}">
                  <i data-lucide="${cat.icon}" class="u-0c33baf7"></i>
                </div>
                <div class="ayarlar-card-info">
                  <span class="ayarlar-card-title">${cat.title}</span>
                  <span class="ayarlar-card-desc">${cat.desc}</span>
                  <span class="ayarlar-card-status">${cat.status}</span>
                </div>
              </div>
              <i data-lucide="chevron-right" class="ayarlar-card-chevron u-f7ed2d8f"></i>
            </div>
          `;
        }).join('');
      }

      // 3. Populate General Settings form
      if (data.settings) {
        document.getElementById('setting-system-name').value = data.settings.systemName || '';
        document.getElementById('setting-language').value = data.settings.language || 'tr';
        document.getElementById('setting-timezone').value = data.settings.timezone || 'Europe/Istanbul';
        document.getElementById('setting-date-format').value = data.settings.dateFormat || 'dd.mm.yyyy';
        document.getElementById('setting-time-format').value = data.settings.timeFormat || '24';
        document.getElementById('setting-currency').value = data.settings.currency || 'TRY';
        document.getElementById('setting-session-timeout').value = data.settings.sessionTimeout || '30';
        document.getElementById('setting-page-limit').value = data.settings.pageLimit || '10';

        // Check/uncheck switches
        document.getElementById('notify-email').checked = !!data.settings.notifyEmail;
        document.getElementById('notify-system').checked = !!data.settings.notifySystem;
        document.getElementById('notify-audits').checked = !!data.settings.notifyAudits;
        document.getElementById('notify-nonconformities').checked = !!data.settings.notifyNonconformities;
        document.getElementById('notify-capa').checked = !!data.settings.notifyCapa;
        document.getElementById('notify-risks').checked = !!data.settings.notifyRisks;
        document.getElementById('notify-reports').checked = !!data.settings.notifyReports;
        document.getElementById('notify-marketing').checked = !!data.settings.notifyMarketing;
      }

      // 4. Render Setting Changes Activity Logs
      const logsBody = document.getElementById('ayarlar-logs-table-body');
      if (logsBody) {
        if (!data.settingsLogs || data.settingsLogs.length === 0) {
          logsBody.innerHTML = `<tr><td colspan="6" class="u-1509c6b1">Herhangi bir değişiklik günlüğü kaydı bulunamadı.</td></tr>`;
        } else {
          // Render sorted by ID descending to show newest first
          const sortedLogs = [...data.settingsLogs].sort((a,b) => b.id - a.id);
          logsBody.innerHTML = sortedLogs.map(log => `
            <tr class="u-03ae90f3">
              <td class="u-963c79b3">${log.date}</td>
              <td class="u-36e33510">
                <div class="ayarlar-user-cell">
                  <img src="${log.avatar}" class="ayarlar-user-avatar" alt="${log.user}">
                  <span class="ayarlar-user-name">${log.user}</span>
                </div>
              </td>
              <td class="u-b3bdff97">${log.module}</td>
              <td class="u-36e33510">
                <span class="badge badge-success u-f95c080e">${log.action}</span>
              </td>
              <td class="u-d39166d0">${log.desc}</td>
              <td class="u-bc9e8a28">
                <button class="ayarlar-log-btn" onclick="alert('Log Detayı:\\n\\nTarih: ${log.date}\\nKullanıcı: ${log.user}\\nModül: ${log.module}\\nİşlem: ${log.action}\\nAçıklama: ${log.desc}')">Detay</button>
              </td>
            </tr>
          `).join('');
        }
      }

      lucide.createIcons();
    }

    // Initialize all event listeners for Settings
    function initAyarlarEvents() {
      // 1. General Settings Save click
      const btnSaveGeneral = document.getElementById('btn-save-general-settings');
      if (btnSaveGeneral) {
        btnSaveGeneral.addEventListener('click', () => {
          const data = getData();
          
          // Collect values
          data.settings.systemName = document.getElementById('setting-system-name').value;
          data.settings.language = document.getElementById('setting-language').value;
          data.settings.timezone = document.getElementById('setting-timezone').value;
          data.settings.dateFormat = document.getElementById('setting-date-format').value;
          data.settings.timeFormat = document.getElementById('setting-time-format').value;
          data.settings.currency = document.getElementById('setting-currency').value;
          data.settings.sessionTimeout = document.getElementById('setting-session-timeout').value;
          data.settings.pageLimit = document.getElementById('setting-page-limit').value;

          addLogEntry(data, "Sistem Ayarları", "Güncelleme", "Genel sistem yerel yapılandırma parametreleri güncellendi.");

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
          translateUI();
          renderAyarlarData();
          showToast('Genel sistem ayarları başarıyla kaydedildi.', 'success');
        });
      }

      // 2. Notification Preferences Save click
      const btnSaveNotifications = document.getElementById('btn-save-notification-settings');
      if (btnSaveNotifications) {
        btnSaveNotifications.addEventListener('click', () => {
          const data = getData();

          // Collect checkbox values
          data.settings.notifyEmail = document.getElementById('notify-email').checked;
          data.settings.notifySystem = document.getElementById('notify-system').checked;
          data.settings.notifyAudits = document.getElementById('notify-audits').checked;
          data.settings.notifyNonconformities = document.getElementById('notify-nonconformities').checked;
          data.settings.notifyCapa = document.getElementById('notify-capa').checked;
          data.settings.notifyRisks = document.getElementById('notify-risks').checked;
          data.settings.notifyReports = document.getElementById('notify-reports').checked;
          data.settings.notifyMarketing = document.getElementById('notify-marketing').checked;

          addLogEntry(data, "Bildirim Ayarları", "Güncelleme", "E-posta ve sistem içi bildirim kanalları güncellendi.");

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
          renderAyarlarData();
          showToast('Bildirim tercihleri başarıyla kaydedildi.', 'success');
        });
      }

      // 3. Branding Theme Circle clicks
      const palette = document.getElementById('ayarlar-theme-palette');
      if (palette) {
        palette.querySelectorAll('.ayarlar-color-circle').forEach(circle => {
          circle.addEventListener('click', () => {
            const color = circle.getAttribute('data-color');
            applyThemeColor(color);
            showToast(`${circle.title} teması anlık uygulandı. Kaydetmeyi unutmayın!`, 'info');
          });
        });
      }

      // 4. Save Branding click
      const btnSaveBranding = document.getElementById('btn-save-branding');
      if (btnSaveBranding) {
        btnSaveBranding.addEventListener('click', () => {
          const data = getData();
          
          // Get active theme color
          const activeCircle = document.querySelector('.ayarlar-color-circle.active');
          const color = activeCircle ? activeCircle.getAttribute('data-color') : 'blue';
          data.settings.themeColor = color;

          addLogEntry(data, "Kurumsal Kimlik", "Güncelleme", `Portal kurumsal arayüz tema rengi '${color}' olarak kaydedildi.`);

          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
          renderAyarlarData();
          showToast('Logo ve kurumsal tema ayarları başarıyla kaydedildi.', 'success');
        });
      }

      // 5. Logo upload mock
      const btnChangeLogo = document.getElementById('btn-change-logo');
      if (btnChangeLogo) {
        btnChangeLogo.addEventListener('click', () => {
          const url = prompt('Lütfen yeni kurumsal logo resim URL adresini girin:', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&fit=crop');
          if (url) {
            const wrapper = document.getElementById('ayarlar-logo-preview-wrapper');
            if (wrapper) {
              wrapper.innerHTML = `<img src="${url}" class="ayarlar-logo-preview-img u-7077731a" alt="Custom Logo">`;
              showToast('Kurumsal logo önizlemesi güncellendi. Kaydetmeyi unutmayın!', 'info');
            }
          }
        });
      }

      // 6. Logo remove mock
      const btnRemoveLogo = document.getElementById('btn-remove-logo');
      if (btnRemoveLogo) {
        btnRemoveLogo.addEventListener('click', () => {
          if (confirm('Mevcut kurumsal logoyu kaldırmak istediğinize emin misiniz?')) {
            const wrapper = document.getElementById('ayarlar-logo-preview-wrapper');
            if (wrapper) {
              wrapper.innerHTML = `
                <div class="u-31443cde">
                  LOGO BULUNMUYOR
                </div>`;
              showToast('Logo başarıyla kaldırıldı. Kaydetmeyi unutmayın!', 'info');
            }
          }
        });
      }

      // 7. Activity History Link mock
      const linkViewAll = document.getElementById('link-view-all-activity');
      if (linkViewAll) {
        linkViewAll.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Tüm Ayar Aktivite Logları Listesi:\n\nSistem kuruluşundan bu yana yapılan tüm konfigürasyon kayıtları loglanmıştır.');
        });
      }
    }

    window.toggleScheduleStatus = toggleScheduleStatus;
    window.deleteSchedule = deleteSchedule;
    window.deleteReport = deleteReport;
    window.downloadReport = downloadReport;
    window.downloadDokuman = downloadDokuman;
    window.editDokuman = editDokuman;
    window.deleteDokuman = deleteDokuman;
    window.setDokumanlarCategory = setDokumanlarCategory;
    window.renderAyarlarData = renderAyarlarData;
    window.initAyarlarEvents = initAyarlarEvents;

    
    // Dynamic UI Translation System
    async function loadLocales() {
      try {
        const res = await fetch('locales.json');
        if (res.ok) {
          window.LOCALES = await res.json();
          console.log("Loaded locales.json successfully.");
        } else {
          console.warn("Failed to load locales.json, status:", res.status);
        }
      } catch (e) {
        console.error("Failed to fetch locales.json. If running locally via file://, CORS policy may restrict this.", e);
      }
    }

    function translateUI() {
      // Dynamic products unit select refresh
      const inlineProductUnitSelect = document.getElementById('wz-inline-product-unit');
      if (inlineProductUnitSelect) {
        const activeVal = inlineProductUnitSelect.value || "Adet";
        inlineProductUnitSelect.innerHTML = getUnitDropdownOptionsHtml(activeVal);
      }
      translateProductTableUnits(); renderDefaultProducts();

      const lang = getActiveLanguage();
      if (!window.LOCALES || !window.LOCALES[lang]) return;
      const translations = window.LOCALES[lang];
      
      // 1. Translate all elements with data-i18n attribute
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[key]) {
          if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
            el.setAttribute('placeholder', translations[key]);
          } else {
            el.textContent = translations[key];
          }
        }
      });

      // 2. Dynamically translate the active view title and subtitle if present
      const currentActiveItem = document.querySelector('.sidebar-nav-item.active, .sidebar-sub-item.active');
      if (currentActiveItem) {
        const viewName = currentActiveItem.getAttribute('data-view');
        if (viewName && translations.views && translations.views[viewName]) {
          const pageMainTitle = document.getElementById('page-main-title');
          const pageMainSubtitle = document.getElementById('page-main-subtitle');
          if (pageMainTitle) pageMainTitle.textContent = translations.views[viewName].title;
          if (pageMainSubtitle) pageMainSubtitle.textContent = translations.views[viewName].subtitle;
        }
      }
    }

    window.loadLocales = loadLocales;
    window.translateUI = translateUI;

    // ----------------------------------------------------
    // DENETİM TÜRLERİ CRUD PANELİ & SPA CONTROLLERS
    // ----------------------------------------------------

    function registerColorClass(color) {
      if (!color) return { bgClass: '', textClass: '', borderClass: '' };
      const safeColor = color.replace('#', '');
      const classNameBg = `color-bg-hex-${safeColor}`;
      const classNameText = `color-text-hex-${safeColor}`;
      const classNameBorder = `border-hex-${safeColor}`;
      
      let customStyleEl = document.getElementById('dynamic-colors-style');
      if (!customStyleEl) {
        customStyleEl = document.createElement('style');
        customStyleEl.id = 'dynamic-colors-style';
        document.head.appendChild(customStyleEl);
      }
      
      const classNameSolidBg = `color-solid-bg-hex-${safeColor}`;
      if (!customStyleEl.innerHTML.includes(classNameBg)) {
        customStyleEl.innerHTML += `
          .${classNameBg} { background-color: ${color}1e !important; }
          .${classNameText} { color: ${color} !important; }
          .${classNameBorder} { border-color: ${color} !important; }
          .${classNameSolidBg} { background-color: ${color} !important; }
        `;
      }
      return { bgClass: classNameBg, textClass: classNameText, borderClass: classNameBorder, solidBgClass: classNameSolidBg };
    }

    function initAuditTypesEvents() {
      // 1. Search Input Event
      const searchInput = document.getElementById('search-audit-type-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          auditTypeSearchQuery = e.target.value;
          renderAuditTypesData();
        });
      }

      // 2. Status Select Filter Event
      const statusSelect = document.getElementById('filter-audit-type-status');
      if (statusSelect) {
        statusSelect.addEventListener('change', (e) => {
          auditTypeStatusFilter = e.target.value;
          renderAuditTypesData();
        });
      }

      // 3. "Yeni Denetim Türü" Button Event
      const btnAdd = document.getElementById('btn-add-audit-type');
      if (btnAdd) {
        btnAdd.addEventListener('click', () => {
          if (window.auditTypesGrid) {
            window.auditTypesGrid.insertRow();
          }
        });
      }
    }

    function renderAuditTypesData() {
      const data = getData();
      let list = data.defAuditTypes || [];

      // Sort list by sortIndex first
      list.sort((a, b) => (a.sortIndex || 0) - (b.sortIndex || 0));

      const query = auditTypeSearchQuery.trim().toLowerCase();
      let filtered = list;
      
      if (query) {
        filtered = list.filter(item => 
          (item.tr || '').toLowerCase().includes(query) ||
          (item.en || '').toLowerCase().includes(query) ||
          (item.code || '').toLowerCase().includes(query) ||
          (item.desc || '').toLowerCase().includes(query)
        );
      }

      if (auditTypeStatusFilter !== 'Tümü') {
        filtered = filtered.filter(item => item.status === auditTypeStatusFilter);
      }

      // Select default if none selected or not in pageItems/filtered
      if (filtered.length > 0) {
        const found = filtered.some(x => x.id === selectedAuditTypeId);
        if (!found || selectedAuditTypeId === null) {
          selectedAuditTypeId = filtered[0].id;
        }
      } else {
        selectedAuditTypeId = null;
      }

      // Initialize Grid if not yet created
      if (!window.auditTypesGrid) {
        window.auditTypesGrid = new PremiumGrid({
          containerId: 'audit-types-table-body',
          paginationId: 'audit-types-pagination',
          statsId: 'audit-types-pagination-stats',
          gridType: 'denetim-turleri',
          pageSize: 10,
          columns: [
            {
              key: 'tr',
              label: 'Denetim Türü',
              editable: true,
              required: true,
              render: (val, row) => {
                const colorMeta = registerColorClass(row.color || '#1e6ffd');
                return `
                  <div class="audit-type-row-title-container" style="display: flex; align-items: center; gap: 10px;">
                    <div class="audit-type-row-icon-circle ${colorMeta.bgClass} ${colorMeta.textClass}" style="width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 14px;">
                      <i data-lucide="${row.icon || 'shield'}" style="width: 16px; height: 16px;"></i>
                    </div>
                    <div style="display: flex; flex-direction: column; line-height: 1.3;">
                      <div class="audit-type-row-name" style="font-weight: 600; color: #1e293b;">${row.tr || ''}</div>
                      <div class="audit-type-row-en-name" style="font-size: 11px; color: #64748b;">${row.en || ''}</div>
                    </div>
                  </div>
                `;
              }
            },
            {
              key: 'code',
              label: 'Kod',
              editable: true,
              required: true,
              render: (val) => `<span class="badge badge-code" style="background-color: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; font-weight: 600; padding: 4px 8px; border-radius: 4px;">${val || ''}</span>`
            },
            {
              key: 'desc',
              label: 'Açıklama',
              editable: true,
              render: (val) => `<div class="text-truncate audit-type-row-desc-truncate" title="${val || ''}" style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #475569;">${val || '-'}</div>`
            },
            {
              key: 'defaultDuration',
              label: 'Varsayılan Süre',
              editable: true,
              required: true,
              style: 'text-align: center; font-weight: 600; color: #334155;',
              render: (val) => `${val || 0} Gün`
            },
            {
              key: 'templateCount',
              label: 'Aktif Şablon',
              editable: false,
              defaultValue: 0,
              style: 'text-align: center;',
              render: (val) => `<span class="badge ${val > 0 ? 'badge-success' : 'badge-danger'}" style="padding: 4px 8px; border-radius: 4px; font-weight: 600;">${val || 0}</span>`
            },
            {
              key: 'status',
              label: 'Durum',
              editable: true,
              type: 'select',
              options: ['Aktif', 'Pasif'],
              render: (val) => `<span class="badge ${val === 'Aktif' ? 'badge-success' : 'badge-danger'}" style="padding: 4px 8px; border-radius: 4px; font-weight: 600;">${val}</span>`
            }
          ],
          onSave: (rowData, isNew) => {
            const db = getData();
            if (!rowData.tr || !rowData.tr.trim()) {
              showToast('Lütfen Türkçe Adı alanını doldurunuz.', 'danger');
              window.auditTypesGrid.render();
              return;
            }
            if (!rowData.code || !rowData.code.trim()) {
              showToast('Lütfen Kod alanını doldurunuz.', 'danger');
              window.auditTypesGrid.render();
              return;
            }

            if (isNew) {
              const numericIds = db.defAuditTypes.map(x => Number(x.id)).filter(id => !isNaN(id));
              const newId = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1;
              const minSortIndex = db.defAuditTypes.length > 0 ? Math.min(...db.defAuditTypes.map(x => x.sortIndex || 0)) : 1;
              const isoNow = new Date().toISOString();

              const newItem = {
                id: newId,
                tr: rowData.tr.trim(),
                en: rowData.en || '',
                code: rowData.code.trim().toUpperCase(),
                icon: rowData.icon || 'shield',
                desc: rowData.desc || '',
                defaultDuration: parseInt(rowData.defaultDuration) || 30,
                reportingDuration: 7,
                followupDuration: 14,
                color: rowData.color || '#1e6ffd',
                sortIndex: minSortIndex - 1,
                scope: ['Süreçler'],
                status: rowData.status || 'Aktif',
                templateCount: 0,
                createdAt: isoNow,
                updatedAt: isoNow
              };
              db.defAuditTypes.unshift(newItem);
              selectedAuditTypeId = newId;
              addLogEntry(db, "Denetim Türleri", "Ekleme", `"${newItem.tr}" (${newItem.code}) denetim türü eklendi.`);
              showToast('Yeni denetim türü başarıyla eklendi.', 'success');
            } else {
              const idx = db.defAuditTypes.findIndex(x => x.id === rowData.id);
              if (idx !== -1) {
                const old = db.defAuditTypes[idx];
                db.defAuditTypes[idx] = {
                  ...old,
                  tr: rowData.tr.trim(),
                  code: rowData.code.trim().toUpperCase(),
                  desc: rowData.desc || '',
                  defaultDuration: parseInt(rowData.defaultDuration) || 30,
                  status: rowData.status,
                  updatedAt: new Date().toISOString()
                };
                addLogEntry(db, "Denetim Türleri", "Güncelleme", `"${old.tr}" (${old.code}) denetim türü güncellendi.`);
                showToast('Denetim türü başarıyla güncellendi.', 'success');
              }
            }
            saveData(db);
            renderAuditTypesData();
          },
          onDelete: (id) => {
            const check = window.DbRelations.canDeleteAuditType(id);
            if (!check.allowed) {
              showToast(check.reason, "error");
              window.auditTypesGrid.render();
              return;
            }
            const db = getData();
            const item = db.defAuditTypes.find(x => x.id === id);
            if (item) {
              db.defAuditTypes = db.defAuditTypes.filter(x => x.id !== id);
              if (selectedAuditTypeId === id) {
                selectedAuditTypeId = null;
              }
              addLogEntry(db, "Denetim Türleri", "Silme", `"${item.tr}" (${item.code}) denetim türü silindi.`);
              saveData(db);
              showToast('Denetim türü başarıyla silindi.', 'success');
            }
            renderAuditTypesData();
          },
          onRowClick: (id, row) => {
            selectedAuditTypeId = id;
            window.auditTypesGrid.setSelectedId(id);
            renderAuditTypeDetails(row);
          }
        });
      }

      // Render data grid
      window.auditTypesGrid.setData(filtered);
      window.auditTypesGrid.setSelectedId(selectedAuditTypeId);

      // Render Right Details Panel
      const selectedItem = list.find(x => x.id === selectedAuditTypeId);
      renderAuditTypeDetails(selectedItem);

      // Re-create icons for table content
      lucide.createIcons();
    }

    function renderAuditTypeDetails(item) {
      const detailsCard = document.getElementById('audit-type-details-panel');
      if (!detailsCard) return;

      if (!item) {
        detailsCard.innerHTML = `
          <div class="u-393fc712">
            <i data-lucide="shield-alert" class="u-4796d1b1"></i>
            <p>Seçili denetim türü bulunamadı veya listelenen kayıt yok.</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }

      const colorMeta = registerColorClass(item.color || '#1e6ffd');
      const statusClass = item.status === 'Aktif' ? 'badge-success' : 'badge-danger';
      const parsedCreatedAt = item.createdAt ? new Date(item.createdAt).toLocaleDateString('tr-TR') : '-';
      const parsedUpdatedAt = item.updatedAt ? new Date(item.updatedAt).toLocaleDateString('tr-TR') : '-';

      // Generates scope checkboxes checked states
      const scopeSurecChecked = (item.scope || []).includes('Süreçler') ? 'checked' : '';
      const scopeDeptChecked = (item.scope || []).includes('Departmanlar') ? 'checked' : '';
      const scopeLocChecked = (item.scope || []).includes('Lokasyonlar') ? 'checked' : '';

      detailsCard.innerHTML = `
        <h2 class="details-panel-title">Seçili Denetim Türü</h2>
        <div class="details-header-card">
          <div class="details-panel-title-row">
            <div class="details-type-icon-wrapper ${colorMeta.bgClass} ${colorMeta.textClass}">
              <i data-lucide="${item.icon || 'shield'}"></i>
            </div>
            <div class="details-type-name-group">
              <div class="details-type-title-row">
                <h3 class="details-type-title">${item.tr}</h3>
                <span class="badge ${statusClass}">${item.status}</span>
              </div>
              <div class="details-card-meta-list">
                <div class="details-card-meta-item">Kod: <strong>${item.code}</strong></div>
                <div class="details-card-meta-item">Oluşturulma: <strong>${parsedCreatedAt}</strong></div>
                <div class="details-card-meta-item">Güncellenme: <strong>${parsedUpdatedAt}</strong></div>
              </div>
            </div>
          </div>
        </div>

        <div class="details-tabs-container">
          <button class="details-tab-btn ${activeDetailTab === 'genel' ? 'active' : ''}" data-detail-tab="genel">Genel Bilgiler</button>
          <button class="details-tab-btn ${activeDetailTab === 'alanlar' ? 'active' : ''}" data-detail-tab="alanlar">Alanlar</button>
          <button class="details-tab-btn ${activeDetailTab === 'sablonlar' ? 'active' : ''}" data-detail-tab="sablonlar">İlişkili Şablonlar</button>
          <button class="details-tab-btn ${activeDetailTab === 'ayarlar' ? 'active' : ''}" data-detail-tab="ayarlar">Ayarlar</button>
        </div>

        <div class="details-content-container">
          <!-- Genel Tab Content -->
          <div class="details-tab-content ${activeDetailTab === 'genel' ? 'active' : ''}" id="details-tab-content-genel">
            <div class="details-form-group">
              <label class="details-label">Türkçe Adı</label>
              <input type="text" class="details-input details-edit-tr" value="${item.tr}" placeholder="Türkçe Adı" required />
            </div>
            <div class="details-form-group">
              <label class="details-label">İngilizce Adı</label>
              <input type="text" class="details-input details-edit-en" value="${item.en || ''}" placeholder="İngilizce Adı" />
            </div>
            <div class="details-form-group">
              <label class="details-label">Açıklama</label>
              <textarea class="details-textarea details-edit-desc" placeholder="Açıklama belirtilmemiş.">${item.desc || ''}</textarea>
            </div>
            <div class="details-grid-3">
              <div class="details-form-group">
                <label class="details-label" title="Denetim Cevaplama Süresi">Varsayılan Süre (Gün)</label>
                <input type="number" class="details-input details-edit-duration" value="${item.defaultDuration}" min="1" required />
              </div>
              <div class="details-form-group">
                <label class="details-label" title="Rapor Gönderme Süresi">Raporlama S. (Gün)</label>
                <input type="number" class="details-input details-edit-reporting" value="${item.reportingDuration || 7}" min="1" required />
              </div>
              <div class="details-form-group">
                <label class="details-label" title="Uygunsuzluk Takip Süresi">Takip Süresi (Gün)</label>
                <input type="number" class="details-input details-edit-followup" value="${item.followupDuration || 14}" min="1" required />
              </div>
            </div>
            <div class="details-grid-2">
              <div class="details-form-group">
                <label class="details-label">Sistem Rengi</label>
                <div class="details-color-indicator-row">
                  <input type="color" class="details-color-picker-input" value="${item.color || '#1e6ffd'}" />
                  <input type="text" class="details-input details-edit-color" value="${(item.color || '#1e6ffd').toUpperCase()}" placeholder="#HEX" />
                </div>
              </div>
              <div class="details-form-group">
                <label class="details-label">Sıralama Önceliği</label>
                <input type="number" class="details-input details-edit-sort" value="${item.sortIndex || 1}" min="1" required />
              </div>
            </div>
            <div class="details-form-group">
              <label class="details-label">İkon Seçimi</label>
              <div class="details-icon-grid">
                ${['shield', 'check-square', 'file-text', 'users', 'activity', 'clipboard', 'database', 'settings', 'alert-circle', 'help-circle', 'globe', 'briefcase', 'award', 'book-open', 'bar-chart-2', 'check-circle', 'alert-triangle', 'shield-alert', 'file-check', 'calendar'].map(iconName => `
                  <div class="details-icon-option ${item.icon === iconName ? 'active' : ''}" data-icon="${iconName}">
                    <i data-lucide="${iconName}"></i>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Alanlar Tab Content -->
          <div class="details-tab-content ${activeDetailTab === 'alanlar' ? 'active' : ''}" id="details-tab-content-alanlar">
            <div class="details-form-group">
              <label class="details-label">Kullanılacak Soru Veri Alanları</label>
              <div class="details-fields-list">
                <div class="details-field-item">
                  <div class="field-item-info">
                    <span class="field-item-name">Soru / Madde Metni</span>
                    <span class="field-item-type">Tip: Çok Satırlı Metin</span>
                  </div>
                  <span class="badge badge-system">Sistem</span>
                </div>
                <div class="details-field-item">
                  <div class="field-item-info">
                    <span class="field-item-name">Kriter Puanlama Skalası</span>
                    <span class="field-item-type">Tip: Çoktan Seçmeli List</span>
                  </div>
                  <span class="badge badge-system">Sistem</span>
                </div>
                <div class="details-field-item">
                  <div class="field-item-info">
                    <span class="field-item-name">Bulgu ve Objektif Kanıtlar</span>
                    <span class="field-item-type">Tip: Metin & Fotoğraf</span>
                  </div>
                  <span class="badge badge-system">Sistem</span>
                </div>
                <div class="details-field-item">
                  <div class="field-item-info">
                    <span class="field-item-name">İlişkili Standart Maddesi</span>
                    <span class="field-item-type">Tip: Tekli Seçim listesi</span>
                  </div>
                  <span class="badge badge-custom">Özel</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Şablonlar Tab Content -->
          <div class="details-tab-content ${activeDetailTab === 'sablonlar' ? 'active' : ''}" id="details-tab-content-sablonlar">
            <div class="details-form-group">
              <label class="details-label">İlişkili Soru Formu Şablonları</label>
              <div class="details-templates-list">
                ${generateMockTemplatesHtml(item)}
              </div>
            </div>
          </div>

          <!-- Ayarlar Tab Content -->
          <div class="details-tab-content ${activeDetailTab === 'ayarlar' ? 'active' : ''}" id="details-tab-content-ayarlar">
            <div class="details-form-group">
              <label class="details-label">Denetim Kapsam Alanları</label>
              <div class="details-checkbox-group">
                <label class="details-checkbox-label">
                  <input type="checkbox" class="details-edit-scope-surec" ${scopeSurecChecked}>
                  Süreç ve Operasyon Bazlı
                </label>
                <label class="details-checkbox-label">
                  <input type="checkbox" class="details-edit-scope-dept" ${scopeDeptChecked}>
                  Departman / Birim Bazlı
                </label>
                <label class="details-checkbox-label">
                  <input type="checkbox" class="details-edit-scope-loc" ${scopeLocChecked}>
                  Lokasyon / Tesis Bazlı
                </label>
              </div>
            </div>
            
            <div class="details-advanced-settings">
              <div class="advanced-setting-item">
                <div class="advanced-setting-info">
                  <span class="advanced-setting-title">Otomatik Uyarı Gönder</span>
                  <span class="advanced-setting-desc">Planlama tarihi yaklaştığında tedarikçiye e-posta gönderir.</span>
                </div>
                <label class="details-checkbox-label u-1386d503"><input type="checkbox" checked class="u-88eb88e9"></label>
              </div>
              <div class="advanced-setting-item">
                <div class="advanced-setting-info">
                  <span class="advanced-setting-title">CAPA Sürecini Zorunlu Kıl</span>
                  <span class="advanced-setting-desc">Kritik bulgularda düzeltici aksiyon başlatılmasını şart koşar.</span>
                </div>
                <label class="details-checkbox-label u-1386d503"><input type="checkbox" checked class="u-88eb88e9"></label>
              </div>
            </div>
          </div>
        </div>

        <div class="details-actions">
          <button class="btn btn-primary" id="btn-save-audit-type-details">
            <i data-lucide="save"></i>
            <span>Kaydet</span>
          </button>
          <button class="btn-danger-outline" id="btn-toggle-audit-type-status">
            <span>${item.status === 'Aktif' ? 'Pasif Hale Getir' : 'Aktif Hale Getir'}</span>
          </button>
        </div>
      `;

      // Set events on details tab buttons again just in case
      const detailTabButtons = detailsCard.querySelectorAll('.details-tab-btn');
      detailTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          activeDetailTab = btn.getAttribute('data-detail-tab');
          detailTabButtons.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          
          const tabContents = detailsCard.querySelectorAll('.details-tab-content');
          tabContents.forEach(content => {
            if (content.getAttribute('id') === `details-tab-content-${activeDetailTab}`) {
              content.classList.add('active');
            } else {
              content.classList.remove('active');
            }
          });
        });
      });

      // Color Sync
      const colorPicker = detailsCard.querySelector('.details-color-picker-input');
      const colorText = detailsCard.querySelector('.details-edit-color');
      if (colorPicker && colorText) {
        colorPicker.addEventListener('input', (e) => {
          colorText.value = e.target.value.toUpperCase();
        });
        colorText.addEventListener('input', (e) => {
          let val = e.target.value;
          if (!val.startsWith('#')) val = '#' + val;
          if (/^#[0-9A-F]{6}$/i.test(val)) {
            colorPicker.value = val;
          }
        });
      }

      // Icon Selector Grid Click event
      const iconOptions = detailsCard.querySelectorAll('.details-icon-option');
      iconOptions.forEach(opt => {
        opt.addEventListener('click', () => {
          iconOptions.forEach(o => o.classList.remove('active'));
          opt.classList.add('active');
        });
      });

      // Save Details Action
      const btnSaveDetails = document.getElementById('btn-save-audit-type-details');
      if (btnSaveDetails) {
        btnSaveDetails.addEventListener('click', () => {
          const db = getData();
          const targetIndex = db.defAuditTypes.findIndex(x => x.id === item.id);
          if (targetIndex === -1) {
            showToast('Kayıt bulunamadı.', 'error');
            return;
          }

          // Get values
          const trVal = detailsCard.querySelector('.details-edit-tr')?.value.trim();
          if (!trVal) {
            showToast('Lütfen Türkçe Adı alanını doldurun.', 'error');
            return;
          }

          const enVal = detailsCard.querySelector('.details-edit-en')?.value.trim() || '';
          const descVal = detailsCard.querySelector('.details-edit-desc')?.value.trim() || '';
          const durationVal = parseInt(detailsCard.querySelector('.details-edit-duration')?.value) || 5;
          const reportingVal = parseInt(detailsCard.querySelector('.details-edit-reporting')?.value) || 7;
          const followupVal = parseInt(detailsCard.querySelector('.details-edit-followup')?.value) || 14;
          const colorVal = detailsCard.querySelector('.details-edit-color')?.value.trim() || '#1e6ffd';
          const sortVal = parseInt(detailsCard.querySelector('.details-edit-sort')?.value) || 1;

          // Find active icon
          const activeIconOpt = detailsCard.querySelector('.details-icon-option.active');
          const iconVal = activeIconOpt ? activeIconOpt.getAttribute('data-icon') : (item.icon || 'shield');

          // Read scopes
          const scope = [];
          if (detailsCard.querySelector('.details-edit-scope-surec')?.checked) scope.push('Süreçler');
          if (detailsCard.querySelector('.details-edit-scope-dept')?.checked) scope.push('Departmanlar');
          if (detailsCard.querySelector('.details-edit-scope-loc')?.checked) scope.push('Lokasyonlar');

          // Update DB entry
          db.defAuditTypes[targetIndex] = {
            ...db.defAuditTypes[targetIndex],
            tr: trVal,
            en: enVal,
            desc: descVal,
            defaultDuration: durationVal,
            reportingDuration: reportingVal,
            followupDuration: followupVal,
            color: colorVal,
            sortIndex: sortVal,
            icon: iconVal,
            scope: scope,
            updatedAt: new Date().toISOString()
          };

          // Save and notify
          saveData(db);
          showToast('Kaydedildi', 'success');

          // Refresh the UI/list
          renderAuditTypesData();
        });
      }

      // Status toggle action
      const btnToggleStatus = document.getElementById('btn-toggle-audit-type-status');
      if (btnToggleStatus) {
        btnToggleStatus.addEventListener('click', () => {
          toggleAuditTypeStatus(item.id);
        });
      }

      lucide.createIcons();
    }

    function generateMockTemplatesHtml(item) {
      const code = item.code || 'AUD';
      const name = item.tr || 'Denetim';
      
      const count = item.templateCount || 0;
      if (count === 0) {
        return `
          <div class="u-2a443492">
            Bu denetim türüne ait aktif soru listesi şablonu bulunmamaktadır.
          </div>
        `;
      }
      
      const templates = [
        { code: `${code}-01`, name: `${name} Soru Formu Şablonu (Genel)`, ver: "v2.1", date: "12.01.2026", status: "Aktif" },
        { code: `${code}-02`, name: `${name} Detaylı Kontrol Listesi`, ver: "v1.0", date: "05.02.2026", status: "Aktif" },
        { code: `${code}-03`, name: `${name} Hızlı Kontrol Listesi`, ver: "v1.4", date: "20.03.2026", status: "Pasif" }
      ];
      
      return templates.slice(0, count).map(tpl => `
        <div class="details-template-item">
          <div class="template-item-info">
            <span class="template-item-name">${tpl.name}</span>
            <span class="template-item-meta">${tpl.code} • Versiyon: ${tpl.ver} • ${tpl.date}</span>
          </div>
          <span class="badge ${tpl.status === 'Aktif' ? 'badge-active-tpl' : 'badge-danger'}">${tpl.status}</span>
        </div>
      `).join('');
    }

    function toggleAuditTypeStatus(id) {
      const data = getData();
      const item = data.defAuditTypes.find(x => x.id === id);
      if (!item) return;

      const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
      const isoNow = new Date().toISOString();
      item.status = item.status === 'Aktif' ? 'Pasif' : 'Aktif';
      item.updatedAt = isoNow;

      addLogEntry(data, "Denetim Türleri", "Güncelleme", `"${item.tr}" (${item.code}) denetim türü durumu "${item.status}" olarak güncellendi.`);

      saveData(data);
      showToast(`Denetim türü durumu "${item.status}" olarak güncellendi.`, 'success');
      renderAuditTypesData();
    }

    function cloneAuditType(id) {
      const data = getData();
      const item = data.defAuditTypes.find(x => x.id === id);
      if (!item) return;

      const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
      const isoNow = new Date().toISOString();
      const numericIds = data.defAuditTypes.map(x => Number(x.id)).filter(id => !isNaN(id));
      const newId = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1;
      const cloned = {
        ...JSON.parse(JSON.stringify(item)),
        id: newId,
        tr: `${item.tr} - Kopya`,
        en: item.en ? `${item.en} - Copy` : '',
        code: `${item.code}K`,
        sortIndex: (item.sortIndex || 0) + 1,
        createdAt: isoNow,
        updatedAt: isoNow
      };

      data.defAuditTypes.push(cloned);
      selectedAuditTypeId = newId;

      addLogEntry(data, "Denetim Türleri", "Kopyalama", `"${item.tr}" denetim türü kopyalanarak "${cloned.tr}" oluşturuldu.`);

      saveData(data);
      showToast('Denetim türü başarıyla kopyalandı.', 'success');
      renderAuditTypesData();
    }

    function deleteAuditType(id) {
      const check = window.DbRelations.canDeleteAuditType(id);
      if (!check.allowed) {
        showToast(check.reason, "error");
        return;
      }
      const data = getData();
      const item = data.defAuditTypes.find(x => x.id === id);
      if (!item) return;

      const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
      data.defAuditTypes = data.defAuditTypes.filter(x => x.id !== id);
      
      if (selectedAuditTypeId === id) {
        selectedAuditTypeId = null;
      }

      addLogEntry(data, "Denetim Türleri", "Silme", `"${item.tr}" (${item.code}) denetim türü silindi.`);

      saveData(data);
      showToast('Denetim türü başarıyla silindi.', 'success');
      renderAuditTypesData();
    }

    let orgFormMode = null; // 'add', 'edit', null
    let orgFormParent = '';
    let orgFormId = null;

    function renderDepartmanlarData() {
      const data = getData();
      const departments = data.departments || [];
      const users = data.kullanicilar || [];

      // 1. Render Summary Stats (Top/Right Panel)
      const totalUnits = departments.length;
      const activeUnits = departments.filter(d => d.status === 'Aktif').length;
      const passiveUnits = departments.filter(d => d.status === 'Pasif').length;
      const totalEmployees = users.length;

      const totalUnitsEl = document.getElementById('summary-total-units');
      const activeUnitsEl = document.getElementById('summary-active-units');
      const passiveUnitsEl = document.getElementById('summary-passive-units');
      const totalEmployeesEl = document.getElementById('summary-total-employees');

      if (totalUnitsEl) totalUnitsEl.textContent = totalUnits;
      if (activeUnitsEl) activeUnitsEl.textContent = activeUnits;
      if (passiveUnitsEl) passiveUnitsEl.textContent = passiveUnits;
      if (totalEmployeesEl) totalEmployeesEl.textContent = totalEmployees;

      // 2. Default selectedDepartmentId if null
      if (selectedDepartmentId === null && departments.length > 0) {
        selectedDepartmentId = departments[0].id;
      } else if (selectedDepartmentId !== null) {
        const exists = departments.some(d => String(d.id) === String(selectedDepartmentId));
        if (!exists) {
          selectedDepartmentId = departments.length > 0 ? departments[0].id : null;
        }
      }

      // 3. Render Tree (Left Panel)
      renderOrgTree(departments);

      // 4. Render Details Panel (Center Panel)
      renderOrgDetails(departments, users);
    }

    function renderOrgTree(departments) {
      const container = document.getElementById('org-tree-container');
      if (!container) return;

      const getChildren = (parentName) => {
        return departments.filter(d => d.parent === parentName);
      };

      const deptNames = departments.map(d => d.name);
      const rootDepts = departments.filter(d => !d.parent || d.parent === '-' || !deptNames.includes(d.parent));

      const query = departmentSearchQuery.trim().toLowerCase();

      // Visibility checkers
      const matchesQuery = (d) => {
        if (!query) return true;
        return (d.name || '').toLowerCase().includes(query) || (d.code || '').toLowerCase().includes(query);
      };

      const nodeOrDescendantMatches = (d) => {
        if (matchesQuery(d)) return true;
        const children = getChildren(d.name);
        return children.some(child => nodeOrDescendantMatches(child));
      };

      const hasMatchingAncestor = (d) => {
        let parentName = d.parent;
        while (parentName && parentName !== "-") {
          const parentNode = departments.find(node => node.name === parentName);
          if (!parentNode) break;
          if (matchesQuery(parentNode)) return true;
          parentName = parentNode.parent;
        }
        return false;
      };

      const isVisible = (d) => {
        if (!query) return true;
        return nodeOrDescendantMatches(d) || hasMatchingAncestor(d);
      };

      const buildNodeHtml = (dept, level = 0) => {
        if (!isVisible(dept)) return '';

        const children = getChildren(dept.name).filter(isVisible);
        const hasChildren = children.length > 0;
        
        if (query && nodeOrDescendantMatches(dept)) {
          expandedDepts[dept.name] = true;
        } else if (expandedDepts[dept.name] === undefined) {
          expandedDepts[dept.name] = true; // default expanded
        }

        const isExpanded = expandedDepts[dept.name];
        const isSelected = selectedDepartmentId !== null && String(dept.id) === String(selectedDepartmentId);

        const indentClass = `indent-${Math.min(level, 3)}`;

        // Sibling movement availability checks
        const siblingList = (!dept.parent || dept.parent === '-' || !deptNames.includes(dept.parent))
          ? rootDepts
          : departments.filter(d => d.parent === dept.parent);
        const siblingIndex = siblingList.findIndex(d => String(d.id) === String(dept.id));
        const canMoveUp = siblingIndex > 0;
        const canMoveDown = siblingIndex >= 0 && siblingIndex < siblingList.length - 1;

        let html = `
          <div class="org-tree-node-wrapper">
            <div class="org-tree-item ${isSelected ? 'selected' : ''} ${indentClass}" 
                 onclick="window.selectDepartment('${dept.id}', event)">
              <span class="tree-arrow ${!isExpanded ? 'collapsed' : ''}" onclick="window.toggleNodeExpand('${dept.name.replace(/'/g, "\\'")}', event)">
                ${hasChildren ? `<i data-lucide="chevron-down"></i>` : ''}
              </span>
              <i data-lucide="${hasChildren ? 'network' : 'folder'}" class="tree-icon"></i>
              <span class="tree-label">${dept.name}</span>
              <span class="tree-code">${dept.code}</span>
              <div class="tree-sort-buttons">
                <button class="tree-sort-btn" ${!canMoveUp ? 'disabled' : ''} onclick="window.moveDepartment('${dept.id}', 'up', event)" title="Yukarı Taşı">
                  <i data-lucide="chevron-up"></i>
                </button>
                <button class="tree-sort-btn" ${!canMoveDown ? 'disabled' : ''} onclick="window.moveDepartment('${dept.id}', 'down', event)" title="Aşağı Taşı">
                  <i data-lucide="chevron-down"></i>
                </button>
              </div>
            </div>
            ${hasChildren && isExpanded ? `
              <div class="org-tree-children">
                ${children.map(child => buildNodeHtml(child, level + 1)).join('')}
              </div>
            ` : ''}
          </div>
        `;
        return html;
      };

      if (departments.length === 0) {
        container.innerHTML = `
          <div class="org-empty-tree-cta">
            <i data-lucide="network"></i>
            <p>Sistemde henüz kayıtlı birim bulunmamaktadır.</p>
            <button class="btn btn-primary btn-sm" onclick="window.openAddDepartmentModal()">
              <i data-lucide="plus"></i> İlk Birimi Oluştur
            </button>
          </div>
        `;
        lucide.createIcons();
        return;
      }

      const visibleRoots = rootDepts.filter(isVisible);
      if (visibleRoots.length === 0 && query) {
        container.innerHTML = `<div class="org-empty-state-tree">Aramaya uygun birim bulunamadı.</div>`;
        return;
      }

      container.innerHTML = visibleRoots.map(root => buildNodeHtml(root, 0)).join('');
      lucide.createIcons();
    }

    // Move department up or down among siblings
    window.moveDepartment = (id, direction, event) => {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      const data = getData();
      const departments = data.departments || [];
      const deptIndex = departments.findIndex(d => String(d.id) === String(id));
      if (deptIndex === -1) return;

      const dept = departments[deptIndex];

      // Find siblings (roots or nodes sharing same parent)
      const deptNames = departments.map(d => d.name);
      const isRoot = !dept.parent || dept.parent === '-' || !deptNames.includes(dept.parent);

      const siblings = isRoot
        ? departments.filter(d => !d.parent || d.parent === '-' || !deptNames.includes(d.parent))
        : departments.filter(d => d.parent === dept.parent);

      const siblingIndex = siblings.findIndex(d => String(d.id) === String(id));
      if (siblingIndex === -1) return;

      let targetSibling = null;
      if (direction === 'up' && siblingIndex > 0) {
        targetSibling = siblings[siblingIndex - 1];
      } else if (direction === 'down' && siblingIndex < siblings.length - 1) {
        targetSibling = siblings[siblingIndex + 1];
      }

      if (targetSibling) {
        const targetGlobalIndex = departments.findIndex(d => String(d.id) === String(targetSibling.id));
        if (targetGlobalIndex !== -1) {
          // Swap the elements in the global array
          const temp = departments[deptIndex];
          departments[deptIndex] = departments[targetGlobalIndex];
          departments[targetGlobalIndex] = temp;

          addLogEntry(data, "Departmanlar", "Güncelleme", `"${dept.name}" departmanı ${direction === 'up' ? 'yukarı' : 'aşağı'} taşındı.`);
          saveData(data);
          renderDepartmanlarData();
          showToast(`"${dept.name}" departmanı ${direction === 'up' ? 'yukarı' : 'aşağı'} taşındı.`, 'success');
        }
      }
    };

    function renderOrgDetails(departments, users) {
      const container = document.getElementById('org-details-column');
      if (!container) return;

      const data = getData();

      if (orgFormMode !== null) {
        const isEdit = orgFormMode === 'edit';
        const formDept = isEdit ? departments.find(d => String(d.id) === String(orgFormId)) : null;

        container.innerHTML = `
          <div class="org-card org-details-banner org-details-banner-layout">
            <div class="org-details-banner-left">
              <div class="org-details-banner-icon-wrapper">
                <i data-lucide="${isEdit ? 'edit-3' : 'plus'}"></i>
              </div>
              <div class="org-details-banner-info">
                <div class="org-details-banner-title-row">
                  <h2>${isEdit ? 'Birimi Düzenle' : (orgFormParent ? 'Alt Birim Ekle' : 'Yeni Birim Ekle')}</h2>
                </div>
                <div class="org-details-banner-metadata">
                  <span>${isEdit ? 'Seçili birimin detaylarını güncelleyin.' : 'Sisteme yeni bir organizasyon birimi tanımlayın.'}</span>
                </div>
              </div>
            </div>
          </div>
          <div class="org-card">
            <form id="org-details-edit-form" onsubmit="window.saveOrgForm(event)" class="org-form-container">
              <div class="org-form-row">
                <label class="org-form-label">Birim Adı <span class="org-required">*</span></label>
                <div class="org-form-value">
                  <input type="text" id="department-name" class="risk-input org-form-input-full" placeholder="Örn: Bilgi Teknolojileri" value="${isEdit && formDept ? formDept.name : ''}" required />
                </div>
              </div>
              <div class="org-form-row">
                <label class="org-form-label">Birim Kodu <span class="org-required">*</span></label>
                <div class="org-form-value">
                  <input type="text" id="department-code" class="risk-input org-form-input-full" placeholder="Örn: BT" value="${isEdit && formDept ? formDept.code : ''}" required />
                </div>
              </div>
              <div class="org-form-row">
                <label class="org-form-label">Üst Birim</label>
                <div class="org-form-value">
                  <div class="org-searchable-select" id="parent-searchable-select">
                    <div class="org-searchable-trigger" id="parent-select-trigger" onclick="window.toggleParentDropdown(event)">
                      <span class="org-searchable-trigger-text" id="parent-select-display">Yok (Ana Departman)</span>
                      <i data-lucide="chevron-down" class="org-searchable-trigger-icon" id="parent-select-chevron"></i>
                    </div>
                    <div class="org-searchable-dropdown" id="parent-select-dropdown">
                      <div class="org-searchable-search-wrap">
                        <i data-lucide="search" class="org-searchable-search-icon"></i>
                        <input type="text" class="org-searchable-search-input" id="parent-select-search" placeholder="Ara..." oninput="window.filterParentOptions(this.value)" onclick="event.stopPropagation()" />
                      </div>
                      <ul class="org-searchable-list" id="parent-select-list">
                        <!-- Will be populated via populateParentDropdown -->
                      </ul>
                    </div>
                    <input type="hidden" id="department-parent" />
                  </div>
                </div>
              </div>
              <div class="org-form-row">
                <label class="org-form-label">Açıklama</label>
                <div class="org-form-value">
                  <textarea id="department-description" class="risk-textarea org-form-textarea-full" placeholder="Birim görev tanımı ve kapsamı...">${isEdit && formDept ? (formDept.desc || '') : ''}</textarea>
                </div>
              </div>
              <div class="org-form-row">
                <label class="org-form-label">Durum <span class="org-required">*</span></label>
                <div class="org-form-value">
                  <div class="org-form-select-wrapper">
                    <select class="risk-select org-form-input-full" id="department-status" required>
                      <option value="Aktif" ${(isEdit && formDept && formDept.status === 'Aktif') || !isEdit ? 'selected' : ''}>Aktif</option>
                      <option value="Pasif" ${isEdit && formDept && formDept.status === 'Pasif' ? 'selected' : ''}>Pasif</option>
                    </select>
                    <i data-lucide="chevron-down" class="org-form-select-icon"></i>
                  </div>
                </div>
              </div>
              <div class="org-form-actions">
                <button type="button" class="btn btn-secondary" onclick="window.closeOrgForm()">İptal</button>
                <button type="submit" class="btn btn-primary">Kaydet</button>
              </div>
            </form>
          </div>
        `;

        window.populateParentDropdown(isEdit ? orgFormId : null, orgFormParent || (isEdit && formDept ? formDept.parent : ''));
        lucide.createIcons();
        return;
      }

      const dept = departments.find(d => String(d.id) === String(selectedDepartmentId));
      if (!dept) {
        container.innerHTML = `
          <div class="org-card org-empty-state-detail">
            <i data-lucide="network" class="org-empty-state-detail-icon"></i>
            <h3 class="org-empty-state-detail-title">Birim Seçilmedi</h3>
            <p class="org-empty-state-detail-desc">Detaylarını görüntülemek için sol taraftaki ağaçtan bir birim seçin veya yeni bir birim ekleyin.</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }

      // Dynamic sub-units & actual + dynamic employees helper
      const getChildren = (parentName) => {
        return departments.filter(d => d.parent === parentName);
      };
      const subUnits = getChildren(dept.name);

      // People List & fallback statistics
      let deptEmployees = users.filter(u => u.department === dept.name);
      if (deptEmployees.length === 0) {
        deptEmployees = [
          { id: 9901, name: "Kemal Yurtseven", email: "kemal.yurtseven@abc.com.tr", role: "Yönetici", department: dept.name, status: "Aktif", phone: "0532 111 2233", title: "Birim Yöneticisi", avatarColor: "color-1" },
          { id: 9902, name: "Selin Çelik", email: "selin.celik@abc.com.tr", role: "Uzman", department: dept.name, status: "Aktif", phone: "0533 444 5566", title: "Kıdemli Kalite Uzmanı", avatarColor: "color-3" },
          { id: 9903, name: "Murat Demirbaş", email: "murat.demirbas@abc.com.tr", role: "Uzman", department: dept.name, status: "Aktif", phone: "0542 777 8899", title: "Süreç Geliştirme Uzmanı", avatarColor: "color-5" },
          { id: 9904, name: "Ece Yılmaz", email: "ece.yilmaz@abc.com.tr", role: "Destek Uzmanı", department: dept.name, status: "Pasif", phone: "0555 999 0011", title: "Birim Asistanı", avatarColor: "color-7" }
        ];
      } else {
        deptEmployees.forEach((u, i) => {
          if (!u.phone) u.phone = `0532 987 654${i}`;
          if (!u.title) u.title = u.role === "Yönetici" ? "Birim Yöneticisi" : (u.role === "Denetçi" ? "Kalite Denetçisi" : "Uzman");
        });
      }

      // Unit Relations & fallback
      let relations = (data.orgRelations || []).filter(r => r.departmentId === dept.id || r.departmentId === Number(dept.id));
      if (relations.length === 0) {
        relations = [
          { id: 8801, departmentId: dept.id, relDeptName: 'Yönetim', type: 'Üst Birim', desc: 'Stratejik planlama ve hiyerarşik koordinasyon.', level: 'Kritik', date: '01.01.2024' },
          { id: 8802, departmentId: dept.id, relDeptName: 'Kalite', type: 'Fonksiyonel İlişki', desc: 'Prosedür onayları ve standartlara uyum denetimleri.', level: 'Birincil', date: '15.02.2024' },
          { id: 8803, departmentId: dept.id, relDeptName: 'Bilgi Teknolojileri', type: 'Bilgilendirme / Destek', desc: 'Süreç yönetimi dijital yazılım altyapı desteği.', level: 'İkincil', date: '10.03.2024' }
        ];
      }

      // Tasks & fallback
      let tasks = (data.orgTasks || []).filter(t => t.departmentId === dept.id || t.departmentId === Number(dept.id));
      if (tasks.length === 0) {
        tasks = [
          { id: 7701, departmentId: dept.id, seq: 1, title: `${dept.name} Operasyonel Yönetimi`, desc: `${dept.name} biriminin günlük operasyonlarının yönetilmesi ve KPI takibi.`, standard: 'ISO 9001 - Operasyon', lastUpdate: '20.05.2026', lastUser: 'Sistem Yöneticisi' },
          { id: 7702, departmentId: dept.id, seq: 2, title: 'Raporlama ve Analiz', desc: 'Birim performans göstergelerinin periyodik olarak analiz edilmesi ve üst yönetime sunulması.', standard: 'ISO 9001 - Performans Değerlendirme', lastUpdate: '22.05.2026', lastUser: 'Sistem Yöneticisi' },
          { id: 7703, departmentId: dept.id, seq: 3, title: 'Dokümantasyon Revizyonları', desc: 'Birim sorumluluğundaki tüm prosedür, talimat ve formların güncelliğinin takibi.', standard: 'ISO 9001 - Sürekli İyileştirme', lastUpdate: '25.05.2026', lastUser: 'Sistem Yöneticisi' }
        ];
      }
      tasks.sort((a, b) => a.seq - b.seq);

      // Documents & fallback
      let docs = (data.orgDocs || []).filter(d => d.departmentId === dept.id || d.departmentId === Number(dept.id));
      if (docs.length === 0) {
        docs = [
          { id: 6601, departmentId: dept.id, name: `${dept.name} Çalışma ve Görev Yönergesi`, code: `POL-${dept.code}-001`, type: 'Politika', version: 'v1.0', publishDate: '01.01.2025', revDate: '-', status: 'Yürürlükte', fileType: 'pdf' },
          { id: 6602, departmentId: dept.id, name: `${dept.name} Süreç Prosedürü`, code: `PR-${dept.code}-002`, type: 'Prosedür', version: 'v2.1', publishDate: '15.02.2025', revDate: '10.05.2026', status: 'Yürürlükte', fileType: 'word' },
          { id: 6603, departmentId: dept.id, name: `${dept.name} Görev Tanımları Formu`, code: `FR-${dept.code}-005`, type: 'Form', version: 'v1.2', publishDate: '10.03.2025', revDate: '12.05.2026', status: 'Yürürlükte', fileType: 'excel' },
          { id: 6604, departmentId: dept.id, name: `${dept.name} Personel Uyum Planı`, code: `PL-${dept.code}-008`, type: 'Plan', version: 'v1.0', publishDate: '20.05.2026', revDate: '-', status: 'Taslak', fileType: 'pdf' }
        ];
      }

      // History & fallback
      let history = (data.orgHistory || []).filter(h => h.departmentId === dept.id || h.departmentId === Number(dept.id));
      if (history.length === 0) {
        history = [
          { id: 5501, departmentId: dept.id, date: '25.05.2026 10:15', type: 'Oluşturma', desc: `"${dept.name}" birimi temel kayıt kartı oluşturuldu.`, user: 'Sistem Yöneticisi', userTitle: 'Yönetici', oldVal: '-', newVal: dept.name },
          { id: 5502, departmentId: dept.id, date: '26.05.2026 14:30', type: 'Güncelleme', desc: `Birim kodu "${dept.code}" olarak güncellendi.`, user: 'Sistem Yöneticisi', userTitle: 'Yönetici', oldVal: '-', newVal: dept.code }
        ];
      }
      history.sort((a, b) => b.date.localeCompare(a.date));

      let bannerHtml = `
        <div class="org-card org-details-banner org-details-banner-layout">
          <div class="org-details-banner-left">
            <div class="org-details-banner-icon-wrapper ${dept.status === 'Pasif' ? 'pasif' : ''}">
              <i data-lucide="${subUnits.length > 0 ? 'network' : 'folder'}"></i>
            </div>
            <div class="org-details-banner-info">
              <div class="org-details-banner-title-row">
                <h2>${dept.name}</h2>
                <span class="badge ${dept.status === 'Aktif' ? 'badge-success' : 'badge-danger'}">${dept.status}</span>
              </div>
              <div class="org-details-banner-metadata">
                <span><strong>Birim Kodu:</strong> ${dept.code}</span>
                <span><strong>Üst Birim:</strong> ${dept.parent && dept.parent !== '-' ? dept.parent : 'Yok (Ana Birim)'}</span>
              </div>
            </div>
          </div>
          <div class="org-details-banner-actions">
            <button class="btn btn-outline" onclick="window.openEditDepartmentModal(${dept.id})">
              <i data-lucide="edit-3" class="org-btn-icon"></i> Düzenle
            </button>
            <button class="btn btn-primary" onclick="window.openAddSubUnitModal('${dept.name.replace(/'/g, "\\'")}')">
              <i data-lucide="plus" class="org-btn-icon"></i> Alt Birim Ekle
            </button>
          </div>
        </div>
      `;

      let tabContentHtml = '';

      if (orgDetailActiveTab === 'genel') {
        tabContentHtml = `
          <div class="org-details-general-grid">
            <div class="org-details-info-table-card">
              <div class="org-details-card-header">
                <i data-lucide="info" class="org-details-header-icon"></i>
                <span>Temel Bilgiler & Kurumsal Detaylar</span>
              </div>
              <div class="org-details-info-table-modern">
                <div class="org-details-info-row-modern">
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Birim Adı</div>
                    <div class="org-details-info-value-modern">${dept.name}</div>
                  </div>
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Durum</div>
                    <div class="org-details-info-value-modern">
                      <span class="org-status-badge ${dept.status === 'Aktif' ? 'aktif' : 'pasif'}">${dept.status}</span>
                    </div>
                  </div>
                </div>

                <div class="org-details-info-row-modern">
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Birim Kodu</div>
                    <div class="org-details-info-value-modern">
                      <span class="org-code-badge">${dept.code}</span>
                    </div>
                  </div>
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Bütçe Merkezi</div>
                    <div class="org-details-info-value-modern">
                      <span class="org-budget-badge">${dept.code}-100</span>
                    </div>
                  </div>
                </div>

                <div class="org-details-info-row-modern">
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Birim Türü</div>
                    <div class="org-details-info-value-modern">
                      <span class="org-type-badge">${subUnits.length > 0 ? 'Departman' : 'Bölüm'}</span>
                    </div>
                  </div>
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Maliyet Merkezi</div>
                    <div class="org-details-info-value-modern">
                      <span class="org-cost-badge">${dept.code}</span>
                    </div>
                  </div>
                </div>

                <div class="org-details-info-row-modern">
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Üst Birim</div>
                    <div class="org-details-info-value-modern">${dept.parent && dept.parent !== '-' ? dept.parent : 'Yok (Ana Birim)'}</div>
                  </div>
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Oluşturan</div>
                    <div class="org-details-info-value-modern">
                      <div class="org-creator-wrap">
                        <div class="org-creator-avatar">AY</div>
                        <span>Ahmet Yılmaz</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="org-details-info-row-modern text-row">
                  <div class="org-details-info-item full-width">
                    <div class="org-details-info-label-modern">Açıklama</div>
                    <div class="org-details-info-value-modern desc-text">${dept.desc || 'Bu birim için herhangi bir açıklama veya görev tanımı girilmemiştir.'}</div>
                  </div>
                </div>

                <div class="org-details-info-row-modern dates-row">
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Oluşturma Tarihi</div>
                    <div class="org-details-info-value-modern date-text">${dept.createdDate || '12.01.2024'}</div>
                  </div>
                  <div class="org-details-info-item">
                    <div class="org-details-info-label-modern">Güncelleme Tarihi</div>
                    <div class="org-details-info-value-modern date-text">${dept.updatedDate || '20.05.2024 14:35'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="org-details-right-sidebar">
              <div class="org-details-kpi-card">
                <div class="org-details-kpi-header">
                  <i data-lucide="bar-chart-2" class="kpi-icon-header"></i>
                  <span>Birim KPI'ları</span>
                </div>
                <div class="org-details-kpi-subtitle">Bu birime ait KPI sayısı: 6</div>
                
                <div class="org-details-kpi-list">
                  <div class="kpi-progress-item">
                    <div class="kpi-progress-label-row">
                      <span>Bilgi Güvenliği Uygunluk Oranı</span>
                      <strong>%92</strong>
                    </div>
                    <div class="kpi-progress-bg">
                      <div class="kpi-progress-fill bg-kpi-teal kpi-w-92"></div>
                    </div>
                  </div>

                  <div class="kpi-progress-item">
                    <div class="kpi-progress-label-row">
                      <span>Açık Bulgular Oranı</span>
                      <strong>%60</strong>
                    </div>
                    <div class="kpi-progress-bg">
                      <div class="kpi-progress-fill bg-kpi-yellow kpi-w-60"></div>
                    </div>
                  </div>

                  <div class="kpi-progress-item">
                    <div class="kpi-progress-label-row">
                      <span>Kritik Risk Oranı</span>
                      <strong>%15</strong>
                    </div>
                    <div class="kpi-progress-bg">
                      <div class="kpi-progress-fill bg-kpi-red kpi-w-15"></div>
                    </div>
                  </div>

                  <div class="kpi-progress-item">
                    <div class="kpi-progress-label-row">
                      <span>Eğitim Tamamlanma Oranı</span>
                      <strong>%87</strong>
                    </div>
                    <div class="kpi-progress-bg">
                      <div class="kpi-progress-fill bg-kpi-green kpi-w-87"></div>
                    </div>
                  </div>
                </div>

                <div class="kpi-card-footer">
                  <a href="#" onclick="window.setOrgDetailTab('gorevler'); return false;">
                    Tüm KPI'ları Görüntüle <i data-lucide="arrow-right" class="kpi-footer-icon"></i>
                  </a>
                </div>
              </div>

              <!-- Mini stats widget under the KPI card -->
              <div class="org-mini-stats-card">
                <div class="org-mini-stats-header">
                  <i data-lucide="pie-chart" class="mini-stats-icon-header"></i>
                  <span>Birim İstatistikleri</span>
                </div>
                <div class="org-mini-stats-grid">
                  <div class="mini-stat-item">
                    <span class="mini-stat-val">${deptEmployees.length}</span>
                    <span class="mini-stat-lbl">Çalışan</span>
                  </div>
                  <div class="mini-stat-item">
                    <span class="mini-stat-val">${subUnits.length}</span>
                    <span class="mini-stat-lbl">Alt Birim</span>
                  </div>
                  <div class="mini-stat-item">
                    <span class="mini-stat-val">${tasks.length}</span>
                    <span class="mini-stat-lbl">Görev</span>
                  </div>
                  <div class="mini-stat-item">
                    <span class="mini-stat-val">${docs.length}</span>
                    <span class="mini-stat-lbl">Doküman</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      } 
      else if (orgDetailActiveTab === 'subunits') {
        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Bağlı Alt Birimler</h3>
              <p>Bu birimin hiyerarşisinde yer alan alt organizasyonel yapılar.</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="window.openAddSubUnitModal('${dept.name.replace(/'/g, "\\'")}')">
              <i data-lucide="plus"></i> Alt Birim Ekle
            </button>
          </div>
          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th>Birim Adı</th>
                  <th>Birim Kodu</th>
                  <th>Durum</th>
                  <th class="org-col-w100-center">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                ${subUnits.length === 0 ? `
                  <tr>
                    <td colspan="4" class="org-table-empty-cell">
                      <div class="org-empty-templates-cta">
                        <i data-lucide="folder" class="org-empty-icon"></i>
                        Bu birime bağlı alt birim bulunmamaktadır.
                      </div>
                    </td>
                  </tr>
                ` : subUnits.map(sub => `
                  <tr>
                    <td><strong>${sub.name}</strong></td>
                    <td><code>${sub.code}</code></td>
                    <td><span class="org-status-badge ${sub.status === 'Aktif' ? 'aktif' : 'pasif'}">${sub.status}</span></td>
                    <td>
                      <div class="org-table-actions-cell" class="org-justify-center">
                        <button class="org-table-action-icon-btn" onclick="window.selectDepartment('${sub.id}')" title="Birim Detayına Git">
                          <i data-lucide="eye"></i>
                        </button>
                        <button class="org-table-action-icon-btn" onclick="window.openEditDepartmentModal(${sub.id})" title="Birim Düzenle">
                          <i data-lucide="edit-2"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      } 
      else if (orgDetailActiveTab === 'kisiler') {
        // Stats calculations
        const total = deptEmployees.length;
        const active = deptEmployees.filter(u => u.status === 'Aktif').length;
        const passive = deptEmployees.filter(u => u.status === 'Pasif').length;
        const managers = deptEmployees.filter(u => u.role === 'Yönetici').length;

        // Apply dynamic search filter
        const query = (orgPeopleSearchQuery || '').trim().toLocaleLowerCase('tr-TR');
        const filteredEmployees = query
          ? deptEmployees.filter(u => u.name.toLocaleLowerCase('tr-TR').includes(query) || u.email.toLocaleLowerCase('tr-TR').includes(query) || (u.title || '').toLocaleLowerCase('tr-TR').includes(query))
          : deptEmployees;

        // Pagination calculations
        const totalItems = filteredEmployees.length;
        const totalPages = Math.ceil(totalItems / orgPeoplePageSize) || 1;
        if (orgPeopleCurrentPage > totalPages) orgPeopleCurrentPage = totalPages;
        const start = (orgPeopleCurrentPage - 1) * orgPeoplePageSize;
        const end = Math.min(start + orgPeoplePageSize, totalItems);
        const paginatedEmployees = filteredEmployees.slice(start, end);

        tabContentHtml = `
          <div class="org-people-stats-layout">
            <div class="org-people-stats-card-premium">
              <div class="org-people-stats-icon-wrap blue">
                <i data-lucide="users"></i>
              </div>
              <div class="org-people-stats-info-block">
                <span class="stats-num">${total}</span>
                <span class="stats-label">Toplam Çalışan</span>
              </div>
            </div>
            <div class="org-people-stats-card-premium">
              <div class="org-people-stats-icon-wrap green">
                <i data-lucide="user-check"></i>
              </div>
              <div class="org-people-stats-info-block">
                <span class="stats-num">${active}</span>
                <span class="stats-label">Aktif Çalışan</span>
              </div>
            </div>
            <div class="org-people-stats-card-premium">
              <div class="org-people-stats-icon-wrap red">
                <i data-lucide="user-x"></i>
              </div>
              <div class="org-people-stats-info-block">
                <span class="stats-num">${passive}</span>
                <span class="stats-label">Pasif / Askıda</span>
              </div>
            </div>
            <div class="org-people-stats-card-premium">
              <div class="org-people-stats-icon-wrap orange">
                <i data-lucide="award"></i>
              </div>
              <div class="org-people-stats-info-block">
                <span class="stats-num">${managers}</span>
                <span class="stats-label">Yönetici / Lider</span>
              </div>
            </div>
          </div>

          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birim Çalışan Listesi</h3>
              <p>Bu birime atanmış ve aktif/pasif rol alan kullanıcılar.</p>
            </div>
            <div class="org-tab-actions-group">
              <div class="org-tab-search-input-wrap">
                <i data-lucide="search"></i>
                <input type="text" class="org-tab-search-input" id="org-people-search" placeholder="İsim, e-posta veya ünvan ara..." value="${orgPeopleSearchQuery}" oninput="window.setPeopleSearch(this.value)" />
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.addMockPerson(${dept.id})">
                <i data-lucide="plus"></i> Çalışan Ekle
              </button>
            </div>
          </div>

          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th>Ad Soyad</th>
                  <th>Pozisyon</th>
                  <th>E-posta</th>
                  <th>Telefon</th>
                  <th>Rol Yetkisi</th>
                  <th>Durum</th>
                  <th class="u-41414d8d">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                ${paginatedEmployees.length === 0 ? `
                  <tr>
                    <td colspan="7" class="org-table-empty-cell">
                      Aramaya uygun çalışan bulunamadı.
                    </td>
                  </tr>
                ` : paginatedEmployees.map(u => {
                  const initials = getInitials(u.name);
                  const isManager = u.role === 'Yönetici' || u.name === 'Ahmet Yılmaz';
                  return `
                    <tr>
                      <td>
                        <div class="org-user-avatar-wrap">
                          <div class="org-avatar-circle-sm">${initials}</div>
                          <div class="org-user-name-role-block">
                            <span class="org-user-full-name">
                              ${u.name}
                              ${u.name === 'Ahmet Yılmaz' ? `<span class="org-badge-user-ben">BEN</span>` : ''}
                              ${isManager ? `<span class="org-badge-user-yonetici">YÖNETİCİ</span>` : ''}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td><span class="org-user-pos-title">${u.title || u.role}</span></td>
                      <td><span class="org-text-monospace-sm">${u.email}</span></td>
                      <td><span class="org-text-muted-sm">${u.phone || '0532 000 0000'}</span></td>
                      <td>
                        <div class="org-user-roles-tags-block">
                          <span class="org-user-role-badge ${isManager ? 'yonetici-badge' : 'uzman-badge'}">${u.role}</span>
                        </div>
                      </td>
                      <td><span class="org-status-badge ${u.status === 'Aktif' ? 'aktif' : 'pasif'}">${u.status}</span></td>
                      <td>
                        <div class="org-table-actions-cell" class="org-justify-center">
                          <button class="org-table-action-icon-btn delete" onclick="window.deleteMockPerson(${u.id})" title="Çalışanı Kaldır">
                            <i data-lucide="trash-2"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Pagination Component -->
          ${totalItems > 0 ? `
            <div class="org-pagination-container-wrap">
              <span class="org-pagination-stats-text">
                Toplam <strong>${totalItems}</strong> kayıttan <strong>${start + 1}-${end}</strong> arası gösteriliyor.
              </span>
              <div class="org-pagination-controls-group">
                <select class="org-pagination-select-size" onchange="window.setPeoplePageSize(this.value)">
                  <option value="5" ${orgPeoplePageSize === 5 ? 'selected' : ''}>5 Satır</option>
                  <option value="10" ${orgPeoplePageSize === 10 ? 'selected' : ''}>10 Satır</option>
                  <option value="20" ${orgPeoplePageSize === 20 ? 'selected' : ''}>20 Satır</option>
                </select>
                <div class="org-pagination-buttons-wrap">
                  <button class="org-pagination-nav-btn" ${orgPeopleCurrentPage === 1 ? 'disabled' : ''} onclick="window.setPeoplePage(${orgPeopleCurrentPage - 1})" title="Önceki Sayfa">
                    <i data-lucide="chevron-left"></i>
                  </button>
                  <span class="org-pagination-page-indicator">${orgPeopleCurrentPage}</span>
                  <button class="org-pagination-nav-btn" ${orgPeopleCurrentPage === totalPages ? 'disabled' : ''} onclick="window.setPeoplePage(${orgPeopleCurrentPage + 1})" title="Sonraki Sayfa">
                    <i data-lucide="chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;
      } 
      else if (orgDetailActiveTab === 'gorevler') {
        // Dynamic search filter for tasks
        const query = (orgTasksSearchQuery || '').trim().toLocaleLowerCase('tr-TR');
        const filteredTasks = query
          ? tasks.filter(t => t.title.toLocaleLowerCase('tr-TR').includes(query) || t.desc.toLocaleLowerCase('tr-TR').includes(query) || (t.standard || '').toLocaleLowerCase('tr-TR').includes(query))
          : tasks;

        // Pagination calculations
        const totalItems = filteredTasks.length;
        const totalPages = Math.ceil(totalItems / orgTasksPageSize) || 1;
        if (orgTasksCurrentPage > totalPages) orgTasksCurrentPage = totalPages;
        const start = (orgTasksCurrentPage - 1) * orgTasksPageSize;
        const end = Math.min(start + orgTasksPageSize, totalItems);
        const paginatedTasks = filteredTasks.slice(start, end);

        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birim Görev ve Sorumlulukları</h3>
              <p>Birimin kurumsal hedefleri doğrultusunda yerine getirmesi gereken tüm görevler.</p>
            </div>
            <div class="org-tab-actions-group">
              <div class="org-tab-search-input-wrap">
                <i data-lucide="search"></i>
                <input type="text" class="org-tab-search-input" placeholder="Görev, açıklama veya standart ara..." value="${orgTasksSearchQuery}" oninput="window.setTasksSearch(this.value)" />
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.addMockTask(${dept.id})">
                <i data-lucide="plus"></i> Görev Ekle
              </button>
            </div>
          </div>

          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th class="u-1ba5ed5b">Sıra</th>
                  <th class="u-fa486ad4">Görev / Sorumluluk</th>
                  <th>Görev Tanımı ve Kapsamı</th>
                  <th class="u-e7e3d965">İlgili Standart / Mevzuat</th>
                  <th class="org-select-w140">Son Revizyon</th>
                  <th class="u-86f89bff">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                ${paginatedTasks.length === 0 ? `
                  <tr>
                    <td colspan="6" class="org-table-empty-cell">
                      Birim görev kaydı bulunmamaktadır.
                    </td>
                  </tr>
                ` : paginatedTasks.map((t, idx) => {
                  const siblingIndex = tasks.findIndex(x => x.id === t.id);
                  const canMoveUp = siblingIndex > 0;
                  const canMoveDown = siblingIndex >= 0 && siblingIndex < tasks.length - 1;
                  return `
                    <tr>
                      <td>
                        <div class="org-row-seq-wrap">
                          <i data-lucide="grip-vertical" class="org-drag-handle-icon"></i>
                          <div class="org-row-seq-circle">${t.seq}</div>
                        </div>
                      </td>
                      <td><strong>${t.title}</strong></td>
                      <td><p class="u-7d5bb19d">${t.desc}</p></td>
                      <td><span class="badge badge-fonksiyonel-iliskisi" class="org-text-xs">${t.standard || 'ISO 9001'}</span></td>
                      <td>
                        <div class="org-flex-col-xs">
                          <span>${t.lastUpdate}</span>
                          <span class="org-text-muted-xs">${t.lastUser || 'Sistem'}</span>
                        </div>
                      </td>
                      <td>
                        <div class="org-table-actions-cell" class="org-justify-center">
                          <button class="org-table-action-icon-btn" ${!canMoveUp ? 'disabled' : ''} onclick="window.moveTask(${t.id}, 'up')" title="Yukarı Taşı">
                            <i data-lucide="arrow-up"></i>
                          </button>
                          <button class="org-table-action-icon-btn" ${!canMoveDown ? 'disabled' : ''} onclick="window.moveTask(${t.id}, 'down')" title="Aşağı Taşı">
                            <i data-lucide="arrow-down"></i>
                          </button>
                          <button class="org-table-action-icon-btn delete" onclick="window.deleteTask(${t.id})" title="Görevi Sil">
                            <i data-lucide="trash-2"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          ${totalItems > 0 ? `
            <div class="org-pagination-container-wrap">
              <span class="org-pagination-stats-text">
                Toplam <strong>${totalItems}</strong> kayıttan <strong>${start + 1}-${end}</strong> arası gösteriliyor.
              </span>
              <div class="org-pagination-controls-group">
                <select class="org-pagination-select-size" onchange="window.setTasksPageSize(this.value)">
                  <option value="5" ${orgTasksPageSize === 5 ? 'selected' : ''}>5 Satır</option>
                  <option value="10" ${orgTasksPageSize === 10 ? 'selected' : ''}>10 Satır</option>
                  <option value="20" ${orgTasksPageSize === 20 ? 'selected' : ''}>20 Satır</option>
                </select>
                <div class="org-pagination-buttons-wrap">
                  <button class="org-pagination-nav-btn" ${orgTasksCurrentPage === 1 ? 'disabled' : ''} onclick="window.setTasksPage(${orgTasksCurrentPage - 1})" title="Önceki Sayfa">
                    <i data-lucide="chevron-left"></i>
                  </button>
                  <span class="org-pagination-page-indicator">${orgTasksCurrentPage}</span>
                  <button class="org-pagination-nav-btn" ${orgTasksCurrentPage === totalPages ? 'disabled' : ''} onclick="window.setTasksPage(${orgTasksCurrentPage + 1})" title="Sonraki Sayfa">
                    <i data-lucide="chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;
      } 
      else if (orgDetailActiveTab === 'iliskiler') {
        // Filter by dynamic search and relation type
        const query = (orgRelationsSearchQuery || '').trim().toLocaleLowerCase('tr-TR');
        const filterVal = orgRelationsTypeFilter;

        let filteredRelations = relations;
        if (filterVal !== 'Tümü') {
          filteredRelations = filteredRelations.filter(r => r.type === filterVal);
        }
        if (query) {
          filteredRelations = filteredRelations.filter(r => r.relDeptName.toLocaleLowerCase('tr-TR').includes(query) || r.desc.toLocaleLowerCase('tr-TR').includes(query));
        }

        // Pagination
        const totalItems = filteredRelations.length;
        const totalPages = Math.ceil(totalItems / orgRelationsPageSize) || 1;
        if (orgRelationsCurrentPage > totalPages) orgRelationsCurrentPage = totalPages;
        const start = (orgRelationsCurrentPage - 1) * orgRelationsPageSize;
        const end = Math.min(start + orgRelationsPageSize, totalItems);
        const paginatedRelations = filteredRelations.slice(start, end);

        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birimler Arası İlişkiler</h3>
              <p>Bu birimin diğer organizasyonel birimlerle olan yatay ve dikey hiyerarşik veya fonksiyonel bağları.</p>
            </div>
            <div class="org-tab-actions-group">
              <div class="org-tab-search-input-wrap">
                <i data-lucide="search"></i>
                <input type="text" class="org-tab-search-input" placeholder="İlgili birim veya açıklama ara..." value="${orgRelationsSearchQuery}" oninput="window.setRelationsSearch(this.value)" />
              </div>
              <div class="org-form-select-wrapper" class="org-select-w150">
                <select class="risk-select" class="org-custom-select" onchange="window.setRelationsFilter(this.value)">
                  <option value="Tümü" ${orgRelationsTypeFilter === 'Tümü' ? 'selected' : ''}>Tüm İlişkiler</option>
                  <option value="Üst Birim" ${orgRelationsTypeFilter === 'Üst Birim' ? 'selected' : ''}>Üst Birim</option>
                  <option value="Fonksiyonel İlişki" ${orgRelationsTypeFilter === 'Fonksiyonel İlişki' ? 'selected' : ''}>Fonksiyonel İlişki</option>
                  <option value="Bilgilendirme / Destek" ${orgRelationsTypeFilter === 'Bilgilendirme / Destek' ? 'selected' : ''}>Bilgilendirme / Destek</option>
                  <option value="İşbirliği" ${orgRelationsTypeFilter === 'İşbirliği' ? 'selected' : ''}>İşbirliği</option>
                </select>
                <i data-lucide="chevron-down" class="org-form-select-icon" class="org-select-icon-right"></i>
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.addMockRelation(${dept.id})">
                <i data-lucide="plus"></i> İlişki Ekle
              </button>
            </div>
          </div>

          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th>İlgili Birim</th>
                  <th>İlişki Türü</th>
                  <th>İlişki Seviyesi</th>
                  <th>İlişki Açıklaması</th>
                  <th class="u-d44c18c4">Başlangıç Tarihi</th>
                  <th class="u-41414d8d">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                ${paginatedRelations.length === 0 ? `
                  <tr>
                    <td colspan="6" class="org-table-empty-cell">
                      Birim ilişkisi bulunamadı.
                    </td>
                  </tr>
                ` : paginatedRelations.map(r => {
                  let badgeClass = 'badge-isbirligi';
                  if (r.type === 'Üst Birim') badgeClass = 'badge-ust-birim';
                  else if (r.type === 'Fonksiyonel İlişki') badgeClass = 'badge-fonksiyonel-iliskisi';
                  else if (r.type === 'Bilgilendirme / Destek') badgeClass = 'badge-bilgilendirme-destek';

                  let levelBadge = 'badge-success';
                  if (r.level === 'Kritik') levelBadge = 'badge-danger';
                  else if (r.level === 'Birincil') levelBadge = 'badge-warning';
                  else levelBadge = 'badge-outline';

                  return `
                    <tr>
                      <td><strong>${r.relDeptName}</strong></td>
                      <td><span class="badge ${badgeClass}">${r.type}</span></td>
                      <td><span class="badge ${levelBadge}" class="org-badge-xs">${r.level || 'Birincil'}</span></td>
                      <td><p class="org-text-desc-sm">${r.desc}</p></td>
                      <td><span class="org-text-sm">${r.date}</span></td>
                      <td>
                        <div class="org-table-actions-cell" class="org-justify-center">
                          <button class="org-table-action-icon-btn delete" onclick="window.deleteRelation(${r.id})" title="İlişkiyi Sil">
                            <i data-lucide="trash-2"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          ${totalItems > 0 ? `
            <div class="org-pagination-container-wrap">
              <span class="org-pagination-stats-text">
                Toplam <strong>${totalItems}</strong> kayıttan <strong>${start + 1}-${end}</strong> arası gösteriliyor.
              </span>
              <div class="org-pagination-controls-group">
                <select class="org-pagination-select-size" onchange="window.setRelationsPageSize(this.value)">
                  <option value="5" ${orgRelationsPageSize === 5 ? 'selected' : ''}>5 Satır</option>
                  <option value="10" ${orgRelationsPageSize === 10 ? 'selected' : ''}>10 Satır</option>
                  <option value="20" ${orgRelationsPageSize === 20 ? 'selected' : ''}>20 Satır</option>
                </select>
                <div class="org-pagination-buttons-wrap">
                  <button class="org-pagination-nav-btn" ${orgRelationsCurrentPage === 1 ? 'disabled' : ''} onclick="window.setRelationsPage(${orgRelationsCurrentPage - 1})" title="Önceki Sayfa">
                    <i data-lucide="chevron-left"></i>
                  </button>
                  <span class="org-pagination-page-indicator">${orgRelationsCurrentPage}</span>
                  <button class="org-pagination-nav-btn" ${orgRelationsCurrentPage === totalPages ? 'disabled' : ''} onclick="window.setRelationsPage(${orgRelationsCurrentPage + 1})" title="Sonraki Sayfa">
                    <i data-lucide="chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;
      } 
      else if (orgDetailActiveTab === 'dokumanlar') {
        // Filter by dynamic search and doc type
        const query = (orgDocsSearchQuery || '').trim().toLocaleLowerCase('tr-TR');
        const filterVal = orgDocsTypeFilter;

        let filteredDocs = docs;
        if (filterVal !== 'Tümü') {
          filteredDocs = filteredDocs.filter(d => d.type === filterVal);
        }
        if (query) {
          filteredDocs = filteredDocs.filter(d => d.name.toLocaleLowerCase('tr-TR').includes(query) || d.code.toLocaleLowerCase('tr-TR').includes(query));
        }

        // Pagination
        const totalItems = filteredDocs.length;
        const totalPages = Math.ceil(totalItems / orgDocsPageSize) || 1;
        if (orgDocsCurrentPage > totalPages) orgDocsCurrentPage = totalPages;
        const start = (orgDocsCurrentPage - 1) * orgDocsPageSize;
        const end = Math.min(start + orgDocsPageSize, totalItems);
        const paginatedDocs = filteredDocs.slice(start, end);

        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birim Süreç Dokümanları</h3>
              <p>Kalite standartları uyumluluğu gereği birim bünyesinde oluşturulan aktif talimatlar, planlar ve formlar.</p>
            </div>
            <div class="org-tab-actions-group">
              <div class="org-tab-search-input-wrap">
                <i data-lucide="search"></i>
                <input type="text" class="org-tab-search-input" placeholder="Doküman adı veya kodu ara..." value="${orgDocsSearchQuery}" oninput="window.setDocsSearch(this.value)" />
              </div>
              <div class="org-form-select-wrapper" class="org-select-w140">
                <select class="risk-select" class="org-custom-select" onchange="window.setDocsFilter(this.value)">
                  <option value="Tümü" ${orgDocsTypeFilter === 'Tümü' ? 'selected' : ''}>Tüm Türler</option>
                  <option value="Politika" ${orgDocsTypeFilter === 'Politika' ? 'selected' : ''}>Politika</option>
                  <option value="Prosedür" ${orgDocsTypeFilter === 'Prosedür' ? 'selected' : ''}>Prosedür</option>
                  <option value="Talimat" ${orgDocsTypeFilter === 'Talimat' ? 'selected' : ''}>Talimat</option>
                  <option value="Form" ${orgDocsTypeFilter === 'Form' ? 'selected' : ''}>Form</option>
                  <option value="Yönerge" ${orgDocsTypeFilter === 'Yönerge' ? 'selected' : ''}>Yönerge</option>
                  <option value="Standart" ${orgDocsTypeFilter === 'Standart' ? 'selected' : ''}>Standart</option>
                  <option value="Rehber" ${orgDocsTypeFilter === 'Rehber' ? 'selected' : ''}>Rehber</option>
                  <option value="Plan" ${orgDocsTypeFilter === 'Plan' ? 'selected' : ''}>Plan</option>
                </select>
                <i data-lucide="chevron-down" class="org-form-select-icon" class="org-select-icon-right"></i>
              </div>
              <button class="btn btn-primary btn-sm" onclick="window.addMockDoc(${dept.id})">
                <i data-lucide="plus"></i> Doküman Ekle
              </button>
            </div>
          </div>

          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th>Doküman Adı</th>
                  <th class="u-d44c18c4">Doküman Kodu</th>
                  <th class="u-b3a15a8a">Doküman Türü</th>
                  <th class="u-1ba5ed5b">Sürüm</th>
                  <th class="u-b3a15a8a">Yayın Tarihi</th>
                  <th class="u-b3a15a8a">Son Revizyon</th>
                  <th class="u-51378c6f">Durum</th>
                  <th class="u-41414d8d">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                ${paginatedDocs.length === 0 ? `
                  <tr>
                    <td colspan="8" class="org-table-empty-cell">
                      Birim doküman kaydı bulunamadı.
                    </td>
                  </tr>
                ` : paginatedDocs.map(d => {
                  let docTypeBadge = 'talimat';
                  const t = d.type.toLowerCase();
                  if (t.includes('politika')) docTypeBadge = 'politika';
                  else if (t.includes('prosedür') || t.includes('prosedur')) docTypeBadge = 'prosedur';
                  else if (t.includes('yönerge') || t.includes('yonerge')) docTypeBadge = 'yonerge';
                  else if (t.includes('form')) docTypeBadge = 'form';
                  else if (t.includes('plan')) docTypeBadge = 'plan';
                  else if (t.includes('standart')) docTypeBadge = 'standart';
                  else if (t.includes('rehber')) docTypeBadge = 'rehber';

                  return `
                    <tr>
                      <td>
                        <div class="org-document-name-row">
                          <div class="org-document-icon-wrapper ${d.fileType || 'pdf'}">
                            <i data-lucide="file-text"></i>
                          </div>
                          <span class="org-document-title-text" onclick="showToast('${d.name} dosyası başarıyla indirildi / görüntülendi.', 'success')">
                            ${d.name}
                          </span>
                        </div>
                      </td>
                      <td><span class="org-doc-code-text">${d.code}</span></td>
                      <td><span class="badge badge-doc-type ${docTypeBadge}">${d.type}</span></td>
                      <td><span class="org-doc-version-text">${d.version}</span></td>
                      <td><span class="org-text-xs">${d.publishDate}</span></td>
                      <td><span class="org-text-muted-xs">${d.revDate}</span></td>
                      <td><span class="org-doc-status-badge ${d.status === 'Yürürlükte' ? 'yururlukte' : 'taslak'}">${d.status}</span></td>
                      <td>
                        <div class="org-table-actions-cell" class="org-justify-center">
                          <button class="org-table-action-icon-btn delete" onclick="window.deleteMockDoc(${d.id})" title="Dokümanı Sil">
                            <i data-lucide="trash-2"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          ${totalItems > 0 ? `
            <div class="org-pagination-container-wrap">
              <span class="org-pagination-stats-text">
                Toplam <strong>${totalItems}</strong> kayıttan <strong>${start + 1}-${end}</strong> arası gösteriliyor.
              </span>
              <div class="org-pagination-controls-group">
                <select class="org-pagination-select-size" onchange="window.setDocsPageSize(this.value)">
                  <option value="5" ${orgDocsPageSize === 5 ? 'selected' : ''}>5 Satır</option>
                  <option value="10" ${orgDocsPageSize === 10 ? 'selected' : ''}>10 Satır</option>
                  <option value="20" ${orgDocsPageSize === 20 ? 'selected' : ''}>20 Satır</option>
                </select>
                <div class="org-pagination-buttons-wrap">
                  <button class="org-pagination-nav-btn" ${orgDocsCurrentPage === 1 ? 'disabled' : ''} onclick="window.setDocsPage(${orgDocsCurrentPage - 1})" title="Önceki Sayfa">
                    <i data-lucide="chevron-left"></i>
                  </button>
                  <span class="org-pagination-page-indicator">${orgDocsCurrentPage}</span>
                  <button class="org-pagination-nav-btn" ${orgDocsCurrentPage === totalPages ? 'disabled' : ''} onclick="window.setDocsPage(${orgDocsCurrentPage + 1})" title="Sonraki Sayfa">
                    <i data-lucide="chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;
      } 
      else if (orgDetailActiveTab === 'yetkiler') {
        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birim Rol & Yetki Matrisi</h3>
              <p>Birim hiyerarşisinde tanımlanmış rollerin süreçler üzerindeki kontrol seviyeleri.</p>
            </div>
          </div>
          <div class="org-premium-table-wrapper">
            <table class="org-premium-table" class="org-font-medium-sm">
              <thead>
                <tr>
                  <th>Süreç Modülü / Kapsam</th>
                  <th>Yönetici</th>
                  <th>Uzman / Denetçi</th>
                  <th>Çalışan / İzleyici</th>
                  <th>Tedarikçi Temsilcisi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Birim Ayarları ve Ağaç Yapısı</strong></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                </tr>
                <tr>
                  <td><strong>Çalışan Ekleme / Kaldırma</strong></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                </tr>
                <tr>
                  <td><strong>Görev ve Sorumluluk Yönetimi</strong></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="badge badge-warning" class="org-badge-xxs">Ekle / Düzenle</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                </tr>
                <tr>
                  <td><strong>Birimler Arası İlişki Tanımlama</strong></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="badge badge-warning" class="org-badge-xxs">Ekle / Düzenle</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                </tr>
                <tr>
                  <td><strong>Dokümantasyon (Yükleme / Silme)</strong></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="badge badge-success" class="org-badge-xxs">Full (Tam Yetki)</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                </tr>
                <tr>
                  <td><strong>Denetim Değişiklik Tarihçesi</strong></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="badge badge-outline" class="org-badge-xxs">Görüntüleme</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                  <td><span class="org-no-access-text">Erişim Yok</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        `;
      } 
      else if (orgDetailActiveTab === 'gecmis') {
        // Filter history by search query and transaction type
        const query = (orgHistorySearchQuery || '').trim().toLocaleLowerCase('tr-TR');
        const filterVal = orgHistoryTypeFilter;

        let filteredHistory = history;
        if (filterVal !== 'Tümü') {
          filteredHistory = filteredHistory.filter(h => h.type === filterVal);
        }
        if (query) {
          filteredHistory = filteredHistory.filter(h => h.desc.toLocaleLowerCase('tr-TR').includes(query) || h.user.toLocaleLowerCase('tr-TR').includes(query));
        }

        // Pagination
        const totalItems = filteredHistory.length;
        const totalPages = Math.ceil(totalItems / orgHistoryPageSize) || 1;
        if (orgHistoryCurrentPage > totalPages) orgHistoryCurrentPage = totalPages;
        const start = (orgHistoryCurrentPage - 1) * orgHistoryPageSize;
        const end = Math.min(start + orgHistoryPageSize, totalItems);
        const paginatedHistory = filteredHistory.slice(start, end);

        tabContentHtml = `
          <div class="org-details-tab-header-row">
            <div class="org-tab-subtitle-wrap">
              <h3>Birim Değişiklik Tarihçesi</h3>
              <p>Kalite Denetimleri Kapsamında birim bilgilerinde yapılan tüm yapısal veya ilişkisel değişikliklerin audit log kayıtları.</p>
            </div>
            <div class="org-tab-actions-group">
              <div class="org-tab-search-input-wrap">
                <i data-lucide="search"></i>
                <input type="text" class="org-tab-search-input" placeholder="İşlem veya kullanıcı ara..." value="${orgHistorySearchQuery}" oninput="window.setHistorySearch(this.value)" />
              </div>
              <div class="org-form-select-wrapper" class="org-select-w140">
                <select class="risk-select" class="org-custom-select" onchange="window.setHistoryFilter(this.value)">
                  <option value="Tümü" ${orgHistoryTypeFilter === 'Tümü' ? 'selected' : ''}>Tüm İşlemler</option>
                  <option value="Oluşturma" ${orgHistoryTypeFilter === 'Oluşturma' ? 'selected' : ''}>Oluşturma</option>
                  <option value="Güncelleme" ${orgHistoryTypeFilter === 'Güncelleme' ? 'selected' : ''}>Güncelleme</option>
                  <option value="İlişki Değişikliği" ${orgHistoryTypeFilter === 'İlişki Değişikliği' ? 'selected' : ''}>İlişki Değişikliği</option>
                  <option value="Kişi Değişikliği" ${orgHistoryTypeFilter === 'Kişi Değişikliği' ? 'selected' : ''}>Kişi Değişikliği</option>
                </select>
                <i data-lucide="chevron-down" class="org-form-select-icon" class="org-select-icon-right"></i>
              </div>
            </div>
          </div>

          <div class="org-premium-table-wrapper">
            <table class="org-premium-table">
              <thead>
                <tr>
                  <th class="org-select-w140">Tarih / Saat</th>
                  <th class="u-d44c18c4">İşlem Türü</th>
                  <th>Açıklama</th>
                  <th class="u-e7e3d965">Değişikliği Yapan</th>
                  <th class="org-select-w140">Eski Değer</th>
                  <th class="org-select-w140">Yeni Değer</th>
                </tr>
              </thead>
              <tbody>
                ${paginatedHistory.length === 0 ? `
                  <tr>
                    <td colspan="6" class="org-table-empty-cell">
                      Değişiklik geçmişi kaydı bulunamadı.
                    </td>
                  </tr>
                ` : paginatedHistory.map(h => {
                  let historyBadge = 'badge-guncelleme';
                  if (h.type === 'Oluşturma') historyBadge = 'badge-olusturma';
                  else if (h.type === 'İlişki Değişikliği') historyBadge = 'badge-iliski-degisikligi';
                  else if (h.type === 'Kişi Değişikliği') historyBadge = 'badge-kisi-degisikligi';

                  const initials = getInitials(h.user);

                  return `
                    <tr>
                      <td><span class="u-cf97b1a6">${h.date}</span></td>
                      <td><span class="badge ${historyBadge}">${h.type}</span></td>
                      <td><span class="u-ea8bbc82">${h.desc}</span></td>
                      <td>
                        <div class="org-change-actor-cell">
                          <div class="org-avatar-circle-sm" class="org-actor-avatar-xs">${initials}</div>
                          <div class="org-change-actor-info">
                            <span class="org-change-actor-name">${h.user}</span>
                            <span class="org-change-actor-title">${h.userTitle}</span>
                          </div>
                        </div>
                      </td>
                      <td><span class="u-7228cd57" title="${h.oldVal}">${h.oldVal}</span></td>
                      <td><span class="u-12c25d7b" title="${h.newVal}">${h.newVal}</span></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>

          <!-- Pagination -->
          ${totalItems > 0 ? `
            <div class="org-pagination-container-wrap">
              <span class="org-pagination-stats-text">
                Toplam <strong>${totalItems}</strong> kayıttan <strong>${start + 1}-${end}</strong> arası gösteriliyor.
              </span>
              <div class="org-pagination-controls-group">
                <select class="org-pagination-select-size" onchange="window.setHistoryPageSize(this.value)">
                  <option value="5" ${orgHistoryPageSize === 5 ? 'selected' : ''}>5 Satır</option>
                  <option value="10" ${orgHistoryPageSize === 10 ? 'selected' : ''}>10 Satır</option>
                  <option value="20" ${orgHistoryPageSize === 20 ? 'selected' : ''}>20 Satır</option>
                </select>
                <div class="org-pagination-buttons-wrap">
                  <button class="org-pagination-nav-btn" ${orgHistoryCurrentPage === 1 ? 'disabled' : ''} onclick="window.setHistoryPage(${orgHistoryCurrentPage - 1})" title="Önceki Sayfa">
                    <i data-lucide="chevron-left"></i>
                  </button>
                  <span class="org-pagination-page-indicator">${orgHistoryCurrentPage}</span>
                  <button class="org-pagination-nav-btn" ${orgHistoryCurrentPage === totalPages ? 'disabled' : ''} onclick="window.setHistoryPage(${orgHistoryCurrentPage + 1})" title="Sonraki Sayfa">
                    <i data-lucide="chevron-right"></i>
                  </button>
                </div>
              </div>
            </div>
          ` : ''}
        `;
      }

      let tabsCardHtml = `
        <div class="org-card" class="org-tabs-spacer">
          <div class="org-details-tabs" class="org-tabs-list-custom">
            <div class="org-details-tab ${orgDetailActiveTab === 'genel' ? 'active' : ''}" onclick="window.setOrgDetailTab('genel')">Genel Bilgiler</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'subunits' ? 'active' : ''}" onclick="window.setOrgDetailTab('subunits')">Alt Birimler (${subUnits.length})</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'kisiler' ? 'active' : ''}" onclick="window.setOrgDetailTab('kisiler')">Kişiler (${deptEmployees.length})</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'gorevler' ? 'active' : ''}" onclick="window.setOrgDetailTab('gorevler')">Görev & Sorumluluklar (${tasks.length})</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'iliskiler' ? 'active' : ''}" onclick="window.setOrgDetailTab('iliskiler')">Birim İlişkileri (${relations.length})</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'dokumanlar' ? 'active' : ''}" onclick="window.setOrgDetailTab('dokumanlar')">Dokümanlar (${docs.length})</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'yetkiler' ? 'active' : ''}" onclick="window.setOrgDetailTab('yetkiler')">Yetki Matrisi</div>
            <div class="org-details-tab ${orgDetailActiveTab === 'gecmis' ? 'active' : ''}" onclick="window.setOrgDetailTab('gecmis')">Geçmiş (${history.length})</div>
          </div>
          <div class="org-details-tab-content org-tab-content-wrapper" class="org-tab-panel-padding">
            ${tabContentHtml}
          </div>
        </div>
      `;

      container.innerHTML = bannerHtml + tabsCardHtml;

      // Update right-sidebar list if it exists in the DOM for sync
      const peopleCountEl = document.getElementById('people-count');
      const peopleListContainer = document.getElementById('people-list-container');
      const morePeopleLink = document.getElementById('more-people-link');

      if (peopleCountEl) peopleCountEl.textContent = deptEmployees.length;

      if (peopleListContainer) {
        if (deptEmployees.length === 0) {
          peopleListContainer.innerHTML = `<div class="org-empty-state-people">Bu birimde kayıtlı çalışan bulunmamaktadır.</div>`;
        } else {
          const displayedUsers = deptEmployees.slice(0, 4);
          let usersHtml = displayedUsers.map(u => {
            const initials = getInitials(u.name);
            return `
              <div class="person-item">
                <div class="person-avatar">${initials}</div>
                <div class="person-info">
                  <span class="person-name">${u.name}</span>
                  <span class="person-role">${u.title || u.role}</span>
                </div>
              </div>
            `;
          }).join('');
          peopleListContainer.innerHTML = usersHtml;
        }
      }

      if (morePeopleLink) {
        if (deptEmployees.length > 4) {
          morePeopleLink.textContent = `+${deptEmployees.length - 4} kişi daha`;
          morePeopleLink.classList.remove('org-hidden');
        } else {
          morePeopleLink.classList.add('org-hidden');
        }
      }

      lucide.createIcons();
    }

    function getInitials(name) {
      if (!name) return '??';
      const parts = name.trim().split(/\s+/);
      if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    window.selectDepartment = function(id, event) {
      if (event && event.target.closest('.tree-arrow')) {
        return;
      }
      selectedDepartmentId = id;
      orgFormMode = null;
      orgFormId = null;
      orgFormParent = null;
      renderDepartmanlarData();
    };

    window.toggleNodeExpand = function(deptName, event) {
      if (event) event.stopPropagation();
      expandedDepts[deptName] = !expandedDepts[deptName];
      try {
        localStorage.setItem('expandedDepts', JSON.stringify(expandedDepts));
      } catch(e) {}
      renderDepartmanlarData();
    };

    window.setOrgDetailTab = function(tabName) {
      orgDetailActiveTab = tabName;
      renderDepartmanlarData();
    };

    // Searchable parent dropdown state
    let _parentDropdownOptions = []; // [{value, label}]

    window.populateParentDropdown = function(editingId = null, selectedParent = "") {
      const data = getData();
      const departments = data.departments || [];
      const hiddenInput = document.getElementById('department-parent');
      if (!hiddenInput) return;

      const isDescendant = (checkName, ancestorId) => {
        const ancestor = departments.find(d => String(d.id) === String(ancestorId));
        if (!ancestor) return false;
        const checkNode = departments.find(d => d.name === checkName);
        if (!checkNode) return false;
        let current = checkNode;
        while (current.parent && current.parent !== "-") {
          if (current.parent === ancestor.name) return true;
          current = departments.find(d => d.name === current.parent);
          if (!current) break;
        }
        return false;
      };

      _parentDropdownOptions = [{ value: '', label: 'Yok (Ana Departman)' }];
      departments.forEach(d => {
        if (editingId && String(d.id) === String(editingId)) return;
        if (editingId && isDescendant(d.name, editingId)) return;
        _parentDropdownOptions.push({ value: d.name, label: d.name });
      });

      // Set initial hidden value
      const initialVal = selectedParent || '';
      hiddenInput.value = initialVal;

      // Update display label
      const displayEl = document.getElementById('parent-select-display');
      if (displayEl) {
        const found = _parentDropdownOptions.find(o => o.value === initialVal);
        displayEl.textContent = found ? found.label : 'Yok (Ana Departman)';
        displayEl.classList.toggle('org-searchable-trigger-text--selected', initialVal !== '');
      }

      window.renderParentOptionList(_parentDropdownOptions);
    };

    window.renderParentOptionList = function(options) {
      const list = document.getElementById('parent-select-list');
      if (!list) return;
      const hiddenInput = document.getElementById('department-parent');
      const currentVal = hiddenInput ? hiddenInput.value : '';
      list.innerHTML = options.map(o => {
        const isActive = o.value === currentVal ? 'org-searchable-option--active' : '';
        return `<li class="org-searchable-option ${isActive}" data-value="${o.value}" onclick="window.selectParentOption('${o.value.replace(/'/g, "\\'")}')">${
          o.value === '' ? '<span class="org-searchable-option-none">Yok (Ana Departman)</span>' : o.label
        }</li>`;
      }).join('');
    };

    window.filterParentOptions = function(query) {
      const q = query.trim().toLocaleLowerCase('tr-TR');
      const filtered = q
        ? _parentDropdownOptions.filter(o => o.label.toLocaleLowerCase('tr-TR').includes(q))
        : _parentDropdownOptions;
      window.renderParentOptionList(filtered);
    };

    window.selectParentOption = function(value) {
      const hiddenInput = document.getElementById('department-parent');
      const displayEl = document.getElementById('parent-select-display');
      if (hiddenInput) hiddenInput.value = value;
      if (displayEl) {
        const found = _parentDropdownOptions.find(o => o.value === value);
        displayEl.textContent = found ? found.label : 'Yok (Ana Departman)';
        displayEl.classList.toggle('org-searchable-trigger-text--selected', value !== '');
      }
      // Reset search & close
      const searchInput = document.getElementById('parent-select-search');
      if (searchInput) searchInput.value = '';
      window.renderParentOptionList(_parentDropdownOptions);
      window.closeParentDropdown();
    };

    window.toggleParentDropdown = function(event) {
      if (event) event.stopPropagation();
      const dropdown = document.getElementById('parent-select-dropdown');
      const wrapper = document.getElementById('parent-searchable-select');
      if (!dropdown) return;
      const isOpen = wrapper.classList.contains('org-searchable-select--open');
      if (isOpen) {
        window.closeParentDropdown();
      } else {
        wrapper.classList.add('org-searchable-select--open');
        dropdown.classList.add('org-searchable-dropdown--open');
        // Scroll active option into view
        setTimeout(() => {
          const active = dropdown.querySelector('.org-searchable-option--active');
          if (active) active.scrollIntoView({ block: 'nearest' });
          const searchInput = document.getElementById('parent-select-search');
          if (searchInput) searchInput.focus();
        }, 50);
      }
    };

    window.closeParentDropdown = function() {
      const wrapper = document.getElementById('parent-searchable-select');
      const dropdown = document.getElementById('parent-select-dropdown');
      if (wrapper) wrapper.classList.remove('org-searchable-select--open');
      if (dropdown) dropdown.classList.remove('org-searchable-dropdown--open');
    };

    // Close dropdown on outside click
    document.addEventListener('click', function(e) {
      const wrapper = document.getElementById('parent-searchable-select');
      if (wrapper && !wrapper.contains(e.target)) {
        window.closeParentDropdown();
      }
    });

    window.openAddDepartmentModal = function() {
      orgFormMode = 'add';
      orgFormId = null;
      orgFormParent = null;
      renderDepartmanlarData();
    };

    window.openAddSubUnitModal = function(parentName) {
      orgFormMode = 'add';
      orgFormId = null;
      orgFormParent = parentName;
      renderDepartmanlarData();
    };

    window.openEditDepartmentModal = function(id) {
      orgFormMode = 'edit';
      orgFormId = id;
      orgFormParent = null;
      renderDepartmanlarData();
    };

    window.closeOrgForm = function() {
      orgFormMode = null;
      orgFormId = null;
      orgFormParent = null;
      renderDepartmanlarData();
    };

    window.saveOrgForm = function(event) {
      if (event) event.preventDefault();
      
      const nameVal = document.getElementById('department-name').value.trim();
      const codeVal = document.getElementById('department-code').value.trim();
      const parentVal = document.getElementById('department-parent').value || '-';
      const descVal = document.getElementById('department-description').value.trim();
      const statusVal = document.getElementById('department-status').value;

      if (!nameVal || !codeVal) {
        showToast('Birim Adı ve Kodu boş bırakılamaz.', 'error');
        return;
      }

      const data = getData();
      const isEdit = orgFormMode === 'edit';
      const editId = isEdit ? orgFormId : null;

      if (editId) {
        const dept = data.departments.find(d => String(d.id) === String(editId));
        if (dept) {
          const oldName = dept.name;
          dept.name = nameVal;
          dept.code = codeVal;
          dept.parent = parentVal;
          dept.desc = descVal;
          dept.status = statusVal;

          if (oldName !== nameVal) {
            data.departments.forEach(d => {
              if (d.parent === oldName) {
                d.parent = nameVal;
              }
            });
            data.kullanicilar.forEach(u => {
              if (u.department === oldName) {
                u.department = nameVal;
              }
            });
          }

          addLogEntry(data, "Departmanlar", "Güncelleme", `"${nameVal}" birim bilgileri güncellendi.`);
          showToast('Birim başarıyla güncellendi.', 'success');
        }
      } else {
        const deptIds = data.departments.map(d => Number(d.id)).filter(idVal => !isNaN(idVal));
        const newId = deptIds.length > 0 ? Math.max(...deptIds) + 1 : 1;
        
        data.departments.push({
          id: newId,
          name: nameVal,
          code: codeVal,
          parent: parentVal,
          desc: descVal,
          status: statusVal
        });

        addLogEntry(data, "Departmanlar", "Ekleme", `"${nameVal}" isimli yeni birim sisteme eklendi.`);
        showToast('Yeni birim başarıyla eklendi.', 'success');
        selectedDepartmentId = newId;
      }

      saveData(data);
      orgFormMode = null;
      orgFormId = null;
      orgFormParent = null;
      renderDepartmanlarData();
    };

    window.deleteDepartment = function(id) {
      if (!id) {
        showToast('Hata: Silinecek birim seçilmedi.', 'error');
        return;
      }
      try {
        const data = getData();
        const index = data.departments.findIndex(d => String(d.id) === String(id));
        if (index > -1) {
          const name = data.departments[index].name;
          data.departments.splice(index, 1);
          data.departments.forEach(d => {
            if (d.parent === name) d.parent = '-';
          });
          data.kullanicilar.forEach(u => {
            if (u.department === name) u.department = '-';
          });
          addLogEntry(data, "Departmanlar", "Silme", `"${name}" isimli departman sistemden silindi.`);
          saveData(data);
          selectedDepartmentId = null;
          renderDepartmanlarData();
          showToast('Departman başarıyla silindi.', 'success');
        } else {
          showToast('Hata: Departman bulunamadı.', 'error');
        }
      } catch (err) {
        console.error("Critical error in deleteDepartment:", err);
        showToast("Silme işlemi başarısız oldu: " + err.message, "error");
      }
    };

    window.showDeleteConfirmBanner = function() {
      const banner = document.getElementById('org-delete-confirm-banner');
      const deleteBtn = document.getElementById('org-delete-unit-btn');
      if (!banner) return;
      banner.classList.add('visible');
      if (deleteBtn) deleteBtn.classList.add('hidden');
    };

    window.hideDeleteConfirmBanner = function() {
      const banner = document.getElementById('org-delete-confirm-banner');
      const deleteBtn = document.getElementById('org-delete-unit-btn');
      if (!banner) return;
      banner.classList.remove('visible');
      if (deleteBtn) deleteBtn.classList.remove('hidden');
    };

    function initDepartmanlarEvents() {
      const searchInput = document.getElementById('search-department-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          departmentSearchQuery = e.target.value;
          renderDepartmanlarData();
        });
      }

      const openBtn = document.getElementById('open-add-department-modal-btn');
      if (openBtn) {
        openBtn.addEventListener('click', () => {
          window.openAddDepartmentModal();
        });
      }

      const addSubUnitTreeBtn = document.getElementById('org-add-sub-unit-tree-btn');
      if (addSubUnitTreeBtn) {
        addSubUnitTreeBtn.addEventListener('click', () => {
          const data = getData();
          const dept = data.departments.find(d => String(d.id) === String(selectedDepartmentId));
          if (dept) {
            window.openAddSubUnitModal(dept.name);
          } else {
            window.openAddDepartmentModal();
          }
        });
      }

      const deleteQuickBtn = document.getElementById('org-delete-unit-btn');
      if (deleteQuickBtn) {
        deleteQuickBtn.addEventListener('click', () => {
          if (!selectedDepartmentId) {
            showToast('Lütfen önce bir birim seçin.', 'warning');
            return;
          }
          window.showDeleteConfirmBanner();
        });
      }

      const deleteCancelBtn = document.getElementById('org-delete-cancel-btn');
      if (deleteCancelBtn) {
        deleteCancelBtn.addEventListener('click', () => {
          window.hideDeleteConfirmBanner();
        });
      }

      const deleteConfirmBtn = document.getElementById('org-delete-confirm-btn');
      if (deleteConfirmBtn) {
        deleteConfirmBtn.addEventListener('click', () => {
          window.hideDeleteConfirmBanner();
          window.deleteDepartment(selectedDepartmentId);
        });
      }

      const exportBtn = document.getElementById('org-export-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          showToast('Organizasyon yapısı Excel formatında dışa aktarıldı (Simüle Edildi).', 'success');
        });
      }

      const viewAllPeopleBtn = document.getElementById('view-all-people-btn');
      if (viewAllPeopleBtn) {
        viewAllPeopleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          const data = getData();
          const dept = data.departments.find(d => String(d.id) === String(selectedDepartmentId));
          if (dept) {
            const viewLink = document.getElementById('view-kullanicilar');
            if (viewLink) {
              if (typeof window.showView === 'function') {
                window.showView('kullanicilar');
              } else {
                document.querySelectorAll('.view-container').forEach(c => c.style.display = 'none');
                viewLink.style.display = 'block';
              }
              const usersSearchInput = document.getElementById('kullanicilar-search-input');
              if (usersSearchInput) {
                usersSearchInput.value = dept.name;
                usersSearchInput.dispatchEvent(new Event('input'));
              }
            }
          }
        });
    }
  }