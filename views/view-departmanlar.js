// ==========================================
// VIEW MODULE: view-departmanlar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-departmanlar'] = `\
<div class="view-container" id="view-departmanlar">


        <div class="org-main-layout">
          <!-- Left Column: Birim Ağacı -->
          <div class="org-tree-column">
            <div class="org-card">
              <div class="org-card-header">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="network" aria-hidden="true" class="lucide lucide-network"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>
                <h3>Birim Ağacı</h3>
              </div>
              <div class="org-search-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search org-search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input type="text" id="search-department-input" class="org-search-input" placeholder="Birim ara...">
              </div>
              <div class="org-tree-container" id="org-tree-container">
                <!-- Rendered dynamically -->
              </div>
              <div class="org-tree-footer">
                <button class="btn-text-primary" id="org-add-sub-unit-tree-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Alt Birim Ekle
                </button>
              </div>
            </div>
          </div>

          <!-- Center Column: Birim Detayları -->
          <div class="org-details-column" id="org-details-column">
            <!-- Rendered dynamically -->
          </div>

          <!-- Right Column: Organizasyon Özeti & Bu Birimdeki Kişiler -->
          <div class="org-summary-column">
            <!-- Organizasyon Özeti -->
            <div class="org-card summary-card">
              <div class="org-card-header">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="building-2" aria-hidden="true" class="lucide lucide-building-2 summary-icon"><path d="M10 12h4"></path><path d="M10 8h4"></path><path d="M14 21v-3a2 2 0 0 0-4 0v3"></path><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"></path><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"></path></svg>
                <h3>Organizasyon Özeti</h3>
              </div>
              <div class="summary-stats">
                <div class="stat-item">
                  <div class="stat-icon bg-light-blue text-blue">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="layers" aria-hidden="true" class="lucide lucide-layers"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
                  </div>
                  <div class="stat-info">
                    <span class="stat-label">Toplam Birim</span>
                    <span class="stat-value" id="summary-total-units">24</span>
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-icon bg-light-green text-green">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
                  </div>
                  <div class="stat-info">
                    <span class="stat-label">Aktif Birim</span>
                    <span class="stat-value" id="summary-active-units">24</span>
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-icon bg-light-red text-red">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x-circle" aria-hidden="true" class="lucide lucide-x-circle"><circle cx="12" cy="12" r="10"></circle><path d="m15 9-6 6"></path><path d="m9 9 6 6"></path></svg>
                  </div>
                  <div class="stat-info">
                    <span class="stat-label">Pasif Birim</span>
                    <span class="stat-value" id="summary-passive-units">0</span>
                  </div>
                </div>
                <div class="stat-item">
                  <div class="stat-icon bg-light-purple text-purple">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="users" aria-hidden="true" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
                  </div>
                  <div class="stat-info">
                    <span class="stat-label">Toplam Çalışan</span>
                    <span class="stat-value" id="summary-total-employees">268</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bu Birimdeki Kişiler -->
            <div class="org-card people-card">
              <div class="org-card-header">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="users" aria-hidden="true" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
                <h3>Bu Birimdeki Kişiler (<span id="people-count">0</span>)</h3>
              </div>
              <div class="people-list" id="people-list-container">
                <!-- Rendered dynamically -->
              </div>
              <div class="people-footer">
                <a href="#" class="more-people-link" id="more-people-link">+0 kişi daha</a>
                <a href="#" class="view-all-people-link" id="view-all-people-btn">Tümünü Görüntüle →</a>
              </div>
            </div>

            <!-- Hızlı İşlemler -->
            <div class="org-card quick-actions-card">
              <div class="org-card-header">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="zap" aria-hidden="true" class="lucide lucide-zap"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                <h3>Hızlı İşlemler</h3>
              </div>
              <div class="quick-actions-list">
                <button class="btn-outline-danger btn-full" id="org-delete-unit-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg> Birimi Sil
                </button>
                <!-- Inline delete confirmation — hidden by default -->
                <div class="org-delete-confirm-banner" id="org-delete-confirm-banner">
                  <div class="org-delete-confirm-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 6h18"></path>
                      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                    </svg>
                  </div>
                  <div class="org-delete-confirm-text">
                    <span class="org-delete-confirm-title">Birimi silmek istediğinizden emin misiniz?</span>
                    <span class="org-delete-confirm-desc">Alt birimler etkilenecektir. Bu işlem geri alınamaz.</span>
                  </div>
                  <div class="org-delete-confirm-actions">
                    <button class="org-delete-cancel-btn" id="org-delete-cancel-btn">İptal</button>
                    <button class="org-delete-confirm-btn" id="org-delete-confirm-btn">Evet, Sil</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
`;
