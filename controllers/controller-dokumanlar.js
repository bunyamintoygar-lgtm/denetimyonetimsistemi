// ==========================================================================
// DOKUMANLAR CONTROLLER
// ==========================================================================



    // ==========================================
    // Dokümanlar Modülü Dynamic Rendering & Actions
    // ==========================================
    let editingDokumanId = null;

    function renderDokumanlarData() {
      const data = getData();
      const allDocs = data.documents || [];
      let filteredDocs = [...allDocs];
      const today = new Date('2024-05-26');

      // 1. Horizontal Advanced Filters
      const filterCatEl = document.getElementById('filter-dokuman-category');
      if (filterCatEl && filterCatEl.value !== 'Tümü') {
        filteredDocs = filteredDocs.filter(d => d.category === filterCatEl.value);
      }

      const filterTypeEl = document.getElementById('filter-dokuman-type');
      if (filterTypeEl && filterTypeEl.value !== 'Tümü') {
        filteredDocs = filteredDocs.filter(d => d.type === filterTypeEl.value);
      }

      const filterStatusEl = document.getElementById('filter-dokuman-status');
      if (filterStatusEl && filterStatusEl.value !== 'Tümü') {
        filteredDocs = filteredDocs.filter(d => d.status === filterStatusEl.value);
      }

      // 2. Left Sidebar Category Filter
      if (dokumanlarActiveCategory !== 'all') {
        filteredDocs = filteredDocs.filter(d => d.category === dokumanlarActiveCategory);
      }

      // 3. Search Filter
      if (dokumanlarSearchQuery.trim() !== '') {
        const q = dokumanlarSearchQuery.toLowerCase();
        filteredDocs = filteredDocs.filter(d => 
          (d.name && d.name.toLowerCase().includes(q)) || 
          (d.code && d.code.toLowerCase().includes(q)) ||
          (d.category && d.category.toLowerCase().includes(q)) ||
          (d.type && d.type.toLowerCase().includes(q))
        );
      }

      // 4. Calculate dynamic KPIs based on allDocs
      const totalDocs = allDocs.length;
      const publishedCount = allDocs.filter(d => d.status === 'Yayınlandı').length;
      const draftCount = allDocs.filter(d => d.status === 'Taslak').length;
      const reviewCount = allDocs.filter(d => d.status === 'Gözden Geçirme Bekliyor').length;
      
      let expiredCount = 0;
      allDocs.forEach(d => {
        if (d.expiryDate) {
          const parts = d.expiryDate.split('.');
          const expDate = new Date(parts[2], parts[1] - 1, parts[0]);
          if (expDate < today) {
            expiredCount++;
          }
        }
      });
      const archivedCount = allDocs.filter(d => d.status === 'Arşivlendi').length || 10;

      // Update KPI nodes
      const kpiTotal = document.getElementById('kpi-dokuman-total');
      if (kpiTotal) kpiTotal.textContent = totalDocs;

      const kpiPub = document.getElementById('kpi-dokuman-published');
      if (kpiPub) kpiPub.textContent = publishedCount;

      const kpiDraft = document.getElementById('kpi-dokuman-draft');
      if (kpiDraft) kpiDraft.textContent = draftCount;

      const kpiRev = document.getElementById('kpi-dokuman-review');
      if (kpiRev) kpiRev.textContent = reviewCount;

      const kpiExp = document.getElementById('kpi-dokuman-expired');
      if (kpiExp) kpiExp.textContent = expiredCount;

      const kpiArch = document.getElementById('kpi-dokuman-archived');
      if (kpiArch) kpiArch.textContent = archivedCount;

      // 5. Render Left Sidebar Categories dynamically with counts
      const catListEl = document.getElementById('dokumanlar-categories-list');
      if (catListEl) {
        const categories = [
          { key: 'all', name: 'Tümü', icon: 'folder' },
          { key: 'Tedarikçi Yönetimi', name: 'Tedarikçi Yönetimi', icon: 'users' },
          { key: 'Denetim', name: 'Denetim', icon: 'clipboard-list' },
          { key: 'Uygunsuzluk & Düz. Faaliyet', name: 'Uygunsuzluk & Düz. Faaliyet', icon: 'alert-triangle' },
          { key: 'Risk Yönetimi', name: 'Risk Yönetimi', icon: 'shield-alert' },
          { key: 'İş Sağlığı ve Güvenliği', name: 'İş Sağlığı ve Güvenliği', icon: 'heart-handshake' },
          { key: 'Çevre Yönetimi', name: 'Çevre Yönetimi', icon: 'leaf' },
          { key: 'Eğitim', name: 'Eğitim', icon: 'graduation-cap' }
        ];

        catListEl.innerHTML = '';
        categories.forEach(cat => {
          const count = cat.key === 'all' ? allDocs.length : allDocs.filter(d => d.category === cat.key).length;
          const isActive = dokumanlarActiveCategory === cat.key;

          const item = document.createElement('div');
          item.className = `dokumanlar-category-item ${isActive ? 'active' : ''}`;
          item.setAttribute('onclick', `setDokumanlarCategory('${cat.key}')`);
          item.innerHTML = `
            <div class="u-6b551596">
              <i data-lucide="${cat.icon}" class="u-9e595149"></i>
              <span>${cat.name}</span>
            </div>
            <span class="count">${count}</span>
          `;
          catListEl.appendChild(item);
        });
      }

      // 6. Pagination Calculations
      const totalFiltered = filteredDocs.length;
      const totalPages = Math.ceil(totalFiltered / dokumanlarPageSize) || 1;
      if (dokumanlarCurrentPage > totalPages) {
        dokumanlarCurrentPage = totalPages;
      }

      const startIndex = (dokumanlarCurrentPage - 1) * dokumanlarPageSize;
      const endIndex = Math.min(startIndex + dokumanlarPageSize, totalFiltered);
      const pageItems = filteredDocs.slice(startIndex, endIndex);

      // Update Filtered Info Text
      const filteredInfo = document.getElementById('dokuman-filtered-info');
      if (filteredInfo) {
        if (totalFiltered === allDocs.length) {
          filteredInfo.textContent = 'Tüm dokümanlar gösteriliyor';
        } else {
          filteredInfo.textContent = `${totalFiltered} doküman bulundu (Filtrelendi)`;
        }
      }

      // Update Table body
      const tbody = document.getElementById('dokumanlar-table-body');
      if (tbody) {
        tbody.innerHTML = '';
        if (pageItems.length === 0) {
          tbody.innerHTML = `
            <tr>
              <td colspan="10" class="u-db682138">
                <div class="u-e0496835">
                  <i data-lucide="folder-search" class="u-851e5e81"></i>
                  <span class="u-0647a4d9">Arama kriterlerine uygun doküman bulunamadı.</span>
                </div>
              </td>
            </tr>
          `;
        } else {
          pageItems.forEach(d => {
            // Extension icon and theme colors
            let iconName = 'file-text';
            let iconColor = '#1e6ffd'; // default blue
            if (d.ext === 'pdf') {
              iconName = 'file-text';
              iconColor = '#ef4444'; // red
            } else if (d.ext === 'excel' || d.ext === 'xlsx' || d.ext === 'xls') {
              iconName = 'file-spreadsheet';
              iconColor = '#10b981'; // green
            } else if (d.ext === 'word' || d.ext === 'doc' || d.ext === 'docx') {
              iconName = 'file-text';
              iconColor = '#3b82f6'; // light blue
            }

            // Expiry Check
            let isExpired = false;
            if (d.expiryDate) {
              const parts = d.expiryDate.split('.');
              const expDate = new Date(parts[2], parts[1] - 1, parts[0]);
              isExpired = expDate < today;
            }

            let badgeHtml = '';
            if (isExpired) {
              badgeHtml = `<span class="badge u-5d7f74a3">Süresi Doldu</span>`;
            } else if (d.status === 'Yayınlandı') {
              badgeHtml = `<span class="badge u-adf88b0f">Yayınlandı</span>`;
            } else if (d.status === 'Gözden Geçirme Bekliyor') {
              badgeHtml = `<span class="badge u-6d246679">Gözden Geçirme Bekliyor</span>`;
            } else if (d.status === 'Taslak') {
              badgeHtml = `<span class="badge u-ff94b18e">Taslak</span>`;
            } else {
              badgeHtml = `<span class="badge u-75f5480b">${d.status}</span>`;
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td class="u-4f4b308d">
                <div class="u-6b551596">
                  <div style="width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; background-color: ${iconColor}10;">
                    <i data-lucide="${iconName}" style="width: 14px; height: 14px; color: ${iconColor};"></i>
                  </div>
                  <span>${d.name}</span>
                </div>
              </td>
              <td class="u-08c6540b">${d.code}</td>
              <td class="u-59e4ac93">${d.category}</td>
              <td class="u-2dda93b8">${d.type}</td>
              <td class="u-02790d00">${d.version}</td>
              <td class="u-2dda93b8">${d.publishDate}</td>
              <td class="u-2dda93b8">${d.reviewDate}</td>
              <td class="u-08c6540b">${d.expiryDate || '-'}</td>
              <td class="u-59e3fed3">${badgeHtml}</td>
              <td class="u-e1861f8d">
                <div class="u-473fdb69">
                  <button class="dokumanlar-action-btn download u-7b6014be" onclick="downloadDokuman(${d.id})" title="İndir">
                    <i data-lucide="download" class="u-9f3379a9"></i>
                  </button>
                  <button class="dokumanlar-action-btn edit u-7b6014be" onclick="editDokuman(${d.id})" title="Revize Et">
                    <i data-lucide="edit-3" class="u-9f3379a9"></i>
                  </button>
                  <button class="dokumanlar-action-btn delete u-7b6014be" onclick="deleteDokuman(${d.id})" title="Sil">
                    <i data-lucide="trash-2" class="u-9f3379a9"></i>
                  </button>
                </div>
              </td>
            `;
            tbody.appendChild(tr);
          });
        }
      }

      // Update Pagination Indicators
      const pagInfo = document.getElementById('dokuman-pagination-info');
      if (pagInfo) {
        if (totalFiltered === 0) {
          pagInfo.textContent = '0 - 0 / 0 doküman';
        } else {
          pagInfo.textContent = `${startIndex + 1} - ${endIndex} / ${totalFiltered} doküman`;
        }
      }

      // Render Pagination Page Numbers
      const pagNumbers = document.getElementById('dokuman-page-numbers');
      if (pagNumbers) {
        pagNumbers.innerHTML = '';
        for (let i = 1; i <= totalPages; i++) {
          const btn = document.createElement('button');
          btn.className = `dokumanlar-page-btn ${dokumanlarCurrentPage === i ? 'active' : ''}`;
          btn.textContent = i;
          btn.style = `padding: 4px 10px; border-radius: 4px; border: 1px solid ${dokumanlarCurrentPage === i ? 'var(--primary)' : 'var(--border-color)'}; background: ${dokumanlarCurrentPage === i ? 'var(--primary)' : 'var(--bg-card)'}; color: ${dokumanlarCurrentPage === i ? '#fff' : 'var(--text-main)'}; font-size: 12px; font-weight: 600; cursor: pointer;`;
          btn.addEventListener('click', () => {
            dokumanlarCurrentPage = i;
            renderDokumanlarData();
          });
          pagNumbers.appendChild(btn);
        }
      }

      // Enable/Disable Prev & Next
      const prevBtn = document.getElementById('dokuman-prev-page');
      if (prevBtn) {
        prevBtn.disabled = dokumanlarCurrentPage === 1;
        prevBtn.style.opacity = dokumanlarCurrentPage === 1 ? '0.5' : '1';
      }

      const nextBtn = document.getElementById('dokuman-next-page');
      if (nextBtn) {
        nextBtn.disabled = dokumanlarCurrentPage === totalPages;
        nextBtn.style.opacity = dokumanlarCurrentPage === totalPages ? '0.5' : '1';
      }

      // 7. Render Son Yüklenen Dokümanlar (Block 1)
      const recentList = document.getElementById('dokumanlar-recent-uploaded-list');
      if (recentList) {
        recentList.innerHTML = '';
        const recents = data.recentDocuments || [];
        recents.forEach(r => {
          let iconName = 'file-text';
          let iconColor = '#1e6ffd';
          if (r.ext === 'pdf') iconColor = '#ef4444';
          else if (r.ext === 'excel') { iconName = 'file-spreadsheet'; iconColor = '#10b981'; }
          else if (r.ext === 'word') iconColor = '#3b82f6';

          const div = document.createElement('div');
          div.className = 'dokumanlar-recent-item';
          div.style = 'display:flex; align-items:center; justify-content:space-between; padding:10px 12px; background:var(--bg-main); border-radius:var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 8px;';
          div.innerHTML = `
            <div class="u-9812a576">
              <div style="width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; background-color: ${iconColor}15;">
                <i data-lucide="${iconName}" style="width: 16px; height: 16px; color: ${iconColor};"></i>
              </div>
              <div class="u-214dcfa7">
                <span class="u-19264818">${r.name}</span>
                <span class="u-80fe0716">${r.code} • ${r.creator}</span>
              </div>
            </div>
            <div class="u-9984eb7d">
              <span class="u-64049a19">${r.version}</span>
              <span class="u-80fe0716">${r.date}</span>
            </div>
          `;
          recentList.appendChild(div);
        });
      }

      // 8. Render Yaklaşan Son Geçerlilik Tarihleri (Block 2)
      const expiryList = document.getElementById('dokumanlar-expiry-alerts-list');
      if (expiryList) {
        expiryList.innerHTML = '';
        const futureDocs = allDocs.map(d => {
          if (!d.expiryDate) return { ...d, daysRemaining: 999 };
          const parts = d.expiryDate.split('.');
          const expDate = new Date(parts[2], parts[1] - 1, parts[0]);
          const diffTime = expDate - today;
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return { ...d, daysRemaining: diffDays };
        }).sort((a, b) => a.daysRemaining - b.daysRemaining);

        // Render top 3 alerts
        futureDocs.slice(0, 3).forEach(e => {
          let warnColor = '#ef4444'; // default red
          if (e.daysRemaining > 90) {
            warnColor = '#10b981'; // green
          } else if (e.daysRemaining > 0) {
            warnColor = '#f59e0b'; // orange
          }

          const div = document.createElement('div');
          div.className = 'dokumanlar-expiry-item';
          div.style = 'display:flex; align-items:center; justify-content:space-between; padding:10px 12px; background:var(--bg-main); border-radius:var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 8px;';
          div.innerHTML = `
            <div class="u-9812a576">
              <div style="width: 32px; height: 32px; border-radius: 6px; display: flex; align-items: center; justify-content: center; background-color: ${warnColor}15;">
                <i data-lucide="alert-triangle" style="width: 16px; height: 16px; color: ${warnColor};"></i>
              </div>
              <div class="u-214dcfa7">
                <span class="u-19264818">${e.name}</span>
                <span class="u-80fe0716">${e.code} • ${e.category}</span>
              </div>
            </div>
            <div class="u-9984eb7d">
              <span style="font-size:11.5px; font-weight:700; color:${warnColor};">${e.expiryDate}</span>
              <span class="u-80fe0716">${e.daysRemaining < 0 ? 'Süresi Doldu' : `${e.daysRemaining} gün kaldı`}</span>
            </div>
          `;
          expiryList.appendChild(div);
        });
      }

      // Re-create icons for Lucide
      lucide.createIcons();
    }

    // Modal show/hide functions
    function openDokumanModal() {
      editingDokumanId = null;
      document.getElementById('dokuman-modal-main-title').textContent = "Yeni Doküman Yükle";
      document.getElementById('dokuman-input-name').value = '';
      document.getElementById('dokuman-input-code').value = '';
      document.getElementById('dokuman-input-category').value = 'Tedarikçi Yönetimi';
      document.getElementById('dokuman-input-type').value = 'Prosedür';
      document.getElementById('dokuman-input-version').value = 'v1.0';
      document.getElementById('dokuman-input-expiry').value = '2026-05-26';
      document.getElementById('dokuman-input-status').value = 'Yayınlandı';
      document.getElementById('dokuman-input-file').value = '';

      document.getElementById('dokuman-upload-modal').style.display = 'flex';
    }

    function closeDokumanModal() {
      document.getElementById('dokuman-upload-modal').style.display = 'none';
      editingDokumanId = null;
    }

    // Save and upload actions
    function handleSaveDokuman() {
      const name = document.getElementById('dokuman-input-name').value.trim();
      const code = document.getElementById('dokuman-input-code').value.trim();
      const category = document.getElementById('dokuman-input-category').value;
      const type = document.getElementById('dokuman-input-type').value;
      const version = document.getElementById('dokuman-input-version').value.trim() || 'v1.0';
      const expiry = document.getElementById('dokuman-input-expiry').value;
      const status = document.getElementById('dokuman-input-status').value;
      const fileInput = document.getElementById('dokuman-input-file');

      if (!name || !code) {
        alert('Lütfen doküman adı ve kodunu doldurunuz.');
        return;
      }

      let ext = 'pdf';
      if (fileInput && fileInput.files && fileInput.files.length > 0) {
        const filename = fileInput.files[0].name;
        const rawExt = filename.split('.').pop().toLowerCase();
        if (rawExt === 'doc' || rawExt === 'docx') ext = 'word';
        else if (rawExt === 'xls' || rawExt === 'xlsx') ext = 'excel';
        else ext = rawExt;
      }

      const data = getData();
      const formattedExpiryDate = expiry ? expiry.split('-').reverse().join('.') : '26.05.2026';

      if (editingDokumanId !== null) {
        // Edit Mode
        const doc = data.documents.find(d => d.id === editingDokumanId);
        if (doc) {
          doc.name = name;
          doc.code = code;
          doc.category = category;
          doc.type = type;
          doc.version = version;
          doc.expiryDate = formattedExpiryDate;
          doc.status = status;
          doc.ext = ext;
          doc.reviewDate = '26.05.2024';
        }
        editingDokumanId = null;
        alert('Doküman revizyonu başarıyla kaydedildi.');
      } else {
        // Create Mode
        const nextId = data.documents.length > 0 ? Math.max(...data.documents.map(d => d.id)) + 1 : 1;
        const newDoc = {
          id: nextId,
          name: name,
          code: code,
          category: category,
          type: type,
          version: version,
          publishDate: '26.05.2024',
          reviewDate: '26.05.2024',
          expiryDate: formattedExpiryDate,
          status: status,
          ext: ext
        };
        data.documents.unshift(newDoc);

        // Add to recent uploaded
        const nextRecentId = data.recentDocuments.length > 0 ? Math.max(...data.recentDocuments.map(r => r.id)) + 1 : 101;
        const newRecent = {
          id: nextRecentId,
          name: name,
          code: code,
          date: '26.05.2024 12:00',
          version: version,
          creator: 'Sistem Yöneticisi',
          ext: ext
        };
        data.recentDocuments.unshift(newRecent);
        if (data.recentDocuments.length > 5) data.recentDocuments.pop();

        alert('Yeni doküman başarıyla yüklendi.');
      }

      localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
      closeDokumanModal();
      renderDokumanlarData();
    }

    // Edit Document Triggered from Table row
    function editDokuman(id) {
      const data = getData();
      const doc = data.documents.find(d => d.id === id);
      if (!doc) return;

      editingDokumanId = id;
      document.getElementById('dokuman-modal-main-title').textContent = "Doküman Revize Et";
      document.getElementById('dokuman-input-name').value = doc.name;
      document.getElementById('dokuman-input-code').value = doc.code;
      document.getElementById('dokuman-input-category').value = doc.category;
      document.getElementById('dokuman-input-type').value = doc.type;
      document.getElementById('dokuman-input-version').value = doc.version;
      document.getElementById('dokuman-input-status').value = doc.status;

      if (doc.expiryDate) {
        const parts = doc.expiryDate.split('.');
        document.getElementById('dokuman-input-expiry').value = `${parts[2]}-${parts[1]}-${parts[0]}`;
      }

      document.getElementById('dokuman-upload-modal').style.display = 'flex';
    }

    // Delete Document
    function deleteDokuman(id) {
      if (confirm('Bu dokümanı silmek istediğinize emin misiniz?')) {
        const data = getData();
        data.documents = data.documents.filter(d => d.id !== id);
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        renderDokumanlarData();
      }
    }

    // Download Document
    function downloadDokuman(id) {
      const data = getData();
      const doc = data.documents.find(d => d.id === id);
      if (doc) {
        alert(`"${doc.name} (${doc.code})" dokümanı indiriliyor (Simüle Edildi).`);
      }
    }

    // Sidebar category trigger helper
    function setDokumanlarCategory(catKey) {
      dokumanlarActiveCategory = catKey;
      dokumanlarCurrentPage = 1;
      renderDokumanlarData();
    }

    // Init Events for Dokümanlar
    function initDokumanlarEvents() {
      // 1. Search filter input listener
      const searchInput = document.getElementById('dokumanlar-search');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          dokumanlarSearchQuery = searchInput.value;
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        });
      }

      // 2. Advanced filters select listeners
      const filterCat = document.getElementById('filter-dokuman-category');
      if (filterCat) {
        filterCat.addEventListener('change', () => {
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        });
      }

      const filterType = document.getElementById('filter-dokuman-type');
      if (filterType) {
        filterType.addEventListener('change', () => {
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        });
      }

      const filterStatus = document.getElementById('filter-dokuman-status');
      if (filterStatus) {
        filterStatus.addEventListener('change', () => {
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        });
      }

      // 3. Clear Filters Action
      const clearBtn = document.getElementById('btn-dokumanlar-clear');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (searchInput) searchInput.value = '';
          if (filterCat) filterCat.value = 'Tümü';
          if (filterType) filterType.value = 'Tümü';
          if (filterStatus) filterStatus.value = 'Tümü';

          dokumanlarSearchQuery = '';
          dokumanlarActiveCategory = 'all';
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
          alert('Tüm filtreler başarıyla sıfırlandı.');
        });
      }

      const moreFiltersBtn = document.getElementById('btn-dokumanlar-more');
      if (moreFiltersBtn) {
        moreFiltersBtn.addEventListener('click', () => {
          alert('Gelişmiş filtreleme ve detaylı arama paneli yüklendi.');
        });
      }

      // 4. Date range filter
      const dateRangeBtn = document.getElementById('btn-dokumanlar-date-filter');
      if (dateRangeBtn) {
        dateRangeBtn.addEventListener('click', () => {
          const rangeVal = document.getElementById('dokumanlar-date-range').value;
          alert(`Tarih süzgeci aktif edildi: ${rangeVal}`);
        });
      }

      // 5. Modal Open Trigger
      const uploadMainBtn = document.getElementById('btn-dokumanlar-upload-main');
      if (uploadMainBtn) {
        uploadMainBtn.addEventListener('click', openDokumanModal);
      }

      // 6. Modal Cancel Trigger
      const modalBtnCancel = document.getElementById('dokuman-modal-btn-cancel');
      if (modalBtnCancel) {
        modalBtnCancel.addEventListener('click', closeDokumanModal);
      }

      const modalBtnClose = document.getElementById('dokuman-modal-btn-close');
      if (modalBtnClose) {
        modalBtnClose.addEventListener('click', closeDokumanModal);
      }

      // 7. Modal Save Trigger
      const modalBtnSave = document.getElementById('dokuman-modal-btn-save');
      if (modalBtnSave) {
        modalBtnSave.addEventListener('click', handleSaveDokuman);
      }

      // 8. Pagination Actions
      const prevPageBtn = document.getElementById('dokuman-prev-page');
      if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
          if (dokumanlarCurrentPage > 1) {
            dokumanlarCurrentPage--;
            renderDokumanlarData();
          }
        });
      }

      const nextPageBtn = document.getElementById('dokuman-next-page');
      if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
          dokumanlarCurrentPage++;
          renderDokumanlarData();
        });
      }

      const limitSelect = document.getElementById('dokuman-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', () => {
          dokumanlarPageSize = parseInt(limitSelect.value) || 10;
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        });
      }

      // 9. Quick Actions Grid Click Bindings
      const quickUpload = document.getElementById('quick-upload-doc');
      if (quickUpload) {
        quickUpload.addEventListener('click', openDokumanModal);
      }

      const quickCreateFolder = document.getElementById('quick-create-folder');
      if (quickCreateFolder) {
        quickCreateFolder.addEventListener('click', () => {
          const folderName = prompt('Yeni Klasör Adı:');
          if (folderName) {
            alert(`"${folderName}" klasörü başarıyla oluşturuldu.`);
          }
        });
      }

      const quickBulk = document.getElementById('quick-bulk-download');
      if (quickBulk) {
        quickBulk.addEventListener('click', () => {
          alert('Tüm listelenen dokümanlar toplu zip arşivi olarak indiriliyor.');
        });
      }

      const quickHistory = document.getElementById('quick-version-history');
      if (quickHistory) {
        quickHistory.addEventListener('click', () => {
          alert('Versiyon Karşılaştırma & Geçmiş Log Kayıtları Aracı Açıldı.');
        });
      }

      const quickReview = document.getElementById('quick-review-requests');
      if (quickReview) {
        quickReview.addEventListener('click', () => {
          alert('İmza onayı ve gözden geçirme istek akışı paneli açıldı.');
        });
      }

      const quickTrash = document.getElementById('quick-trash-bin');
      if (quickTrash) {
        quickTrash.addEventListener('click', () => {
          alert('Geri dönüşüm kutusu açıldı.');
        });
      }

      // 10. Links in bottom cards
      const linkRecent = document.getElementById('link-view-all-recent');
      if (linkRecent) {
        linkRecent.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Son yüklenen tüm dokümanların detaylı log listesi açıldı.');
        });
      }

      const linkExpiry = document.getElementById('link-view-all-expiry');
      if (linkExpiry) {
        linkExpiry.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Sertifikası veya geçerliliği bitecek tüm tedarikçi belgelerinin listesi.');
        });
      }
    }