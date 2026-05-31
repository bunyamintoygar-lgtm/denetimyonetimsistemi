// ==========================================
// VIEW MODULE: view-tedarikciler
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-tedarikciler'] = `
<div class="view-container" id="view-tedarikciler">
       
        <!-- KPI Summary Cards Row -->
        <div class="kpi-row u-0d457351">
          <!-- KPI: Toplam Tedarikçi -->
          <div class="kpi-card u-f7ac90d5">
            <div class="kpi-card-header">
              <span class="kpi-title">Toplam Tedarikçi</span>
              <div class="kpi-icon-container blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="users" aria-hidden="true" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
              </div>
            </div>
            <div class="kpi-value" id="t-kpi-total">128</div>
            <div class="kpi-subtext">
              <div class="kpi-pill">Aktif: <span class="u-a44d7c05" id="t-kpi-active">112</span></div>
            </div>
          </div>
          <!-- KPI: Onaylı Tedarikçi -->
          <div class="kpi-card u-4317b4ed">
            <div class="kpi-card-header">
              <span class="kpi-title">Onaylı Tedarikçi</span>
              <div class="kpi-icon-container green">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-check" aria-hidden="true" class="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
              </div>
            </div>
            <div class="kpi-value u-69125006" id="t-kpi-approved">112</div>
            <div class="kpi-subtext">
              <span class="trend-indicator up u-15b680d3">%87,5</span>
              <span class="u-b61f8eb6">toplama oranı</span>
            </div>
          </div>
          <!-- KPI: Bekleyen Tedarikçi -->
          <div class="kpi-card u-babffa0b">
            <div class="kpi-card-header">
              <span class="kpi-title">Bekleyen Tedarikçi</span>
              <div class="kpi-icon-container orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clock" aria-hidden="true" class="lucide lucide-clock"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
              </div>
            </div>
            <div class="kpi-value u-3b7d6e3b" id="t-kpi-pending">8</div>
            <div class="kpi-subtext">
              <span class="trend-indicator up u-562d9297">%6,3</span>
              <span class="u-b61f8eb6">toplama oranı</span>
            </div>
          </div>
          <!-- KPI: Pasif Tedarikçi -->
          <div class="kpi-card u-4fe5e796">
            <div class="kpi-card-header">
              <span class="kpi-title">Pasif Tedarikçi</span>
              <div class="kpi-icon-container red">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-alert" aria-hidden="true" class="lucide lucide-shield-alert"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
              </div>
            </div>
            <div class="kpi-value u-52b1c06a" id="t-kpi-passive">8</div>
            <div class="kpi-subtext">
              <span class="trend-indicator down u-15b680d3">%6,3</span>
              <span class="u-b61f8eb6">toplama oranı</span>
            </div>
          </div>
          <!-- KPI: Yeni Tedarikçi (Bu Ay) -->
          <div class="kpi-card u-b112b8f2">
            <div class="kpi-card-header">
              <span class="kpi-title">Yeni Tedarikçi (Bu Ay)</span>
              <div class="kpi-icon-container purple">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="user-plus" aria-hidden="true" class="lucide lucide-user-plus"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>
              </div>
            </div>
            <div class="kpi-value u-583d5299" id="t-kpi-new">5</div>
            <div class="kpi-subtext">
              <span class="trend-indicator up u-cb4c7bc2">%3,9</span>
              <span class="u-b61f8eb6">aylık büyüme</span>
            </div>
          </div>
        </div>
        <!-- Suppliers Data Table -->
        <div class="premium-grid-container premium-grid-container--tedarikciler">
          <div class="premium-grid-header premium-grid-header--tedarikciler">
            <div class="premium-grid-header-cell">Tedarikçi Ünvanı</div>
            <div class="premium-grid-header-cell">Kategori</div>
            <div class="premium-grid-header-cell">Şehir</div>
            <div class="premium-grid-header-cell">Onay Durumu</div>
            <div class="premium-grid-header-cell">Performans Skoru</div>
            <div class="premium-grid-header-cell">Son Denetim</div>
            <div class="premium-grid-header-cell" style="text-align: center;">Sistem Durumu</div>
            <div style="text-align: right;">İşlemler</div>
          </div>
          <div class="premium-grid-body premium-grid-body--tedarikciler" id="tedarikciler-tbody"></div>
        </div>
        <!-- Table Footer / Client Pagination Controls -->
        <div class="pagination-row-container">
          <span class="pagination-stats" id="pagination-info-text">Loading suppliers...</span>
          <div style="display: flex; align-items: center; gap: 16px;">
            <div class="pagination-container" id="pagination-buttons-container"></div>
            <div>
              <select class="u-efa57ed2" id="pagination-limit-select">
                <option value="10">10 / sayfa</option>
                <option value="20">20 / sayfa</option>
                <option value="50">50 / sayfa</option>
              </select>
            </div>
          </div>
        </div>
      </div>
`;
