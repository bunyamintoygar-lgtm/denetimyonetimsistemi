// ==========================================================================
// SORU HAVUZU CONTROLLER
// ==========================================================================




    // ============================================================
    // AUDIT TEMPLATES MODULE LOGIC (Denetim Şablonları)
    // ============================================================
    function initTemplatesEvents() {
      const templatesSearchInput = document.getElementById('templates-search-input');
      const templatesTypeFilter = document.getElementById('templates-type-filter');
      const templatesStatusFilter = document.getElementById('templates-status-filter');
      const btnAddTemplateTrigger = document.getElementById('btn-add-template-trigger');
      const btnCopyTemplateTrigger = document.getElementById('btn-copy-template-trigger');
      
      const templateModalBackdrop = document.getElementById('template-modal-backdrop');
      const btnCloseTemplateModal = document.getElementById('btn-close-template-modal');
      const btnCancelTemplateModal = document.getElementById('btn-cancel-template-modal');
      const templateForm = document.getElementById('template-form');
      
      const templateCopyModalBackdrop = document.getElementById('template-copy-modal-backdrop');
      const btnCloseTemplateCopyModal = document.getElementById('btn-close-template-copy-modal');
      const btnCancelTemplateCopyModal = document.getElementById('btn-cancel-template-copy-modal');
      const templateCopyForm = document.getElementById('template-copy-form');
      
      const templatePreviewModalBackdrop = document.getElementById('template-preview-modal-backdrop');
      const btnCloseTemplatePreviewModal = document.getElementById('btn-close-template-preview-modal');
      const btnCloseTemplatePreviewFooter = document.getElementById('btn-close-template-preview-footer');
      
      const btnModalTabGenel = document.getElementById('btn-modal-tab-genel');
      const btnModalTabSoru = document.getElementById('btn-modal-tab-soru');
      const btnModalAddCategory = document.getElementById('btn-modal-add-category');

      // Search & Filters
      if (templatesSearchInput) {
        templatesSearchInput.addEventListener('input', (e) => {
          templatesSearchQuery = e.target.value.toLowerCase().trim();
          templatesCurrentPage = 1;
          renderTemplatesData();
        });
      }

      if (templatesTypeFilter) {
        templatesTypeFilter.addEventListener('change', (e) => {
          
          templatesCurrentPage = 1;
          renderTemplatesData();
        });
      }

      if (templatesStatusFilter) {
        templatesStatusFilter.addEventListener('change', (e) => {
          
          templatesCurrentPage = 1;
          renderTemplatesData();
        });
      }

      // Tab switching inside form modal
      if (btnModalTabGenel) {
        btnModalTabGenel.addEventListener('click', (e) => {
          e.preventDefault();
          switchTemplateModalTab('genel');
        });
      }

      if (btnModalTabSoru) {
        btnModalTabSoru.addEventListener('click', (e) => {
          e.preventDefault();
          switchTemplateModalTab('soru');
        });
      }

      // Add Category
      if (btnModalAddCategory) {
        btnModalAddCategory.addEventListener('click', () => {
          templatesModalQuestionsData.push({
            category: "Yeni Kategori",
            items: [
              { text: "Yeni soru kriteri...", weight: 10 }
            ]
          });
          renderModalQuestions();
        });
      }

      // Add template trigger (inline)
      if (btnAddTemplateTrigger) {
        btnAddTemplateTrigger.addEventListener('click', () => {
          if (window.templatesGrid) {
            window.templatesGrid.insertRow();
          }
        });
      }

      // Close templates modal
      if (btnCloseTemplateModal) {
        btnCloseTemplateModal.addEventListener('click', () => {
          templateModalBackdrop.classList.remove('active');
        });
      }
      if (btnCancelTemplateModal) {
        btnCancelTemplateModal.addEventListener('click', () => {
          templateModalBackdrop.classList.remove('active');
        });
      }

      // Form submit (Add / Edit)
      if (templateForm) {
        templateForm.addEventListener('submit', (e) => {
          e.preventDefault();
          
          const db = getData();
          if (!db.defAuditTemplates) db.defAuditTemplates = [];
          
          const name = document.getElementById('modal-template-name').value.trim();
          const desc = document.getElementById('modal-template-desc').value.trim();
          const type = document.getElementById('modal-template-type').value;
          const source = document.getElementById('modal-template-source').value.trim();
          const version = document.getElementById('modal-template-version').value.trim();
          const duration = document.getElementById('modal-template-duration').value.trim();
          const difficulty = document.getElementById('modal-template-difficulty').value;
          const status = document.getElementById('modal-template-status').value;
          
          // Read scopes
          const scopes = [];
          document.querySelectorAll('.modal-template-scope-check:checked').forEach(chk => {
            scopes.push(chk.value);
          });
          
          // Calculate total questions count
          let qCount = 0;
          templatesModalQuestionsData.forEach(c => {
            qCount += c.items.length;
          });

          // Resolve audit type string label
          const matchedType = (db.defAuditTypes || []).find(t => t.id === type);
          const typeLabel = matchedType ? matchedType.tr : type;
          
          const nowStr = new Date().toLocaleDateString('tr-TR');
          
          if (templatesEditingId) {
            // Edit mode
            const index = db.defAuditTemplates.findIndex(t => t.id === templatesEditingId);
            if (index !== -1) {
              const existing = db.defAuditTemplates[index];
              db.defAuditTemplates[index] = {
                ...existing,
                name: name,
                desc: desc,
                auditType: typeLabel,
                auditTypeCode: type,
                source: source,
                version: version,
                questionsCount: qCount,
                lastUpdateDate: nowStr,
                lastUpdateUser: "Ahmet Yılmaz",
                status: status,
                duration: duration,
                difficulty: difficulty,
                scope: scopes,
                questions: templatesModalQuestionsData
              };
              addLogEntry(db, "Ayarlar", "Şablon Güncelleme", `"${name}" denetim şablonu güncellendi.`);
            }
          } else {
            // Add mode
            const newId = db.defAuditTemplates.length > 0 ? Math.max(...db.defAuditTemplates.map(t => t.id)) + 1 : 1;
            db.defAuditTemplates.push({
              id: newId,
              name: name,
              desc: desc,
              auditType: typeLabel,
              auditTypeCode: type,
              source: source,
              version: version,
              questionsCount: qCount,
              lastUpdateDate: nowStr,
              lastUpdateUser: "Ahmet Yılmaz",
              status: status,
              createdDate: nowStr + " 10:00",
              createdUser: "Ahmet Yılmaz",
              duration: duration,
              difficulty: difficulty,
              scope: scopes,
              questions: templatesModalQuestionsData
            });
            addLogEntry(db, "Ayarlar", "Şablon Ekleme", `"${name}" adında yeni denetim şablonu eklendi.`);
          }
          
          saveData(db);
          templateModalBackdrop.classList.remove('active');
          renderTemplatesData();
          showToast("Şablon başarıyla kaydedildi.", "success");
        });
      }

      // Copy template modal trigger
      if (btnCopyTemplateTrigger) {
        btnCopyTemplateTrigger.addEventListener('click', () => {
          const db = getData();
          const list = db.defAuditTemplates || [];
          const sourceSelect = document.getElementById('modal-copy-source-id');
          
          if (list.length === 0) {
            alert("Kopyalanacak şablon bulunamadı.");
            return;
          }
          
          sourceSelect.innerHTML = list.map(t => `<option value="${t.id}">${t.name}</option>`).join('');
          document.getElementById('modal-copy-new-name').value = list[0].name + " (Kopya)";
          
          sourceSelect.onchange = (e) => {
            const selected = list.find(t => t.id == e.target.value);
            if (selected) {
              document.getElementById('modal-copy-new-name').value = selected.name + " (Kopya)";
            }
          };
          
          templateCopyModalBackdrop.classList.add('active');
        });
      }

      if (btnCloseTemplateCopyModal) {
        btnCloseTemplateCopyModal.addEventListener('click', () => {
          templateCopyModalBackdrop.classList.remove('active');
        });
      }
      if (btnCancelTemplateCopyModal) {
        btnCancelTemplateCopyModal.addEventListener('click', () => {
          templateCopyModalBackdrop.classList.remove('active');
        });
      }

      // Copy Form Submit
      if (templateCopyForm) {
        templateCopyForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const db = getData();
          const sourceId = parseInt(document.getElementById('modal-copy-source-id').value);
          const newName = document.getElementById('modal-copy-new-name').value.trim();
          
          const sourceTemplate = (db.defAuditTemplates || []).find(t => t.id === sourceId);
          if (!sourceTemplate) {
            alert("Kaynak şablon bulunamadı.");
            return;
          }
          
          const newId = db.defAuditTemplates.length > 0 ? Math.max(...db.defAuditTemplates.map(t => t.id)) + 1 : 1;
          const nowStr = new Date().toLocaleDateString('tr-TR');
          
          // Deep clone questions array
          const questionsCopy = sourceTemplate.questions ? JSON.parse(JSON.stringify(sourceTemplate.questions)) : [];
          
          db.defAuditTemplates.push({
            ...sourceTemplate,
            id: newId,
            name: newName,
            version: "1.0",
            lastUpdateDate: nowStr,
            lastUpdateUser: "Ahmet Yılmaz",
            createdDate: nowStr + " 10:00",
            createdUser: "Ahmet Yılmaz",
            questions: questionsCopy
          });
          
          addLogEntry(db, "Ayarlar", "Şablon Kopyalama", `"${sourceTemplate.name}" şablonu "${newName}" adıyla kopyalandı.`);
          saveData(db);
          templateCopyModalBackdrop.classList.remove('active');
          renderTemplatesData();
          alert("Şablon başarıyla kopyalandı.");
        });
      }

      // Close Preview Modals
      if (btnCloseTemplatePreviewModal) {
        btnCloseTemplatePreviewModal.addEventListener('click', () => {
          templatePreviewModalBackdrop.classList.remove('active');
        });
      }
      if (btnCloseTemplatePreviewFooter) {
        btnCloseTemplatePreviewFooter.addEventListener('click', () => {
          templatePreviewModalBackdrop.classList.remove('active');
        });
      }

    }

    function switchTemplateModalTab(tabName) {
      templatesActiveModalTab = tabName;
      const tabGenelBtn = document.getElementById('btn-modal-tab-genel');
      const tabSoruBtn = document.getElementById('btn-modal-tab-soru');
      const tabGenelContent = document.getElementById('modal-tab-genel-content');
      const tabSoruContent = document.getElementById('modal-tab-soru-content');
      
      if (tabName === 'genel') {
        tabGenelBtn.classList.add('active');
        tabSoruBtn.classList.remove('active');
        tabGenelContent.style.display = 'block';
        tabSoruContent.style.display = 'none';
      } else {
        tabGenelBtn.classList.remove('active');
        tabSoruBtn.classList.add('active');
        tabGenelContent.style.display = 'none';
        tabSoruContent.style.display = 'block';
        renderModalQuestions();
      }
    }

    function populateModalTypeSelect(selectedCode = "") {
      const db = getData();
      const select = document.getElementById('modal-template-type');
      if (select) {
        select.innerHTML = (db.defAuditTypes || []).map(t => 
          `<option value="${t.id}" ${t.id === selectedCode ? 'selected' : ''}>${t.tr}</option>`
        ).join('');
      }
    }

    function renderModalQuestions() {
      const container = document.getElementById('modal-template-question-sections-container');
      if (!container) return;
      
      if (templatesModalQuestionsData.length === 0) {
        container.innerHTML = '<div class="u-cb926263">Henüz hiç kategori eklenmemiş. Lütfen "Yeni Kategori Ekle" butonuna basın.</div>';
        return;
      }
      
      let html = "";
      templatesModalQuestionsData.forEach((cat, cIdx) => {
        html += `
          <div class="template-modal-category-card" data-category-index="${cIdx}">
            <div class="template-modal-category-header">
              <div class="template-modal-category-title">
                <i data-lucide="folder" class="u-88eb88e9"></i>
                <input type="text" class="details-input category-title-input u-1ddc5707" value="${cat.category}" placeholder="Kategori Adı..." data-idx="${cIdx}" />
              </div>
              <div class="template-modal-category-actions">
                <button type="button" class="btn btn-secondary btn-xs btn-modal-add-question" data-idx="${cIdx}">
                  <i data-lucide="plus" class="settings-tab-icon"></i>Soru Ekle
                </button>
                <button type="button" class="btn-icon-danger btn-modal-remove-category" data-idx="${cIdx}">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </div>
            <div class="template-modal-questions-list">`;
            
        if (cat.items.length === 0) {
          html += '<div class="u-040ea44a">Bu kategoride soru bulunmuyor.</div>';
        } else {
          cat.items.forEach((q, qIdx) => {
            html += `
              <div class="template-modal-question-item">
                <i data-lucide="grip-vertical" class="u-d2ca1bd4"></i>
                <input type="text" class="template-modal-question-text question-text-input" placeholder="Soru açıklamasını girin..." value="${q.text}" data-cat-idx="${cIdx}" data-q-idx="${qIdx}" />
                <input type="number" class="template-modal-question-weight question-weight-input" placeholder="Ağırlık" min="1" max="100" value="${q.weight || 10}" data-cat-idx="${cIdx}" data-q-idx="${qIdx}" />
                <div class="template-modal-question-actions">
                  <button type="button" class="btn-icon-danger btn-modal-remove-question" data-cat-idx="${cIdx}" data-q-idx="${qIdx}">
                    <i data-lucide="x"></i>
                  </button>
                </div>
              </div>`;
          });
        }
        
        html += `
            </div>
          </div>`;
      });
      
      container.innerHTML = html;
      lucide.createIcons();
      
      // Bind event listeners to input fields
      container.querySelectorAll('.category-title-input').forEach(input => {
        input.addEventListener('change', (e) => {
          const idx = parseInt(e.target.getAttribute('data-idx'));
          templatesModalQuestionsData[idx].category = e.target.value.trim() || "Kategori";
        });
      });

      container.querySelectorAll('.question-text-input').forEach(input => {
        input.addEventListener('change', (e) => {
          const catIdx = parseInt(e.target.getAttribute('data-cat-idx'));
          const qIdx = parseInt(e.target.getAttribute('data-q-idx'));
          templatesModalQuestionsData[catIdx].items[qIdx].text = e.target.value.trim() || "";
        });
      });

      container.querySelectorAll('.question-weight-input').forEach(input => {
        input.addEventListener('change', (e) => {
          const catIdx = parseInt(e.target.getAttribute('data-cat-idx'));
          const qIdx = parseInt(e.target.getAttribute('data-q-idx'));
          templatesModalQuestionsData[catIdx].items[qIdx].weight = parseInt(e.target.value) || 10;
        });
      });

      // Bind buttons actions
      container.querySelectorAll('.btn-modal-add-question').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-idx'));
          templatesModalQuestionsData[idx].items.push({ text: "", weight: 10 });
          renderModalQuestions();
        });
      });

      container.querySelectorAll('.btn-modal-remove-category').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const idx = parseInt(e.currentTarget.getAttribute('data-idx'));
          if (confirm("Bu kategoriyi ve içindeki tüm soruları silmek istediğinize emin misiniz?")) {
            templatesModalQuestionsData.splice(idx, 1);
            renderModalQuestions();
          }
        });
      });

      container.querySelectorAll('.btn-modal-remove-question').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const catIdx = parseInt(e.currentTarget.getAttribute('data-cat-idx'));
          const qIdx = parseInt(e.currentTarget.getAttribute('data-q-idx'));
          templatesModalQuestionsData[catIdx].items.splice(qIdx, 1);
          renderModalQuestions();
        });
      });
    }

    function renderTemplatesData() {
      const db = getData();
      const templatesList = db.defAuditTemplates || [];
      
      // Populate type filter
      const typeFilterSelect = document.getElementById('templates-type-filter');
      if (typeFilterSelect && typeFilterSelect.options.length <= 1) {
        typeFilterSelect.innerHTML = '<option value="">Tüm Denetim Türleri</option>' + 
          (db.defAuditTypes || []).map(t => `<option value="${t.tr}">${t.tr}</option>`).join('');
      }

      // Stats counts
      const totalCount = templatesList.length;
      const activeCount = templatesList.filter(t => t.status === "Aktif").length;
      const passiveCount = templatesList.filter(t => t.status === "Pasif").length;
      const draftCount = templatesList.filter(t => t.status === "Taslak").length;
      
      const statsTotalEl = document.getElementById('stats-total-templates');
      if (statsTotalEl) statsTotalEl.textContent = totalCount;
      const statsActiveEl = document.getElementById('stats-active-templates');
      if (statsActiveEl) statsActiveEl.textContent = activeCount;
      const statsPassiveEl = document.getElementById('stats-passive-templates');
      if (statsPassiveEl) statsPassiveEl.textContent = passiveCount;
      const statsDraftEl = document.getElementById('stats-draft-templates');
      if (statsDraftEl) statsDraftEl.textContent = draftCount;

      // Filter logic
      const searchInput = document.getElementById('templates-search-input');
      const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';
      const typeSelect = document.getElementById('templates-type-filter');
      const typeVal = typeSelect ? typeSelect.value : '';
      const statusSelect = document.getElementById('templates-status-filter');
      const statusVal = statusSelect ? statusSelect.value : '';
      
      let filtered = templatesList.filter(t => {
        const matchesSearch = t.name.toLowerCase().includes(searchVal) || (t.desc && t.desc.toLowerCase().includes(searchVal)) || (t.source && t.source.toLowerCase().includes(searchVal));
        const matchesType = typeVal === "" || t.auditType === typeVal;
        const matchesStatus = statusVal === "" || t.status === statusVal;
        return matchesSearch && matchesType && matchesStatus;
      });

      // Initialize Grid if not yet created
      if (!window.templatesGrid) {
        window.templatesGrid = new PremiumGrid({
          containerId: 'templates-table-body',
          paginationId: 'templates-pagination',
          statsId: 'templates-pagination-stats',
          gridType: 'denetim-sablonlari',
          pageSize: 10,
          columns: [
            {
              key: 'name',
              label: 'Şablon Adı / Açıklama',
              editable: true,
              required: true,
              render: (val, row) => `
                <div class="template-name-text" style="font-weight: 600; color: #1e293b;">${row.name || ''}</div>
                <div class="template-desc-text" style="font-size: 11px; color: #64748b;">${row.desc || ''}</div>
              `
            },
            {
              key: 'auditType',
              label: 'Denetim Türü',
              editable: true,
              required: true,
              type: 'select',
              options: () => {
                const db = getData();
                return (db.defAuditTypes || []).map(t => ({ value: t.tr, text: t.tr }));
              },
              render: (val, row) => {
                const db = getData();
                const matchedType = (db.defAuditTypes || []).find(t => t.tr === val);
                const color = matchedType ? (matchedType.color || "#2563eb") : "#4f46e5";
                return `<span class="badge-audit-type" style="background-color: ${color}15; color: ${color}; font-weight: 600; padding: 4px 8px; border-radius: 4px;">${val || ''}</span>`;
              }
            },
            {
              key: 'source',
              label: 'Referans / Kaynak',
              editable: true,
              render: (val) => val || '-'
            },
            {
              key: 'version',
              label: 'Versiyon',
              editable: true,
              render: (val) => `v${val || '1.0'}`
            },
            {
              key: 'questionsCount',
              label: 'Soru Sayısı',
              editable: false,
              defaultValue: 0,
              style: 'text-align: center; font-weight: 600; color: #334155;',
              render: (val) => `<strong>${val || 0} Soru</strong>`
            },
            {
              key: 'lastUpdateDate',
              label: 'Son Güncelleme',
              editable: false,
              render: (val, row) => `
                <div class="template-last-update-user" style="font-weight: 500; color: #334155;">${row.lastUpdateDate || '-'}</div>
                <div class="template-last-update-date" style="font-size: 11px; color: #64748b;">${row.lastUpdateUser || '-'}</div>
              `
            },
            {
              key: 'status',
              label: 'Durum',
              editable: true,
              type: 'select',
              options: ['Aktif', 'Pasif', 'Taslak'],
              render: (val) => {
                const badgeColor = val === "Aktif" ? "badge-success" : (val === "Pasif" ? "badge-danger" : "badge-warning");
                return `<span class="badge ${badgeColor}" style="font-weight: 600; padding: 4px 8px; border-radius: 4px;">${val || 'Aktif'}</span>`;
              }
            }
          ],
          customActions: [
            {
              name: 'relate-questions',
              class: 'sh-action-btn--info',
              title: 'Soru İlişkilendir',
              icon: '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-link"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
              onClick: (id, row) => {
                openQuestionsRelationView(id);
              }
            }
          ],
          onSave: (rowData, isNew) => {
            const db = getData();
            if (!rowData.name || !rowData.name.trim()) {
              showToast('Lütfen Şablon Adı alanını doldurunuz.', 'danger');
              window.templatesGrid.render();
              return;
            }

            const nowStr = new Date().toLocaleDateString('tr-TR');

            if (isNew) {
              const numericIds = db.defAuditTemplates.map(t => Number(t.id)).filter(id => !isNaN(id));
              const newId = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1;

              const defaultQuestions = [
                {
                  category: "Genel Değerlendirme",
                  items: [
                    { text: "İlgili operasyonel süreç standartlara uygun olarak yürütülüyor mu?", weight: 10 }
                  ]
                }
              ];

              db.defAuditTemplates.unshift({
                id: newId,
                name: rowData.name.trim(),
                desc: rowData.desc || '',
                auditType: rowData.auditType || (db.defAuditTypes.length > 0 ? db.defAuditTypes[0].tr : ''),
                source: rowData.source || 'Kurumsal',
                version: rowData.version || '1.0',
                questionsCount: 1,
                lastUpdateDate: nowStr,
                lastUpdateUser: "Ahmet Yılmaz",
                status: rowData.status || 'Aktif',
                createdDate: nowStr + " 10:00",
                createdUser: "Ahmet Yılmaz",
                duration: "1 gün",
                difficulty: "Orta",
                scope: ["Tedarikçi", "Lojistik"],
                questions: defaultQuestions
              });
              
              addLogEntry(db, "Ayarlar", "Şablon Ekleme", `"${rowData.name}" adında yeni denetim şablonu eklendi.`);
              showToast("Yeni şablon başarıyla eklendi.", "success");
            } else {
              const idx = db.defAuditTemplates.findIndex(t => t.id === parseInt(rowData.id));
              if (idx !== -1) {
                const existing = db.defAuditTemplates[idx];
                db.defAuditTemplates[idx] = {
                  ...existing,
                  name: rowData.name.trim(),
                  desc: rowData.desc || '',
                  auditType: rowData.auditType,
                  source: rowData.source || 'Kurumsal',
                  version: rowData.version || '1.0',
                  lastUpdateDate: nowStr,
                  lastUpdateUser: "Ahmet Yılmaz",
                  status: rowData.status || 'Aktif'
                };
                addLogEntry(db, "Ayarlar", "Şablon Güncelleme", `"${rowData.name}" denetim şablonu güncellendi.`);
                showToast("Şablon başarıyla güncellendi.", "success");
              }
            }

            saveData(db);
            renderTemplatesData();
          },
          onDelete: (id) => {
            const db = getData();
            const idx = db.defAuditTemplates.findIndex(t => t.id === parseInt(id));
            if (idx !== -1) {
              const name = db.defAuditTemplates[idx].name;
              db.defAuditTemplates.splice(idx, 1);
              addLogEntry(db, "Ayarlar", "Şablon Silme", `"${name}" denetim şablonu silindi.`);
              saveData(db);
              showToast("Şablon silindi.", "success");
            }
            renderTemplatesData();
          }
        });
      }

      window.templatesGrid.setData(filtered);
    }

    // --- Soru İlişkilendirme (Question Assignment) Module Logic ---

    function getFriendlyCategoryLabel(catKey) {
      const categories = {
        'is-sagligi': 'İş Sağlığı & Güvenlik',
        'yangin': 'Yangın Güvenliği',
        'kalite': 'Kalite Yönetimi',
        'cevre': 'Çevre',
        'elektrik': 'Elektrik Güvenliği',
        'genel': 'Genel'
      };
      return categories[catKey] || catKey || 'Genel';
    }

    function getFriendlyTypeLabel(typeKey) {
      const types = {
        'evet-hayir': 'Evet/Hayır',
        'coktan-secmeli': 'Çoktan Seçmeli',
        'metin': 'Metin',
        'puan': 'Puan'
      };
      return types[typeKey] || typeKey || 'Evet/Hayır';
    }

    function updatePoolMasterCheckboxState() {
      const masterChk = document.getElementById('sh-rel-pool-select-all');
      if (!masterChk) return;
      
      const visibleChks = document.querySelectorAll('.rel-pool-row-chk');
      if (visibleChks.length === 0) {
        masterChk.checked = false;
        return;
      }
      
      let allChecked = true;
      visibleChks.forEach(chk => {
        if (!chk.checked) allChecked = false;
      });
      masterChk.checked = allChecked;
    }

    function updateRelationStats() {
      const db = getData();
      const template = (db.defAuditTemplates || []).find(t => t.id === relActiveTemplateId);
      if (!template) return;
      
      const heading = document.getElementById('sh-rel-title-heading');
      if (heading) heading.textContent = `${template.name} – Soru Ekle / İlişkilendir`;
      
      const breadcrumb = document.getElementById('sh-rel-breadcrumb-name');
      if (breadcrumb) breadcrumb.textContent = template.name;
      
      const statTemplateName = document.getElementById('sh-rel-stat-template-name');
      if (statTemplateName) statTemplateName.textContent = template.name;
      
      const statTotalQuestions = document.getElementById('sh-rel-stat-total-questions');
      if (statTotalQuestions) statTotalQuestions.textContent = relTemplateQuestions.length;
      
      const statLinkedQuestions = document.getElementById('sh-rel-stat-linked-questions');
      if (statLinkedQuestions) statLinkedQuestions.textContent = relTemplateQuestions.length;
      
      const statRemainingSlots = document.getElementById('sh-rel-stat-remaining-slots');
      if (statRemainingSlots) {
        const limit = 200;
        statRemainingSlots.textContent = Math.max(0, limit - relTemplateQuestions.length);
      }
    }

    function renderPoolQuestions() {
      const db = getData();
      const pool = db.soruHavuzu || [];
      
      // Left pane lists questions in pool that are NOT in the template
      const templateIds = new Set(relTemplateQuestions.map(q => q.id));
      let filtered = pool.filter(q => !templateIds.has(q.id));
      
      // Apply search query filter
      if (relPoolSearchQuery) {
        const sq = relPoolSearchQuery.toLowerCase();
        filtered = filtered.filter(q => 
          (q.id && q.id.toLowerCase().includes(sq)) || 
          (q.text && q.text.toLowerCase().includes(sq)) ||
          (q.tags && q.tags.some(t => t.toLowerCase().includes(sq)))
        );
      }
      
      // Apply category filter
      if (relPoolCategoryFilter) {
        filtered = filtered.filter(q => q.category === relPoolCategoryFilter);
      }
      
      // Apply type filter
      if (relPoolTypeFilter) {
        filtered = filtered.filter(q => q.type === relPoolTypeFilter);
      }
      
      // Update pool total count stats label
      const poolTotalLabel = document.getElementById('sh-rel-pool-total-count');
      if (poolTotalLabel) poolTotalLabel.textContent = filtered.length;
      
      // Pagination
      const totalCount = filtered.length;
      const totalPages = Math.ceil(totalCount / relPoolPageSize) || 1;
      if (relPoolCurrentPage > totalPages) relPoolCurrentPage = totalPages;
      if (relPoolCurrentPage < 1) relPoolCurrentPage = 1;
      
      const start = (relPoolCurrentPage - 1) * relPoolPageSize;
      const end = Math.min(start + relPoolPageSize, totalCount);
      const paginated = filtered.slice(start, end);
      
      // Update pagination labels
      const resultCountLabel = document.getElementById('sh-rel-pool-result-count');
      if (resultCountLabel) {
        resultCountLabel.textContent = totalCount > 0 ? `${start + 1} - ${end} / ${totalCount} soru` : '0 kayıt';
      }
      const pageInfoLabel = document.getElementById('sh-rel-pool-page-info');
      if (pageInfoLabel) {
        pageInfoLabel.textContent = `Sayfa ${relPoolCurrentPage} / ${totalPages}`;
      }
      
      // Render tbody
      const tbody = document.getElementById('sh-rel-pool-tbody');
      if (!tbody) return;
      
      if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="sh-table-empty-cell">Arama kriterlerine uygun soru bulunamadı.</td></tr>`;
        return;
      }
      
      let html = '';
      paginated.forEach(q => {
        const isChecked = relPoolSelectedIds.has(q.id) ? 'checked' : '';
        const catLabel = getFriendlyCategoryLabel(q.category);
        const typeLabel = getFriendlyTypeLabel(q.type);
        
        html += `
          <tr data-id="${q.id}" draggable="true" class="sh-rel-draggable-row">
            <td class="sh-rel-th-chk">
              <input type="checkbox" class="rel-pool-row-chk" data-id="${q.id}" ${isChecked} />
            </td>
            <td class="sh-rel-th-code">${q.id || '-'}</td>
            <td class="sh-rel-th-text">${q.text}</td>
            <td class="sh-rel-th-cat">${catLabel}</td>
            <td class="sh-rel-th-type">${typeLabel}</td>
          </tr>
        `;
      });
      
      tbody.innerHTML = html;
      
      // Bind checkbox change events
      tbody.querySelectorAll('.rel-pool-row-chk').forEach(chk => {
        chk.addEventListener('change', (e) => {
          const id = e.target.getAttribute('data-id');
          if (e.target.checked) {
            relPoolSelectedIds.add(id);
          } else {
            relPoolSelectedIds.delete(id);
          }
          updatePoolMasterCheckboxState();
        });
      });
      
      // Bind dragstart events
      tbody.querySelectorAll('.sh-rel-draggable-row').forEach(row => {
        row.addEventListener('dragstart', (e) => {
          const id = row.getAttribute('data-id');
          e.dataTransfer.setData('text/plain', id);
          row.classList.add('dragging');
        });
        row.addEventListener('dragend', () => {
          row.classList.remove('dragging');
        });
      });
      
      updatePoolMasterCheckboxState();
    }

    function renderTemplateQuestions() {
      let filtered = [...relTemplateQuestions];
      
      const templateTotalLabel = document.getElementById('sh-rel-template-total-count');
      if (templateTotalLabel) templateTotalLabel.textContent = filtered.length;
      
      // Pagination
      const totalCount = filtered.length;
      const totalPages = Math.ceil(totalCount / relTemplatePageSize) || 1;
      if (relTemplateCurrentPage > totalPages) relTemplateCurrentPage = totalPages;
      if (relTemplateCurrentPage < 1) relTemplateCurrentPage = 1;
      
      const start = (relTemplateCurrentPage - 1) * relTemplatePageSize;
      const end = Math.min(start + relTemplatePageSize, totalCount);
      const paginated = filtered.slice(start, end);
      
      const resultCountLabel = document.getElementById('sh-rel-template-result-count');
      if (resultCountLabel) {
        resultCountLabel.textContent = totalCount > 0 ? `${start + 1} - ${end} / ${totalCount} soru` : '0 kayıt';
      }
      const pageInfoLabel = document.getElementById('sh-rel-template-page-info');
      if (pageInfoLabel) {
        pageInfoLabel.textContent = `Sayfa ${relTemplateCurrentPage} / ${totalPages}`;
      }
      
      const tbody = document.getElementById('sh-rel-template-tbody');
      if (!tbody) return;
      
      if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="sh-table-empty-cell">Henüz bu şablona soru eklenmemiş. Havuzdan soru ekleyin.</td></tr>`;
        return;
      }
      
      let html = '';
      paginated.forEach((q, index) => {
        const globalIndex = start + index + 1;
        const catLabel = getFriendlyCategoryLabel(q.category);
        const typeLabel = getFriendlyTypeLabel(q.type);
        
        html += `
          <tr data-id="${q.id}" class="sh-rel-template-row">
            <td class="sh-rel-th-drag">
              <span class="sh-rel-row-index">${globalIndex}</span>
            </td>
            <td class="sh-rel-th-code">${q.id || '-'}</td>
            <td class="sh-rel-th-text">${q.text}</td>
            <td class="sh-rel-th-cat">${catLabel}</td>
            <td class="sh-rel-th-type">${typeLabel}</td>
            <td class="sh-rel-th-actions">
              <button class="sh-rel-td-btn danger sh-rel-row-remove-btn" data-id="${q.id}" title="Şablondan Çıkar">
                <i data-lucide="x"></i>
              </button>
            </td>
          </tr>
        `;
      });
      
      tbody.innerHTML = html;
      lucide.createIcons();
      
      tbody.querySelectorAll('.sh-rel-row-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-id');
          removeQuestionFromTemplate(id);
        });
      });
    }

    function addQuestionsToTemplate(ids) {
      const db = getData();
      const pool = db.soruHavuzu || [];
      
      let addedCount = 0;
      ids.forEach(id => {
        const q = pool.find(item => item.id === id);
        if (q && !relTemplateQuestions.some(item => item.id === id)) {
          relTemplateQuestions.push({ ...q });
          addedCount++;
        }
      });
      
      if (addedCount > 0) {
        showToast(`${addedCount} soru şablona eklendi.`, "success");
        relPoolSelectedIds.clear();
        renderPoolQuestions();
        renderTemplateQuestions();
        updateRelationStats();
      }
    }

    function removeQuestionFromTemplate(id) {
      const index = relTemplateQuestions.findIndex(q => q.id === id);
      if (index !== -1) {
        const q = relTemplateQuestions[index];
        relTemplateQuestions.splice(index, 1);
        showToast(`"${q.text.substring(0, 30)}..." şablondan çıkarıldı.`, "info");
        
        renderPoolQuestions();
        renderTemplateQuestions();
        updateRelationStats();
      }
    }

    function openTemplatePreview(templateId, tempQuestions) {
      const db = getData();
      const template = (db.defAuditTemplates || []).find(t => t.id === templateId);
      if (!template) return;
      
      document.getElementById('template-preview-modal-title').textContent = `${template.name} – Önizleme`;
      document.getElementById('template-preview-desc').textContent = template.desc || 'Açıklama bulunmuyor.';
      document.getElementById('template-preview-type').textContent = template.auditType || '-';
      document.getElementById('template-preview-source').textContent = template.source || '-';
      document.getElementById('template-preview-version').textContent = `v${template.version || '1.0'}`;
      document.getElementById('template-preview-duration').textContent = template.duration || '-';
      document.getElementById('template-preview-difficulty').textContent = template.difficulty || '-';
      
      const container = document.getElementById('template-preview-questions-container');
      if (container) {
        const questionsToUse = tempQuestions || [];
        if (questionsToUse.length === 0) {
          container.innerHTML = '<div class="sh-preview-empty">Bu şablona henüz hiç soru eklenmemiş.</div>';
        } else {
          const groups = {};
          questionsToUse.forEach(q => {
            const cat = q.category || 'genel';
            if (!groups[cat]) groups[cat] = [];
            groups[cat].push(q);
          });
          
          let html = '';
          Object.keys(groups).forEach(catKey => {
            const friendlyCat = getFriendlyCategoryLabel(catKey);
            html += `
              <div class="sh-preview-cat-container">
                <h5 class="sh-preview-cat-title">
                  <i data-lucide="folder" class="sh-preview-cat-icon"></i> ${friendlyCat}
                </h5>
                <ul class="sh-preview-questions-list">
            `;
            groups[catKey].forEach(q => {
              html += `
                <li class="sh-preview-question-item">
                  ${q.text} <span class="sh-preview-question-weight">(Ağırlık: ${q.weight || 10})</span>
                </li>
              `;
            });
            html += `
                </ul>
              </div>
            `;
          });
          container.innerHTML = html;
          lucide.createIcons();
        }
      }
      
      document.getElementById('template-preview-modal-backdrop').classList.add('active');
    }

    function saveTemplateQuestionsRelation() {
      if (!relActiveTemplateId) return;
      
      const db = getData();
      const templateIndex = db.defAuditTemplates.findIndex(t => t.id === relActiveTemplateId);
      if (templateIndex === -1) {
        showToast("Şablon bulunamadı.", "error");
        return;
      }
      
      const template = db.defAuditTemplates[templateIndex];
      
      // Group template questions by category for standard structure
      const groups = {};
      relTemplateQuestions.forEach(q => {
        const catKey = q.category || 'genel';
        if (!groups[catKey]) groups[catKey] = [];
        groups[catKey].push(q);
      });
      
      const questionsArray = Object.keys(groups).map(catKey => {
        const friendlyCat = getFriendlyCategoryLabel(catKey);
        return {
          category: friendlyCat,
          items: groups[catKey].map(q => ({
            id: q.id,
            text: q.text,
            weight: q.weight || 10,
            type: q.type || 'evet-hayir'
          }))
        };
      });
      
      db.defAuditTemplates[templateIndex] = {
        ...template,
        questionsCount: relTemplateQuestions.length,
        questions: questionsArray,
        lastUpdateDate: new Date().toLocaleDateString('tr-TR'),
        lastUpdateUser: 'Ahmet Yılmaz'
      };
      
      if (!db.soruHavuzu) db.soruHavuzu = [];
      const templateName = template.name;
      const relQuestionIds = new Set(relTemplateQuestions.map(q => q.id));
      
      db.soruHavuzu.forEach(q => {
        if (!q.templates) q.templates = [];
        if (relQuestionIds.has(q.id)) {
          if (!q.templates.includes(templateName)) {
            q.templates.push(templateName);
          }
        } else {
          q.templates = q.templates.filter(tName => tName !== templateName);
        }
      });
      
      saveData(db);
      
      showToast("Şablon soru ilişkilendirmesi başarıyla kaydedildi.", "success");
      
      relActiveTemplateId = null;
      relPoolSelectedIds.clear();
      relTemplateSelectedIds.clear();
      
      navigateToView('denetim-sablonlari');
      renderTemplatesData();
    }

    function initQuestionsRelationEvents() {
      if (relEventsInitialized) return;
      
      const searchPool = document.getElementById('sh-rel-pool-search');
      const catFilter = document.getElementById('sh-rel-pool-filter-cat');
      const typeFilter = document.getElementById('sh-rel-pool-filter-type');
      const filterBtn = document.getElementById('sh-rel-pool-filter-btn');
      const poolRefresh = document.getElementById('sh-rel-pool-refresh');
      const templateRefresh = document.getElementById('sh-rel-template-refresh');
      const masterChk = document.getElementById('sh-rel-pool-select-all');
      
      const poolPrev = document.getElementById('sh-rel-pool-prev');
      const poolNext = document.getElementById('sh-rel-pool-next');
      const poolPageSizeSelect = document.getElementById('sh-rel-pool-page-size');
      
      const templatePrev = document.getElementById('sh-rel-template-prev');
      const templateNext = document.getElementById('sh-rel-template-next');
      const templatePageSizeSelect = document.getElementById('sh-rel-template-page-size');
      
      const btnAddSelected = document.getElementById('sh-rel-btn-add-selected');
      const btnRemoveSelected = document.getElementById('sh-rel-btn-remove-selected');
      const btnAddAll = document.getElementById('sh-rel-btn-add-all');
      const btnRemoveAll = document.getElementById('sh-rel-btn-remove-all');
      
      const btnSave = document.getElementById('sh-rel-btn-save');
      const btnPreview = document.getElementById('sh-rel-btn-preview');
      
      if (searchPool) {
        searchPool.addEventListener('input', (e) => {
          relPoolSearchQuery = e.target.value.trim();
          relPoolCurrentPage = 1;
          renderPoolQuestions();
        });
      }
      
      if (catFilter) {
        catFilter.addEventListener('change', (e) => {
          relPoolCategoryFilter = e.target.value;
          relPoolCurrentPage = 1;
          renderPoolQuestions();
        });
      }
      
      if (typeFilter) {
        typeFilter.addEventListener('change', (e) => {
          relPoolTypeFilter = e.target.value;
          relPoolCurrentPage = 1;
          renderPoolQuestions();
        });
      }
      
      if (filterBtn) {
        filterBtn.addEventListener('click', () => {
          relPoolCurrentPage = 1;
          renderPoolQuestions();
        });
      }
      
      if (poolRefresh) {
        poolRefresh.addEventListener('click', () => {
          relPoolSearchQuery = '';
          relPoolCategoryFilter = '';
          relPoolTypeFilter = '';
          if (searchPool) searchPool.value = '';
          if (catFilter) catFilter.value = '';
          if (typeFilter) typeFilter.value = '';
          relPoolCurrentPage = 1;
          relPoolSelectedIds.clear();
          renderPoolQuestions();
        });
      }
      
      if (templateRefresh) {
        templateRefresh.addEventListener('click', () => {
          renderTemplateQuestions();
        });
      }
      
      if (masterChk) {
        masterChk.addEventListener('change', (e) => {
          const db = getData();
          const pool = db.soruHavuzu || [];
          const templateIds = new Set(relTemplateQuestions.map(q => q.id));
          let filtered = pool.filter(q => !templateIds.has(q.id));
          
          if (relPoolSearchQuery) {
            const sq = relPoolSearchQuery.toLowerCase();
            filtered = filtered.filter(q => 
              (q.id && q.id.toLowerCase().includes(sq)) || 
              (q.text && q.text.toLowerCase().includes(sq))
            );
          }
          if (relPoolCategoryFilter) {
            filtered = filtered.filter(q => q.category === relPoolCategoryFilter);
          }
          if (relPoolTypeFilter) {
            filtered = filtered.filter(q => q.type === relPoolTypeFilter);
          }
          
          const start = (relPoolCurrentPage - 1) * relPoolPageSize;
          const end = Math.min(start + relPoolPageSize, filtered.length);
          const visible = filtered.slice(start, end);
          
          visible.forEach(q => {
            if (e.target.checked) {
              relPoolSelectedIds.add(q.id);
            } else {
              relPoolSelectedIds.delete(q.id);
            }
          });
          
          renderPoolQuestions();
        });
      }
      
      if (poolPrev) {
        poolPrev.addEventListener('click', () => {
          if (relPoolCurrentPage > 1) {
            relPoolCurrentPage--;
            renderPoolQuestions();
          }
        });
      }
      if (poolNext) {
        poolNext.addEventListener('click', () => {
          const db = getData();
          const pool = db.soruHavuzu || [];
          const templateIds = new Set(relTemplateQuestions.map(q => q.id));
          const filteredCount = pool.filter(q => !templateIds.has(q.id) && 
            (!relPoolSearchQuery || q.text.toLowerCase().includes(relPoolSearchQuery.toLowerCase())) &&
            (!relPoolCategoryFilter || q.category === relPoolCategoryFilter) &&
            (!relPoolTypeFilter || q.type === relPoolTypeFilter)
          ).length;
          
          const maxPages = Math.ceil(filteredCount / relPoolPageSize) || 1;
          if (relPoolCurrentPage < maxPages) {
            relPoolCurrentPage++;
            renderPoolQuestions();
          }
        });
      }
      if (poolPageSizeSelect) {
        poolPageSizeSelect.addEventListener('change', (e) => {
          relPoolPageSize = parseInt(e.target.value);
          relPoolCurrentPage = 1;
          renderPoolQuestions();
        });
      }
      
      if (templatePrev) {
        templatePrev.addEventListener('click', () => {
          if (relTemplateCurrentPage > 1) {
            relTemplateCurrentPage--;
            renderTemplateQuestions();
          }
        });
      }
      if (templateNext) {
        templateNext.addEventListener('click', () => {
          const maxPages = Math.ceil(relTemplateQuestions.length / relTemplatePageSize) || 1;
          if (relTemplateCurrentPage < maxPages) {
            relTemplateCurrentPage++;
            renderTemplateQuestions();
          }
        });
      }
      if (templatePageSizeSelect) {
        templatePageSizeSelect.addEventListener('change', (e) => {
          relTemplatePageSize = parseInt(e.target.value);
          relTemplateCurrentPage = 1;
          renderTemplateQuestions();
        });
      }
      
      if (btnAddSelected) {
        btnAddSelected.addEventListener('click', () => {
          if (relPoolSelectedIds.size === 0) {
            alert("Lütfen önce havuzdan eklenecek soruların yanındaki onay kutularını işaretleyin.");
            return;
          }
          addQuestionsToTemplate(Array.from(relPoolSelectedIds));
        });
      }
      
      if (btnRemoveSelected) {
        btnRemoveSelected.addEventListener('click', () => {
          alert("Lütfen listeden silmek istediğiniz sorunun yanındaki 'x' butonuna tıklayın.");
        });
      }
      
      if (btnAddAll) {
        btnAddAll.addEventListener('click', () => {
          const db = getData();
          const pool = db.soruHavuzu || [];
          const templateIds = new Set(relTemplateQuestions.map(q => q.id));
          const filtered = pool.filter(q => !templateIds.has(q.id) && 
            (!relPoolSearchQuery || q.text.toLowerCase().includes(relPoolSearchQuery.toLowerCase())) &&
            (!relPoolCategoryFilter || q.category === relPoolCategoryFilter) &&
            (!relPoolTypeFilter || q.type === relPoolTypeFilter)
          );
          
          if (filtered.length === 0) {
            alert("Eklenecek soru bulunamadı.");
            return;
          }
          
          if (confirm(`Arama kriterlerine uygun olan tüm ${filtered.length} soruyu bu şablona eklemek istediğinize emin misiniz?`)) {
            addQuestionsToTemplate(filtered.map(q => q.id));
          }
        });
      }
      
      if (btnRemoveAll) {
        btnRemoveAll.addEventListener('click', () => {
          if (relTemplateQuestions.length === 0) {
            alert("Şablonda zaten hiç soru bulunmuyor.");
            return;
          }
          if (confirm("Şablondaki TÜM soruları çıkarmak istediğinize emin misiniz? Bu işlem şablonunuzu boşaltacaktır.")) {
            relTemplateQuestions = [];
            showToast("Şablondaki tüm sorular çıkarıldı.", "info");
            renderPoolQuestions();
            renderTemplateQuestions();
            updateRelationStats();
          }
        });
      }
      
      if (btnPreview) {
        btnPreview.addEventListener('click', () => {
          openTemplatePreview(relActiveTemplateId, relTemplateQuestions);
        });
      }
      
      if (btnSave) {
        btnSave.addEventListener('click', () => {
          saveTemplateQuestionsRelation();
        });
      }
      
      const dropZone = document.getElementById('sh-rel-drag-drop');
      const rightPanel = document.getElementById('sh-rel-panel-template');
      
      if (dropZone) {
        dropZone.addEventListener('dragover', (e) => {
          e.preventDefault();
          dropZone.classList.add('dragover');
        });
        dropZone.addEventListener('dragleave', () => {
          dropZone.classList.remove('dragover');
        });
        dropZone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropZone.classList.remove('dragover');
          const id = e.dataTransfer.getData('text/plain');
          if (id) {
            addQuestionsToTemplate([id]);
          }
        });
      }
      
      if (rightPanel) {
        rightPanel.addEventListener('dragover', (e) => {
          e.preventDefault();
          rightPanel.classList.add('dragover');
        });
        rightPanel.addEventListener('dragleave', () => {
          rightPanel.classList.remove('dragover');
        });
        rightPanel.addEventListener('drop', (e) => {
          e.preventDefault();
          rightPanel.classList.remove('dragover');
          const id = e.dataTransfer.getData('text/plain');
          if (id) {
            addQuestionsToTemplate([id]);
          }
        });
      }
      
      relEventsInitialized = true;
    }

    function openQuestionsRelationView(templateId) {
      const db = getData();
      const template = (db.defAuditTemplates || []).find(t => t.id === templateId);
      if (!template) {
        showToast("Şablon bulunamadı.", "error");
        return;
      }
      
      relActiveTemplateId = templateId;
      relPoolSelectedIds.clear();
      relTemplateSelectedIds.clear();
      relPoolCurrentPage = 1;
      relTemplateCurrentPage = 1;
      
      initQuestionsRelationEvents();
      
      const poolQuestions = db.soruHavuzu || [];
      const associatedMap = new Map();
      
      poolQuestions.forEach(q => {
        if (q.templates && q.templates.includes(template.name)) {
          associatedMap.set(q.id, { ...q });
        }
      });
      
      if (Array.isArray(template.questions)) {
        template.questions.forEach(cat => {
          if (Array.isArray(cat.items)) {
            cat.items.forEach(item => {
              const matched = poolQuestions.find(q => q.id === item.id || q.text === item.text);
              if (matched) {
                associatedMap.set(matched.id, { ...matched });
              } else {
                const pseudoId = item.id || `CST-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
                associatedMap.set(pseudoId, {
                  id: pseudoId,
                  text: item.text,
                  category: cat.category || 'genel',
                  type: item.type || 'evet-hayir',
                  weight: item.weight || 10,
                  isCustom: true
                });
              }
            });
          }
        });
      }
      
      relTemplateQuestions = Array.from(associatedMap.values());
      
      updateRelationStats();
      renderPoolQuestions();
      renderTemplateQuestions();
      
      navigateToView('sablon-soru-iliskilendir');
    }

    // Bind to window for global access
    window.openQuestionsRelationView = openQuestionsRelationView;
    window.initQuestionsRelationEvents = initQuestionsRelationEvents;

// App Initialization Core
    window.addEventListener('DOMContentLoaded', async () => {
      // Load locales and translate UI
      await loadLocales();
      translateUI();

      

      // 1. Show SaaS Loader immediately
      const loader = document.getElementById('supabase-saas-loader');
      if (loader) loader.style.display = 'flex';
      
      try {
        // 2. Fetch state from Supabase and seed localStorage
        const state = await loadFromSupabase();
        
        // Seed localStorage so all synchronous code loads correctly
        originalSetItem.call(localStorage, 'supplier_audit_app_data', JSON.stringify(state));
        lastState = JSON.parse(JSON.stringify(state));
        
        // 3. Subscribe to Realtime notifications
        subscribeToRealtime();
      } catch (e) {
        console.error("Supabase bootstrap failed, using local storage:", e);
        initDataStore();
      }
      
      // Load initial theme settings
      const initialData = getData();
      if (initialData.settings && initialData.settings.themeColor) {
        applyThemeColor(initialData.settings.themeColor);
      }

      // Populate dynamic multi-tenant master data select boxes
      if (typeof populateSupplierSelects === 'function') populateSupplierSelects();

      renderDashboardData();
      initTedarikcilerEvents();
      initOzetEvents();
      initKriterEvents();
      initKarneEvents();
      initDenetimEvents();
      initDenetimPlanEvents();
      initWizardEvents();
      initDenetimRaporEvents();
      initUygunsuzluklarEvents();
      initDfaEvents();
      initRiskEvents();
      initIletisimEvents();
      initRaporlarEvents();
      initDokumanlarEvents();
      initAyarlarEvents();
      initDepartmanlarEvents();
      initRollerYetkilerEvents();
      
      // 3. Hide SaaS Loader with a premium fade out
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.style.display = 'none';
        }, 600);
      }
    });

    // ============================================================
    // SORU HAVUZU MODULE
    // ============================================================

    const SH_CATEGORY_LABELS = {
      'is-sagligi': 'İş Sağlığı & Güvenlik',
      'kalite': 'Kalite Yönetimi',
      'cevre': 'Çevre',
      'yangin': 'Yangın Güvenliği',
      'elektrik': 'Elektrik Güvenliği',
      'genel': 'Genel'
    };
    const SH_TYPE_LABELS = {
      'evet-hayir': 'Evet/Hayır',
      'coktan-secmeli': 'Çoktan Seçmeli',
      'metin': 'Metin',
      'puan': 'Puan (1-5)',
      'dosya': 'Dosya Yükleme'
    };
    const SH_RISK_LABELS = { 'dusuk':'Düşük','orta':'Orta','yuksek':'Yüksek','kritik':'Kritik' };
    const SH_STATUS_LABELS = { 'aktif':'Aktif','taslak':'Taslak','arsiv':'Arşivlendi' };

    function shGetFiltered() {
      const data = getData();
      let list = (data.soruHavuzu || []).slice();

      // quick filter
      if (shQuickFilter !== 'all') list = list.filter(q => q.type === shQuickFilter);

      // search
      if (shSearchQuery) {
        const q = shSearchQuery.toLowerCase();
        list = list.filter(q2 => q2.text.toLowerCase().includes(q) || q2.id.toLowerCase().includes(q));
      }
      if (shCategoryFilter) list = list.filter(q => q.category === shCategoryFilter);
      if (shTypeFilter) list = list.filter(q => q.type === shTypeFilter);
      if (shStatusFilter) list = list.filter(q => q.status === shStatusFilter);

      // sort
      list.sort((a, b) => {
        if (shSortOrder === 'alpha-asc') return a.text.localeCompare(b.text);
        if (shSortOrder === 'alpha-desc') return b.text.localeCompare(a.text);
        if (shSortOrder === 'usage-desc') return (b.usageCount||0) - (a.usageCount||0);
        if (shSortOrder === 'date-asc') return (a.createdAt||'').localeCompare(b.createdAt||'');
        return (b.updatedAt||'').localeCompare(a.updatedAt||''); // date-desc
      });
      return list;
    }

    function shRenderStats(all) {
      const data = getData();
      const pool = data.soruHavuzu || [];
      const el = id => document.getElementById(id);
      if (el('sh-stat-total')) el('sh-stat-total').textContent = pool.length;
      if (el('sh-stat-active')) el('sh-stat-active').textContent = pool.filter(q=>q.status==='aktif').length;
      if (el('sh-stat-archived')) el('sh-stat-archived').textContent = pool.filter(q=>q.status==='arsiv').length;

      if (el('sh-pill-count-all')) el('sh-pill-count-all').textContent = pool.length;
      if (el('sh-pill-count-eh')) el('sh-pill-count-eh').textContent = pool.filter(q=>q.type==='evet-hayir').length;
      if (el('sh-pill-count-cs')) el('sh-pill-count-cs').textContent = pool.filter(q=>q.type==='coktan-secmeli').length;
      if (el('sh-pill-count-mt')) el('sh-pill-count-mt').textContent = pool.filter(q=>q.type==='metin').length;
      if (el('sh-pill-count-pn')) el('sh-pill-count-pn').textContent = pool.filter(q=>q.type==='puan').length;
    }

    function shRenderResultCount(total) {
      const el = document.getElementById('sh-result-count');
      if (el) el.textContent = `${total} soru listeleniyor`;
    }

    function shRenderDetailPanel(question) {
      const empty = document.getElementById('sh-detail-empty');
      const content = document.getElementById('sh-detail-content');
      if (!question) {
        if (empty) empty.classList.remove('sh-hidden');
        if (content) content.classList.add('sh-hidden');
        return;
      }
      if (empty) empty.classList.add('sh-hidden');
      if (content) content.classList.remove('sh-hidden');

      const el = id => document.getElementById(id);
      if (el('sh-detail-code')) el('sh-detail-code').textContent = question.id;
      if (el('sh-detail-question-text')) el('sh-detail-question-text').textContent = question.text;
      if (el('sh-detail-category-badge')) el('sh-detail-category-badge').textContent = SH_CATEGORY_LABELS[question.category] || question.category;
      if (el('sh-detail-type-badge')) el('sh-detail-type-badge').textContent = SH_TYPE_LABELS[question.type] || question.type;
      if (el('sh-detail-status-badge')) {
        const sb = el('sh-detail-status-badge');
        sb.textContent = SH_STATUS_LABELS[question.status] || question.status;
        sb.className = `sh-badge sh-badge--status sh-status-badge ${question.status === 'aktif' ? 'sh-status--aktif' : question.status === 'taslak' ? 'sh-status--taslak' : 'sh-status--arsiv'}`;
      }
      if (el('sh-detail-weight')) el('sh-detail-weight').textContent = question.weight || 1;
      if (el('sh-detail-risk')) {
        el('sh-detail-risk').textContent = SH_RISK_LABELS[question.risk] || question.risk;
        el('sh-detail-risk').className = `sh-detail-score-val sh-risk-badge sh-risk--${question.risk}`;
      }
      if (el('sh-detail-required')) el('sh-detail-required').textContent = question.required ? 'Evet' : 'Hayır';
      if (el('sh-detail-usage-count')) el('sh-detail-usage-count').textContent = question.usageCount || 0;
      if (el('sh-detail-audit-count')) el('sh-detail-audit-count').textContent = question.auditCount || 0;
      if (el('sh-detail-avg-score')) el('sh-detail-avg-score').textContent = question.avgScore != null ? question.avgScore.toFixed(1) : '-';
      if (el('sh-detail-created-by')) el('sh-detail-created-by').textContent = question.createdBy || '-';
      if (el('sh-detail-created-at')) el('sh-detail-created-at').textContent = question.createdAt || '-';
      if (el('sh-detail-updated-at')) el('sh-detail-updated-at').textContent = question.updatedAt || '-';


      // Options
      const optSec = el('sh-detail-options-section');
      const optList = el('sh-detail-options-list');
      if (optSec && optList) {
        if (question.options && question.options.length > 0) {
          optSec.classList.remove('sh-hidden');
          optList.innerHTML = question.options.map((o,i) => `<div class="sh-option-item"><span class="sh-option-num">${i+1}</span>${o}</div>`).join('');
        } else {
          optSec.classList.add('sh-hidden');
        }
      }

      // Tags
      const tagsEl = el('sh-detail-tags');
      if (tagsEl) {
        tagsEl.innerHTML = (question.tags||[]).map(t=>`<span class="sh-tag">${t}</span>`).join('') || '<span class="sh-no-data">Etiket yok</span>';
      }

      // Templates
      const tmplList = el('sh-detail-templates-list');
      if (tmplList) {
        tmplList.innerHTML = (question.templates||[]).map(t=>`<li class="sh-template-item"><i data-lucide="file-text"></i>${t}</li>`).join('') || '<li class="sh-no-data">Şablona eklenmemiş</li>';
        lucide.createIcons();
      }
    }

    function renderSoruHavuzuData() {
      const filtered = shGetFiltered();
      shRenderStats();

      if (!window.soruHavuzuGrid) {
        window.soruHavuzuGrid = new PremiumGrid({
          containerId: 'sh-questions-tbody',
          paginationId: 'sh-pagination',
          statsId: 'sh-result-count',
          gridType: 'soru-havuzu',
          pageSize: 20,
          columns: [
            {
              key: 'id',
              label: 'Soru No',
              render: (val) => `<span class="sh-question-code">${val}</span>`
            },
            {
              key: 'text',
              label: 'Soru',
              render: (val) => `<p class="sh-question-snippet" title="${val}">${val.length > 80 ? val.slice(0, 80) + '…' : val}</p>`
            },
            {
              key: 'category',
              label: 'Kategori',
              render: (val) => `<span class="sh-cat-badge">${SH_CATEGORY_LABELS[val] || val}</span>`
            },
            {
              key: 'type',
              label: 'Tip',
              render: (val) => `<span class="sh-type-badge sh-type--${val}">${SH_TYPE_LABELS[val] || val}</span>`
            },
            {
              key: 'status',
              label: 'Durum',
              render: (val) => {
                const statusCls = val === 'aktif' ? 'sh-status--aktif' : val === 'taslak' ? 'sh-status--taslak' : 'sh-status--arsiv';
                const statusLabel = SH_STATUS_LABELS[val] || val;
                return `<span class="sh-status-badge ${statusCls}">${statusLabel}</span>`;
              }
            }
          ],
          onDelete: (id) => {
            shDeleteQuestion(id);
          },
          onRowClick: (id, row) => {
            shSelectedQuestionId = id;
            window.soruHavuzuGrid.selectedId = id;
            const rows = document.querySelectorAll('.premium-grid-row--soru-havuzu');
            rows.forEach(r => {
              r.classList.remove('selected');
              if (r.getAttribute('data-id') === id) {
                r.classList.add('selected');
              }
            });
            shRenderDetailPanel(row);
          }
        });

        // Override editRow to trigger modal
        window.soruHavuzuGrid.editRow = function(id) {
          const rowData = this.data.find(r => r.id === id);
          if (rowData) shOpenModal(rowData);
        };

        // Override insertRow to trigger modal for adding new question
        window.soruHavuzuGrid.insertRow = function() {
          shOpenModal(null);
        };
      }

      window.soruHavuzuGrid.selectedId = shSelectedQuestionId || null;
      window.soruHavuzuGrid.setData(filtered);

      // Re-render detail if selection active
      if (shSelectedQuestionId) {
        const data = getData();
        const q = (data.soruHavuzu||[]).find(x => x.id === shSelectedQuestionId);
        shRenderDetailPanel(q || null);
      } else {
        shRenderDetailPanel(null);
      }
    }

    function shOpenModal(question) {
      shEditingId = question ? question.id : null;
      const el = id => document.getElementById(id);

      // Update inline form title & mode badge
      const titleEl = el('sh-inline-form-title');
      const badgeEl = el('sh-inline-form-mode-badge');
      if (titleEl) titleEl.textContent = question ? 'Soruyu D\u00fczenle' : 'Yeni Soru Ekle';
      if (badgeEl) {
        badgeEl.textContent = question ? 'D\u00fczenle' : 'Yeni';
        badgeEl.className = question ? 'sh-inline-form-mode-badge sh-inline-form-mode-badge--edit' : 'sh-inline-form-mode-badge';
      }

      // Populate form fields
      if (el('sh-modal-question-id')) el('sh-modal-question-id').value = question ? question.id : '';
      if (el('sh-modal-text')) el('sh-modal-text').value = question ? question.text : '';
      if (el('sh-modal-category')) el('sh-modal-category').value = question ? question.category : '';
      if (el('sh-modal-type')) el('sh-modal-type').value = question ? question.type : 'evet-hayir';
      if (el('sh-modal-weight')) el('sh-modal-weight').value = question ? question.weight : 1;
      if (el('sh-modal-risk')) el('sh-modal-risk').value = question ? question.risk : 'dusuk';
      if (el('sh-modal-status')) el('sh-modal-status').value = question ? question.status : 'aktif';
      if (el('sh-modal-required')) el('sh-modal-required').checked = question ? !!question.required : false;
      if (el('sh-modal-tags')) el('sh-modal-tags').value = question ? (question.tags||[]).join(', ') : '';

      // Options
      const optList = el('sh-modal-options-list');
      const optGroup = el('sh-modal-options-group');
      if (optList && optGroup) {
        const type = question ? question.type : 'evet-hayir';
        optGroup.style.display = type === 'coktan-secmeli' ? '' : 'none';
        const opts = question && question.options ? question.options : ['',''];
        optList.innerHTML = opts.map((o,i) => `<div class="sh-option-row"><input type="text" class="sh-form-input sh-option-input" value="${o}" placeholder="Se\u00e7enek ${i+1}" /><button class="sh-option-remove" type="button"><i data-lucide="x"></i></button></div>`).join('');
        lucide.createIcons();
      }

      // Show inline form panel, hide detail panel
      const formPanel = el('sh-inline-form-panel');
      const detailPanel = el('sh-detail-panel');
      if (formPanel) formPanel.classList.remove('sh-hidden');
      if (detailPanel) detailPanel.classList.add('sh-hidden');
    }

    function shCloseModal() {
      const formPanel = document.getElementById('sh-inline-form-panel');
      const detailPanel = document.getElementById('sh-detail-panel');
      if (formPanel) formPanel.classList.add('sh-hidden');
      if (detailPanel) detailPanel.classList.remove('sh-hidden');
      shEditingId = null;
    }

    function shSaveQuestion() {
      const el = id => document.getElementById(id);
      const text = (el('sh-modal-text')||{}).value || '';
      const category = (el('sh-modal-category')||{}).value || '';
      if (!text.trim()) { showToast('Soru metni zorunludur.', 'error'); return; }
      if (!category) { showToast('Kategori seçimi zorunludur.', 'error'); return; }

      const type = (el('sh-modal-type')||{}).value || 'evet-hayir';
      const options = type === 'coktan-secmeli'
        ? Array.from(document.querySelectorAll('.sh-option-input')).map(i=>i.value).filter(Boolean)
        : [];

      const data = getData();
      if (!data.soruHavuzu) data.soruHavuzu = [];
      const now = new Date().toLocaleDateString('tr-TR');

      if (shEditingId) {
        const idx = data.soruHavuzu.findIndex(q => q.id === shEditingId);
        if (idx > -1) {
          data.soruHavuzu[idx] = {
            ...data.soruHavuzu[idx],
            text: text.trim(),
            category,
            type,
            weight: parseInt((el('sh-modal-weight')||{}).value)||1,
            risk: (el('sh-modal-risk')||{}).value||'dusuk',
            status: (el('sh-modal-status')||{}).value||'aktif',
            required: (el('sh-modal-required')||{}).checked||false,
            tags: ((el('sh-modal-tags')||{}).value||'').split(',').map(t=>t.trim()).filter(Boolean),
            options,
            updatedAt: now
          };
        }
      } else {
        const maxNum = data.soruHavuzu.reduce((max,q)=>{ const n=parseInt((q.id||'').replace('SRU-','')); return n>max?n:max; },0);
        const newId = `SRU-${String(maxNum+1).padStart(3,'0')}`;
        data.soruHavuzu.push({
          id: newId,
          text: text.trim(),
          category,
          type,
          weight: parseInt((el('sh-modal-weight')||{}).value)||1,
          risk: (el('sh-modal-risk')||{}).value||'dusuk',
          status: (el('sh-modal-status')||{}).value||'aktif',
          required: (el('sh-modal-required')||{}).checked||false,
          tags: ((el('sh-modal-tags')||{}).value||'').split(',').map(t=>t.trim()).filter(Boolean),
          options,
          usageCount: 0, auditCount: 0, avgScore: null, templates: [],
          createdBy: 'Mevcut Kullanıcı',
          createdAt: now, updatedAt: now
        });
      }
      saveData(data);
      shCloseModal();
      showToast(shEditingId ? 'Soru güncellendi.' : 'Yeni soru eklendi.', 'success');
      renderSoruHavuzuData();
    }

    function shDeleteQuestion(id) {
      const data = getData();
      data.soruHavuzu = (data.soruHavuzu||[]).filter(q=>q.id!==id);
      saveData(data);
      if (shSelectedQuestionId === id) shSelectedQuestionId = null;
      showToast('Soru silindi.', 'success');
      renderSoruHavuzuData();
    }

    function initSoruHavuzuEvents() {
      // Search
      const searchInput = document.getElementById('sh-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          shSearchQuery = searchInput.value.trim();
          shCurrentPage = 1;
          renderSoruHavuzuData();
        });
      }

      // Dropdowns
      ['sh-filter-category','sh-filter-type','sh-filter-status'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', () => {
          if (id === 'sh-filter-category') shCategoryFilter = el.value;
          else if (id === 'sh-filter-type') shTypeFilter = el.value;
          else shStatusFilter = el.value;
          shCurrentPage = 1;
          renderSoruHavuzuData();
        });
      });

      // Clear filters
      const clearBtn = document.getElementById('sh-btn-clear-filters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          shSearchQuery = ''; shCategoryFilter = ''; shTypeFilter = ''; shStatusFilter = '';
          shCurrentPage = 1;
          const si = document.getElementById('sh-search-input'); if (si) si.value = '';
          const fc = document.getElementById('sh-filter-category'); if (fc) fc.value = '';
          const ft = document.getElementById('sh-filter-type'); if (ft) ft.value = '';
          const fs = document.getElementById('sh-filter-status'); if (fs) fs.value = '';
          renderSoruHavuzuData();
        });
      }

      // Detail panel edit/delete
      const detailEdit = document.getElementById('sh-detail-btn-edit');
      if (detailEdit) detailEdit.addEventListener('click', () => {
        if (!shSelectedQuestionId) return;
        const data = getData();
        const q = (data.soruHavuzu||[]).find(x=>x.id===shSelectedQuestionId);
        if (q) shOpenModal(q);
      });
      const detailDelete = document.getElementById('sh-detail-btn-delete');
      if (detailDelete) detailDelete.addEventListener('click', () => {
        if (!shSelectedQuestionId) return;
        if (confirm(`"${shSelectedQuestionId}" numaralı soruyu silmek istediğinize emin misiniz?`)) shDeleteQuestion(shSelectedQuestionId);
      });

      // Inline form panel close/cancel
      const inlineFormClose = document.getElementById('sh-inline-form-close');
      const modalCancel = document.getElementById('sh-modal-cancel');
      if (inlineFormClose) inlineFormClose.addEventListener('click', shCloseModal);
      if (modalCancel) modalCancel.addEventListener('click', shCloseModal);

      // Modal save
      const modalSave = document.getElementById('sh-modal-save');
      if (modalSave) modalSave.addEventListener('click', shSaveQuestion);

      // Modal type change → show/hide options
      const typeSelect = document.getElementById('sh-modal-type');
      if (typeSelect) typeSelect.addEventListener('change', () => {
        const optGroup = document.getElementById('sh-modal-options-group');
        if (optGroup) optGroup.style.display = typeSelect.value === 'coktan-secmeli' ? '' : 'none';
      });

      // Add option row
      const addOptBtn = document.getElementById('sh-modal-add-option');
      if (addOptBtn) addOptBtn.addEventListener('click', () => {
        const optList = document.getElementById('sh-modal-options-list');
        if (!optList) return;
        const count = optList.querySelectorAll('.sh-option-row').length + 1;
        const row = document.createElement('div');
        row.className = 'sh-option-row';
        row.innerHTML = `<input type="text" class="sh-form-input sh-option-input" placeholder="Seçenek ${count}" /><button class="sh-option-remove" type="button"><i data-lucide="x"></i></button>`;
        optList.appendChild(row);
        lucide.createIcons();
      });

      // Remove option row (delegated)
      const optListContainer = document.getElementById('sh-modal-options-list');
      if (optListContainer) {
        optListContainer.addEventListener('click', e => {
          const removeBtn = e.target.closest('.sh-option-remove');
          if (removeBtn) {
            const rows = optListContainer.querySelectorAll('.sh-option-row');
            if (rows.length > 1) removeBtn.closest('.sh-option-row').remove();
          }
        });
      }
    }



    /* ============================================================ */
    /* PREMIUM ORGANIZATIONAL TABS HELPER MUTATION ACTIONS          */
    /* ============================================================ */

    // Relations Tab State Actions
    window.setRelationsSearch = function(val) {
      orgRelationsSearchQuery = val;
      orgRelationsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setRelationsFilter = function(val) {
      orgRelationsTypeFilter = val;
      orgRelationsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setRelationsPage = function(page) {
      orgRelationsCurrentPage = page;
      renderDepartmanlarData();
    };

    window.setRelationsPageSize = function(size) {
      orgRelationsPageSize = Number(size);
      orgRelationsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.addMockRelation = function(deptId) {
      const targetName = prompt("İlişkili Birim Adını Giriniz:", "Kalite");
      if (!targetName) return;
      const relType = prompt("İlişki Türünü Giriniz (Üst Birim, Fonksiyonel İlişki, Bilgilendirme / Destek, İşbirliği):", "İşbirliği");
      if (!relType) return;
      const relDesc = prompt("İlişki Açıklamasını Giriniz:", "Süreç entegrasyonu ve ortak toplantılar.");
      if (!relDesc) return;

      const data = getData();
      if (!data.orgRelations) data.orgRelations = [];
      const newId = data.orgRelations.length > 0 ? Math.max(...data.orgRelations.map(r => r.id)) + 1 : 1001;

      const newRel = {
        id: newId,
        departmentId: Number(deptId),
        relDeptName: targetName,
        type: relType,
        desc: relDesc,
        level: 'Birincil',
        date: new Date().toLocaleDateString('tr-TR')
      };

      data.orgRelations.push(newRel);
      addLogEntry(data, "Departmanlar", "İlişki Değişikliği", `"${targetName}" birimi ile yeni bir "${relType}" ilişkisi eklendi.`);
      saveData(data);
      showToast("Birim ilişkisi başarıyla eklendi.", "success");
      renderDepartmanlarData();
    };

    window.deleteRelation = function(id) {
      const data = getData();
      if (!data.orgRelations) return;
      const item = data.orgRelations.find(r => r.id === id);
      if (!item) return;

      data.orgRelations = data.orgRelations.filter(r => r.id !== id);
      addLogEntry(data, "Departmanlar", "İlişki Değişikliği", `"${item.relDeptName}" birimi ile olan "${item.type}" ilişkisi kaldırıldı.`);
      saveData(data);
      showToast("Birim ilişkisi başarıyla kaldırıldı.", "success");
      renderDepartmanlarData();
    };

    // Tasks Tab State Actions
    window.setTasksSearch = function(val) {
      orgTasksSearchQuery = val;
      orgTasksCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setTasksPage = function(page) {
      orgTasksCurrentPage = page;
      renderDepartmanlarData();
    };

    window.setTasksPageSize = function(size) {
      orgTasksPageSize = Number(size);
      orgTasksCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.addMockTask = function(deptId) {
      const title = prompt("Görev / Sorumluluk Başlığını Giriniz:", "Yeni Görev");
      if (!title) return;
      const desc = prompt("Görev Kapsamı ve Açıklamasını Giriniz:", "Birim sorumluluğunda gerçekleştirilecek faaliyet tanımı.");
      if (!desc) return;
      const std = prompt("İlgili Standart / Mevzuat Giriniz:", "ISO 9001 - Liderlik");
      if (!std) return;

      const data = getData();
      if (!data.orgTasks) data.orgTasks = [];
      const newId = data.orgTasks.length > 0 ? Math.max(...data.orgTasks.map(t => t.id)) + 1 : 2001;

      // Find current max seq for this department
      const deptTasks = data.orgTasks.filter(t => t.departmentId === Number(deptId));
      const maxSeq = deptTasks.length > 0 ? Math.max(...deptTasks.map(t => t.seq)) : 0;

      const newTask = {
        id: newId,
        departmentId: Number(deptId),
        seq: maxSeq + 1,
        title: title,
        desc: desc,
        standard: std,
        lastUpdate: new Date().toLocaleDateString('tr-TR'),
        lastUser: 'Ahmet Yılmaz'
      };

      data.orgTasks.push(newTask);
      addLogEntry(data, "Departmanlar", "Güncelleme", `Yeni görev ve sorumluluk eklendi: "${title}"`);
      saveData(data);
      showToast("Görev başarıyla eklendi.", "success");
      renderDepartmanlarData();
    };

    window.deleteTask = function(id) {
      const data = getData();
      if (!data.orgTasks) return;
      const item = data.orgTasks.find(t => t.id === id);
      if (!item) return;

      data.orgTasks = data.orgTasks.filter(t => t.id !== id);
      
      // Re-sequence remaining tasks for this department
      const deptTasks = data.orgTasks.filter(t => t.departmentId === item.departmentId);
      deptTasks.sort((a, b) => a.seq - b.seq);
      deptTasks.forEach((t, i) => {
        t.seq = i + 1;
      });

      addLogEntry(data, "Departmanlar", "Güncelleme", `Görev kaldırıldı: "${item.title}"`);
      saveData(data);
      showToast("Görev başarıyla silindi.", "success");
      renderDepartmanlarData();
    };

    window.moveTask = function(id, direction) {
      const data = getData();
      if (!data.orgTasks) return;
      const task = data.orgTasks.find(t => t.id === id);
      if (!task) return;

      const deptTasks = data.orgTasks.filter(t => t.departmentId === task.departmentId);
      deptTasks.sort((a, b) => a.seq - b.seq);

      const idx = deptTasks.findIndex(t => t.id === id);
      if (idx === -1) return;

      if (direction === 'up' && idx > 0) {
        // Swap seq values
        const prevTask = deptTasks[idx - 1];
        const temp = task.seq;
        task.seq = prevTask.seq;
        prevTask.seq = temp;
      } else if (direction === 'down' && idx < deptTasks.length - 1) {
        // Swap seq values
        const nextTask = deptTasks[idx + 1];
        const temp = task.seq;
        task.seq = nextTask.seq;
        nextTask.seq = temp;
      }

      saveData(data);
      renderDepartmanlarData();
      showToast("Görev sıralaması güncellendi.", "success");
    };

    // Docs Tab State Actions
    window.setDocsSearch = function(val) {
      orgDocsSearchQuery = val;
      orgDocsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setDocsFilter = function(val) {
      orgDocsTypeFilter = val;
      orgDocsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setDocsPage = function(page) {
      orgDocsCurrentPage = page;
      renderDepartmanlarData();
    };

    window.setDocsPageSize = function(size) {
      orgDocsPageSize = Number(size);
      orgDocsCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.addMockDoc = function(deptId) {
      const name = prompt("Doküman Adını Giriniz:", "Yeni Talimat");
      if (!name) return;
      const code = prompt("Doküman Kodunu Giriniz:", "TL-BT-012");
      if (!code) return;
      const type = prompt("Doküman Türünü Giriniz (Politika, Prosedür, Talimat, Form, Plan):", "Talimat");
      if (!type) return;

      const data = getData();
      if (!data.orgDocs) data.orgDocs = [];
      const newId = data.orgDocs.length > 0 ? Math.max(...data.orgDocs.map(d => d.id)) + 1 : 3001;

      const newDoc = {
        id: newId,
        departmentId: Number(deptId),
        name: name,
        code: code,
        type: type,
        version: 'v1.0',
        publishDate: new Date().toLocaleDateString('tr-TR'),
        revDate: '-',
        status: 'Taslak',
        fileType: 'pdf'
      };

      data.orgDocs.push(newDoc);
      addLogEntry(data, "Departmanlar", "Güncelleme", `Yeni süreç dokümanı eklendi: "${name}" (${code})`);
      saveData(data);
      showToast("Doküman başarıyla eklendi.", "success");
      renderDepartmanlarData();
    };

    window.deleteMockDoc = function(id) {
      const data = getData();
      if (!data.orgDocs) return;
      const item = data.orgDocs.find(d => d.id === id);
      if (!item) return;

      data.orgDocs = data.orgDocs.filter(d => d.id !== id);
      addLogEntry(data, "Departmanlar", "Güncelleme", `Süreç dokümanı kaldırıldı: "${item.name}" (${item.code})`);
      saveData(data);
      showToast("Doküman başarıyla silindi.", "success");
      renderDepartmanlarData();
    };

    // People Tab State Actions
    window.setPeopleSearch = function(val) {
      orgPeopleSearchQuery = val;
      orgPeopleCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setPeoplePage = function(page) {
      orgPeopleCurrentPage = page;
      renderDepartmanlarData();
    };

    window.setPeoplePageSize = function(size) {
      orgPeoplePageSize = Number(size);
      orgPeopleCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.addMockPerson = function(deptId) {
      const name = prompt("Çalışan Adı Soyadı Giriniz:", "Ömer Faruk");
      if (!name) return;
      const email = prompt("E-posta Adresi Giriniz:", "omer.faruk@abc.com.tr");
      if (!email) return;
      const title = prompt("Birim Pozisyon / Ünvanı Giriniz:", "Kıdemli Uzman");
      if (!title) return;
      const role = prompt("Sistem Yetki Rolü Giriniz (Yönetici, Denetçi, İzleyici):", "Denetçi");
      if (!role) return;

      const data = getData();
      const newId = data.kullanicilar.length > 0 ? Math.max(...data.kullanicilar.map(u => u.id)) + 1 : 101;

      const deptNode = data.departments.find(d => String(d.id) === String(deptId));
      const deptName = deptNode ? deptNode.name : "Yönetim";

      const newPerson = {
        id: newId,
        name: name,
        email: email,
        role: role,
        department: deptName,
        status: "Aktif",
        phone: "0532 " + Math.floor(100 + Math.random() * 900) + " " + Math.floor(10 + Math.random() * 90) + " " + Math.floor(10 + Math.random() * 90),
        title: title,
        avatarColor: "color-" + (Math.floor(Math.random() * 10) + 1)
      };

      data.kullanicilar.push(newPerson);
      addLogEntry(data, "Departmanlar", "Kişi Değişikliği", `"${name}" isimli çalışan "${deptName}" birimine eklendi.`);
      saveData(data);
      showToast("Çalışan başarıyla eklendi.", "success");
      renderDepartmanlarData();
    };

    window.deleteMockPerson = function(id) {
      const data = getData();
      const item = data.kullanicilar.find(u => u.id === id);
      if (!item) return;

      data.kullanicilar = data.kullanicilar.filter(u => u.id !== id);
      addLogEntry(data, "Departmanlar", "Kişi Değişikliği", `"${item.name}" isimli çalışan "${item.department}" biriminden kaldırıldı.`);
      saveData(data);
      showToast("Çalışan birimden başarıyla kaldırıldı.", "success");
      renderDepartmanlarData();
    };

    // History Tab State Actions
    window.setHistorySearch = function(val) {
      orgHistorySearchQuery = val;
      orgHistoryCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setHistoryFilter = function(val) {
      orgHistoryTypeFilter = val;
      orgHistoryCurrentPage = 1;
      renderDepartmanlarData();
    };

    window.setHistoryPage = function(page) {
      orgHistoryCurrentPage = page;
      renderDepartmanlarData();
    };

    window.setHistoryPageSize = function(size) {
      orgHistoryPageSize = Number(size);
      orgHistoryCurrentPage = 1;
      renderDepartmanlarData();
    };

    // Export renderTemplatesData and initTemplatesEvents globally — defined here, used by app.js
    window.renderTemplatesData = renderTemplatesData;
    window.initTemplatesEvents = initTemplatesEvents;