// ==========================================
// VIEW MODULE: view-denetim-sablonlari
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-sablonlari'] = `\
<div class="view-container" id="view-denetim-sablonlari">

        <!-- STATS CARDS -->
        <div class="templates-stats-grid">
          <div class="templates-stat-card">
            <div class="templates-stat-info">
              <span class="templates-stat-label">Toplam Şablon</span>
              <span class="templates-stat-value" id="stats-total-templates">0</span>
            </div>
            <div class="templates-stat-icon-circle blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
            </div>
          </div>
          <div class="templates-stat-card">
            <div class="templates-stat-info">
              <span class="templates-stat-label">Aktif Şablon</span>
              <span class="templates-stat-value" id="stats-active-templates">0</span>
            </div>
            <div class="templates-stat-icon-circle green">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
            </div>
          </div>
          <div class="templates-stat-card">
            <div class="templates-stat-info">
              <span class="templates-stat-label">Pasif Şablon</span>
              <span class="templates-stat-value" id="stats-passive-templates">0</span>
            </div>
            <div class="templates-stat-icon-circle red">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
            </div>
          </div>
          <div class="templates-stat-card">
            <div class="templates-stat-info">
              <span class="templates-stat-label">Taslak Şablon</span>
              <span class="templates-stat-value" id="stats-draft-templates">0</span>
            </div>
            <div class="templates-stat-icon-circle yellow">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-3" aria-hidden="true" class="lucide lucide-edit-3"><path d="M13 21h8"></path><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg>
            </div>
          </div>
        </div>

        <!-- TOOLBAR / SEARCH & FILTERS -->
        <div class="templates-table-card">
          <div class="templates-toolbar">
            <div class="templates-filter-group">
              <div class="templates-search-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search templates-search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input type="text" id="templates-search-input" class="templates-search-input" placeholder="Şablon adı veya koduna göre ara...">
              </div>
              <select id="templates-type-filter" class="templates-filter-select">
                <option value="">Tüm Denetim Türleri</option>
              </select>
              <select id="templates-status-filter" class="templates-filter-select">
                <option value="">Tüm Durumlar</option>
                <option value="Aktif">Aktif</option>
                <option value="Pasif">Pasif</option>
                <option value="Taslak">Taslak</option>
              </select>
            </div>
            <div class="templates-btn-group">
              <button class="btn btn-primary" id="btn-add-template-trigger">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus settings-tab-icon"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>Yeni Şablon Ekle
              </button>
            </div>
          </div>

          <!-- TEMPLATES GRID -->
          <div class="premium-grid-container premium-grid-container--denetim-sablonlari" style="border: 1px solid var(--border-color, #e2e8f0); border-radius: 8px; overflow: hidden; background: #ffffff; margin-top: 16px;">
            <div class="premium-grid-header premium-grid-header--denetim-sablonlari">
              <div>Şablon Adı / Açıklama</div>
              <div>Denetim Türü</div>
              <div>Referans / Kaynak</div>
              <div class="text-center-semibold">Versiyon</div>
              <div class="text-center-semibold">Soru Sayısı</div>
              <div>Son Güncelleme</div>
              <div>Durum</div>
              <div class="text-right">İşlemler</div>
            </div>
            <div class="premium-grid-body premium-grid-body--denetim-sablonlari" id="templates-table-body">
              <!-- Will be dynamically populated by PremiumGrid -->
            </div>
          </div>

          <!-- PAGINATION -->
          <div class="pagination-row-container" style="margin-top: 16px; padding: 0 4px;">
            <span class="pagination-stats" id="templates-pagination-stats"></span>
            <div class="pagination-container" id="templates-pagination"></div>
          </div>
        </div>
      </div>
`;
