// ==========================================
// VIEW MODULE: view-projeler
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-projeler'] = `
<div class="view-container" id="view-projeler">
  <style>
    /* Premium Modern Styles for Projeler Module */
    .projeler-view-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding: 4px;
      font-family: 'Inter', sans-serif;
    }

    /* Stats Grid */
    .projeler-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
    }

    .projeler-stat-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .projeler-stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      border-color: var(--primary);
    }

    .projeler-stat-icon-box {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 20px;
    }

    .projeler-stat-card.total .projeler-stat-icon-box { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
    .projeler-stat-card.ongoing .projeler-stat-icon-box { background: linear-gradient(135deg, #06b6d4, #0891b2); }
    .projeler-stat-card.warning .projeler-stat-icon-box { background: linear-gradient(135deg, #f59e0b, #d97706); }
    .projeler-stat-card.danger .projeler-stat-icon-box { background: linear-gradient(135deg, #ef4444, #b91c1c); }
    .projeler-stat-card.completed .projeler-stat-icon-box { background: linear-gradient(135deg, #10b981, #047857); }

    .projeler-stat-info {
      display: flex;
      flex-direction: column;
    }

    .projeler-stat-value {
      font-size: 24px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.2;
    }

    .projeler-stat-label {
      font-size: 12px;
      font-weight: 500;
      color: #64748b;
    }

    /* Layout: Left Content & Right Drawer */
    .projeler-layout {
      display: flex;
      gap: 20px;
      align-items: flex-start;
      min-height: 550px;
    }

    .projeler-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 16px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    /* Filter Panel */
    .projeler-filter-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 12px;
      padding-bottom: 4px;
    }

    .projeler-search-wrapper {
      position: relative;
      flex: 1;
      min-width: 200px;
    }

    .projeler-search-wrapper input {
      width: 100%;
      height: 38px;
      padding: 0 16px 0 38px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 13.5px;
      background-color: #f8fafc;
      transition: all 0.2s ease;
    }

    .projeler-search-wrapper input:focus {
      border-color: var(--primary);
      background-color: #ffffff;
      box-shadow: 0 0 0 3px rgba(30, 111, 253, 0.15);
      outline: none;
    }

    .projeler-search-icon {
      position: absolute;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: #94a3b8;
      pointer-events: none;
    }

    .projeler-select {
      height: 38px;
      padding: 0 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background-color: #ffffff;
      font-size: 13px;
      color: #334155;
      min-width: 140px;
      cursor: pointer;
      transition: all 0.2s;
    }

    .projeler-select:focus {
      border-color: var(--primary);
      outline: none;
    }

    .projeler-btn {
      height: 38px;
      padding: 0 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: all 0.2s;
      border: 1px solid transparent;
    }

    .projeler-btn-primary {
      background-color: var(--primary);
      color: #ffffff;
    }

    .projeler-btn-primary:hover {
      background-color: #165fd4;
    }

    .projeler-btn-outline {
      background-color: #ffffff;
      border-color: #cbd5e1;
      color: #334155;
    }

    .projeler-btn-outline:hover {
      background-color: #f8fafc;
      border-color: #94a3b8;
    }

    /* Premium Grid Architecture */
    .premium-grid-container--projeler {
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      overflow: hidden;
      background: #ffffff;
    }

    .premium-grid-header--projeler {
      display: grid;
      grid-template-columns: 85px 2fr 1fr 1fr 105px 1fr 135px 80px;
      background-color: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      padding: 12px 16px;
      font-size: 12px;
      font-weight: 700;
      color: #475569;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      user-select: none;
    }

    .premium-grid-header-cell {
      display: flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
    }

    .premium-grid-header-cell:hover {
      color: var(--primary);
    }

    .premium-grid-body--projeler {
      display: flex;
      flex-direction: column;
    }

    .premium-grid-row--projeler {
      display: grid;
      grid-template-columns: 85px 2fr 1fr 1fr 105px 1fr 135px 80px;
      border-bottom: 1px solid #e2e8f0;
      padding: 12px 16px;
      font-size: 13.5px;
      color: #334155;
      align-items: center;
      transition: all 0.2s ease;
      cursor: pointer;
    }

    /* Durum Column Alignment */
    .premium-grid-header--projeler > *:nth-child(7),
    .premium-grid-row--projeler > *:nth-child(7) {
      justify-content: flex-start !important;
      text-align: left !important;
      display: flex !important;
      align-items: center !important;
    }

    .premium-grid-row--projeler:hover {
      background-color: #f1f5f9;
    }

    .premium-grid-row--projeler.selected-row {
      background-color: #eff6ff;
      border-left: 3px solid var(--primary);
      padding-left: 13px;
    }

    /* Progress bar design */
    .projeler-progress-container {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 90%;
    }

    .projeler-progress-bar-bg {
      width: 100%;
      height: 6px;
      background-color: #e2e8f0;
      border-radius: 4px;
      overflow: hidden;
    }

    .projeler-progress-bar-fill {
      height: 100%;
      border-radius: 4px;
      background: linear-gradient(90deg, #3b82f6, #2563eb);
      transition: width 0.4s ease;
    }

    .projeler-progress-text {
      font-size: 11px;
      font-weight: 700;
      color: #475569;
    }

    /* Badges */
    .projeler-badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      text-transform: capitalize;
    }

    .projeler-badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }

    .projeler-badge.devam-ediyor { background: #eff6ff; color: #1e6ffd; }
    .projeler-badge.devam-ediyor .projeler-badge-dot { background: #1e6ffd; }

    .projeler-badge.tamamlandi { background: #ecfdf5; color: #10b981; }
    .projeler-badge.tamamlandi .projeler-badge-dot { background: #10b981; }

    .projeler-badge.yaklasan-bitis { background: #fffbeb; color: #d97706; }
    .projeler-badge.yaklasan-bitis .projeler-badge-dot { background: #d97706; }

    .projeler-badge.geciken { background: #fef2f2; color: #ef4444; }
    .projeler-badge.geciken .projeler-badge-dot { background: #ef4444; }

    .projeler-badge.yuksek { background: #fef2f2; color: #ef4444; }
    .projeler-badge.orta { background: #fffbeb; color: #d97706; }
    .projeler-badge.dusuk { background: #ecfdf5; color: #10b981; }

    /* Actions buttons */
    .projeler-actions {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .projeler-action-btn {
      width: 28px;
      height: 28px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #64748b;
      transition: all 0.2s;
      border: 1px solid transparent;
      background: transparent;
    }

    .projeler-action-btn:hover {
      background-color: #f1f5f9;
      color: #0f172a;
    }

    .projeler-action-btn.delete:hover {
      background-color: #fee2e2;
      color: #ef4444;
    }

    /* Right Drawer Panel */
    .projeler-drawer {
      width: 380px;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      align-self: stretch;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .projeler-drawer.sh-hidden {
      display: none;
    }

    .projeler-drawer-header {
      padding: 16px 20px;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background-color: #ffffff;
    }

    .projeler-drawer-header h3 {
      font-size: 16px;
      font-weight: 700;
      color: #0f172a;
      margin: 0;
    }

    .projeler-drawer-close {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      background: #f1f5f9;
      color: #64748b;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
    }

    .projeler-drawer-close:hover {
      background-color: #e2e8f0;
      color: #0f172a;
    }

    .projeler-drawer-hero {
      padding: 20px;
      background: linear-gradient(135deg, #f8fafc, #f1f5f9);
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .projeler-drawer-hero-icon {
      width: 52px;
      height: 52px;
      border-radius: 12px;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
    }

    .projeler-drawer-hero-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
      flex: 1;
    }

    .projeler-drawer-hero-title {
      font-size: 15px;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.3;
    }

    .projeler-drawer-hero-code {
      font-family: monospace;
      font-size: 11.5px;
      font-weight: 600;
      color: #64748b;
      background-color: #e2e8f0;
      padding: 1px 6px;
      border-radius: 4px;
      align-self: flex-start;
    }

    .projeler-drawer-tabs {
      display: flex;
      border-bottom: 1px solid #e2e8f0;
      background-color: #f8fafc;
      padding: 0 12px;
    }

    .projeler-drawer-tab-btn {
      padding: 12px 16px;
      font-size: 12.5px;
      font-weight: 600;
      color: #64748b;
      background: transparent;
      border: none;
      border-bottom: 2px solid transparent;
      cursor: pointer;
      transition: all 0.2s;
    }

    .projeler-drawer-tab-btn:hover {
      color: var(--primary);
    }

    .projeler-drawer-tab-btn.active {
      color: var(--primary);
      border-bottom-color: var(--primary);
    }

    .projeler-drawer-body {
      padding: 20px;
      flex: 1;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .projeler-drawer-grid {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .projeler-drawer-item {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .projeler-drawer-item label {
      font-size: 11px;
      font-weight: 700;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .projeler-drawer-item p {
      font-size: 13.5px;
      color: #334155;
      font-weight: 500;
      margin: 0;
    }

    .projeler-drawer-item p.description {
      line-height: 1.5;
      color: #64748b;
    }

    .projeler-drawer-footer {
      padding: 16px 20px;
      border-top: 1px solid #e2e8f0;
      background-color: #f8fafc;
      display: flex;
      justify-content: flex-end;
    }

    /* Modal dialog */
    .projeler-modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(15, 23, 42, 0.4);
      backdrop-filter: blur(4px);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .projeler-modal-backdrop.sh-hidden {
      display: none;
    }

    .projeler-modal {
      width: 500px;
      background-color: #ffffff;
      border-radius: 12px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }

    .projeler-modal-header {
      padding: 16px 20px;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .projeler-modal-header h2 {
      font-size: 16px;
      font-weight: 700;
      color: #0f172a;
      margin: 0;
    }

    .projeler-modal-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      max-height: 480px;
      overflow-y: auto;
    }

    .projeler-form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .projeler-form-group label {
      font-size: 12.5px;
      font-weight: 600;
      color: #475569;
    }

    .projeler-form-group input,
    .projeler-form-group select,
    .projeler-form-group textarea {
      height: 38px;
      padding: 0 12px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 13.5px;
      transition: border-color 0.2s;
    }

    .projeler-form-group textarea {
      height: 80px;
      padding: 8px 12px;
      resize: none;
    }

    .projeler-form-group input:focus,
    .projeler-form-group select:focus,
    .projeler-form-group textarea:focus {
      border-color: var(--primary);
      outline: none;
    }

    .projeler-modal-footer {
      padding: 16px 20px;
      border-top: 1px solid #e2e8f0;
      background-color: #f8fafc;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
    }
  </style>

  <div class="projeler-view-container">
    <!-- Row 1: Statistics Cards -->
    <div class="projeler-stats-grid">
      <div class="projeler-stat-card total">
        <div class="projeler-stat-icon-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
        </div>
        <div class="projeler-stat-info">
          <span class="projeler-stat-value" id="projeler-stat-total">12</span>
          <span class="projeler-stat-label">Toplam Proje</span>
        </div>
      </div>

      <div class="projeler-stat-card ongoing">
        <div class="projeler-stat-icon-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>
        </div>
        <div class="projeler-stat-info">
          <span class="projeler-stat-value" id="projeler-stat-ongoing">7</span>
          <span class="projeler-stat-label">Devam Eden</span>
        </div>
      </div>

      <div class="projeler-stat-card warning">
        <div class="projeler-stat-icon-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        </div>
        <div class="projeler-stat-info">
          <span class="projeler-stat-value" id="projeler-stat-warning">2</span>
          <span class="projeler-stat-label">Yaklaşan Bitiş</span>
        </div>
      </div>

      <div class="projeler-stat-card danger">
        <div class="projeler-stat-icon-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
        </div>
        <div class="projeler-stat-info">
          <span class="projeler-stat-value" id="projeler-stat-danger">1</span>
          <span class="projeler-stat-label">Geciken</span>
        </div>
      </div>

      <div class="projeler-stat-card completed">
        <div class="projeler-stat-icon-box">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <div class="projeler-stat-info">
          <span class="projeler-stat-value" id="projeler-stat-completed">2</span>
          <span class="projeler-stat-label">Tamamlanan</span>
        </div>
      </div>
    </div>

    <!-- Row 2: Layout Section (Grid & Right Drawer) -->
    <div class="projeler-layout">
      <!-- Left Panel: Main Grid & Filters -->
      <div class="projeler-main">


        <!-- Premium Grid Container -->
        <div class="premium-grid-container premium-grid-container--projeler">
          <div class="premium-grid-header premium-grid-header--projeler">
            <div class="premium-grid-header-cell" data-sort="code">Kod <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="name">Proje Adı <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="category">Kategori <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="owner">Sahip <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="endDate">Bitiş Tarihi <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="progress">İlerleme <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div class="premium-grid-header-cell" data-sort="status">Durum <svg class="sort-icon hidden" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6 6-6-6M18 9l-6-6-6 6"/></svg></div>
            <div style="text-align: right;">İşlemler</div>
          </div>
          <div class="premium-grid-body premium-grid-body--projeler" id="projeler-tbody">
            <!-- Dynamic projects list rows -->
          </div>
        </div>

        <!-- Pagination Row -->
        <div class="pagination-row-container">
          <span class="pagination-stats" id="projeler-pagination-stats">1 - 10 / 12 kayıt</span>
          <div class="pagination-container" id="projeler-pagination">
            <!-- Dynamic page buttons -->
          </div>
        </div>
      </div>

      <!-- Right Panel: Drawer Detail View -->
      <div class="projeler-drawer sh-hidden" id="projeler-drawer">
        <!-- Hero Area -->
        <div class="projeler-drawer-hero" style="position: relative;">
       
          <div class="projeler-drawer-hero-info">
            <h4 class="projeler-drawer-hero-title" id="projeler-drawer-title">Proje Seçin</h4>
            <span class="projeler-drawer-hero-code" id="projeler-drawer-code">-</span>
          </div>
          <button class="projeler-action-btn edit" id="projeler-drawer-edit-btn" style="position: absolute; right: 16px; top: 50%; transform: translateY(-50%); width: 32px; height: 32px; border-radius: 50%; background: #ffffff; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: center; color: var(--primary); cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,0.05); transition: all 0.2s;" title="Düzenle">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path></svg>
          </button>
        </div>

        <!-- Detail Tabs -->
        <div class="projeler-drawer-tabs">
          <button class="projeler-drawer-tab-btn active">Genel Bilgiler</button>
        </div>

        <!-- Body Details -->
        <div class="projeler-drawer-body">
          <!-- VIEW MODE CONTAINER -->
          <div class="projeler-drawer-grid" id="projeler-drawer-view-container">
            <div class="projeler-drawer-item">
              <label>Kategori</label>
              <p id="projeler-drawer-category">-</p>
            </div>
            <div class="projeler-drawer-item">
              <label>Proje Sahibi</label>
              <p id="projeler-drawer-owner">-</p>
            </div>
            <div class="projeler-drawer-item">
              <label>Başlangıç Tarihi</label>
              <p id="projeler-drawer-start-date">-</p>
            </div>
            <div class="projeler-drawer-item">
              <label>Bitiş Tarihi</label>
              <p id="projeler-drawer-end-date">-</p>
            </div>
            <div class="projeler-drawer-item">
              <label>İlerleme</label>
              <div class="projeler-progress-container" style="margin-top: 4px;">
                <div class="projeler-progress-bar-bg">
                  <div class="projeler-progress-bar-fill" id="projeler-drawer-progress-fill" style="width: 0%;"></div>
                </div>
                <span class="projeler-progress-text" id="projeler-drawer-progress-text">0%</span>
              </div>
            </div>
            <div class="projeler-drawer-item">
              <label>Bütçe</label>
              <p id="projeler-drawer-budget">-</p>
            </div>
            <div class="projeler-drawer-item">
              <label>Risk Seviyesi</label>
              <p style="margin-top: 2px;"><span class="projeler-badge dusuk" id="projeler-drawer-risk">-</span></p>
            </div>
            <div class="projeler-drawer-item">
              <label>Açıklama</label>
              <p class="description" id="projeler-drawer-description">-</p>
            </div>
          </div>

          <!-- EDIT MODE CONTAINER -->
          <div class="projeler-drawer-grid sh-hidden" id="projeler-drawer-edit-container" style="gap: 12px;">
            <div class="projeler-drawer-item">
              <label>Proje Adı</label>
              <input type="text" id="projeler-drawer-edit-name" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
            </div>
            <div class="projeler-drawer-item">
              <label>Proje Kodu</label>
              <input type="text" id="projeler-drawer-edit-code" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
            </div>
            <div class="projeler-drawer-item">
              <label>Kategori</label>
              <select id="projeler-drawer-edit-category" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                <option value="BT Projeleri">BT Projeleri</option>
                <option value="Uyum Projeleri">Uyum Projeleri</option>
                <option value="Süreç İyileştirme">Süreç İyileştirme</option>
              </select>
            </div>
            <div class="projeler-drawer-item">
              <label>Proje Sahibi</label>
              <input type="text" id="projeler-drawer-edit-owner" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="projeler-drawer-item">
                <label>Başlangıç</label>
                <input type="date" id="projeler-drawer-edit-start-date" style="width: 100%; height: 36px; padding: 0 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px;">
              </div>
              <div class="projeler-drawer-item">
                <label>Bitiş</label>
                <input type="date" id="projeler-drawer-edit-end-date" style="width: 100%; height: 36px; padding: 0 8px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 12px;">
              </div>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="projeler-drawer-item">
                <label>İlerleme (%)</label>
                <input type="number" id="projeler-drawer-edit-progress" min="0" max="100" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
              </div>
              <div class="projeler-drawer-item">
                <label>Risk</label>
                <select id="projeler-drawer-edit-risk" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                  <option value="Düşük">Düşük</option>
                  <option value="Orta">Orta</option>
                  <option value="Yüksek">Yüksek</option>
                </select>
              </div>
            </div>
            <div class="projeler-drawer-item">
              <label>Bütçe</label>
              <input type="text" id="projeler-drawer-edit-budget" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
            </div>
            <div class="projeler-drawer-item">
              <label>Açıklama</label>
              <textarea id="projeler-drawer-edit-description" style="width: 100%; height: 60px; padding: 6px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; resize: none;"></textarea>
            </div>
          </div>
        </div>

        <!-- View Mode Footer -->
        <div class="projeler-drawer-footer sh-hidden" id="projeler-drawer-view-footer" style="display: none !important;">
        </div>

        <!-- Edit Mode Footer -->
        <div class="projeler-drawer-footer sh-hidden" id="projeler-drawer-edit-footer" style="gap: 10px;">
          <button class="projeler-btn projeler-btn-outline" id="projeler-drawer-btn-cancel" style="flex: 1; justify-content: center;">İptal</button>
          <button class="projeler-btn projeler-btn-primary" id="projeler-drawer-btn-save" style="flex: 1; justify-content: center;">Kaydet</button>
        </div>
      </div>
    </div>
  </div>

  <!-- POPUP MODAL: Add / Edit Project -->
  <div class="projeler-modal-backdrop sh-hidden" id="projeler-modal-backdrop">
    <div class="projeler-modal">
      <div class="projeler-modal-header">
        <h2 id="projeler-modal-title">Yeni Proje Ekle</h2>
        <button class="projeler-drawer-close" id="projeler-modal-close">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <form id="projeler-form">
        <input type="hidden" id="projeler-form-id">
        <div class="projeler-modal-body">
          <div class="projeler-form-group">
            <label for="projeler-form-code">Proje Kodu</label>
            <input type="text" id="projeler-form-code" placeholder="Örn: PRJ-001" required>
          </div>
          <div class="projeler-form-group">
            <label for="projeler-form-name">Proje Adı</label>
            <input type="text" id="projeler-form-name" placeholder="Projenin başlığı..." required>
          </div>
          <div class="projeler-form-group">
            <label for="projeler-form-category">Kategori</label>
            <select id="projeler-form-category" required>
              <option value="BT Projeleri">BT Projeleri</option>
              <option value="Uyum Projeleri">Uyum Projeleri</option>
              <option value="Süreç İyileştirme">Süreç İyileştirme</option>
            </select>
          </div>
          <div class="projeler-form-group">
            <label for="projeler-form-owner">Proje Sahibi</label>
            <input type="text" id="projeler-form-owner" placeholder="Proje sorumlusu..." required>
          </div>
          <div class="projeler-form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="projeler-form-group" style="gap: 4px;">
              <label for="projeler-form-start-date">Başlangıç Tarihi</label>
              <input type="date" id="projeler-form-start-date" required>
            </div>
            <div class="projeler-form-group" style="gap: 4px;">
              <label for="projeler-form-end-date">Bitiş Tarihi</label>
              <input type="date" id="projeler-form-end-date" required>
            </div>
          </div>
          <div class="projeler-form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="projeler-form-group" style="gap: 4px;">
              <label for="projeler-form-progress">İlerleme (%)</label>
              <input type="number" id="projeler-form-progress" min="0" max="100" value="0" required>
            </div>
            <div class="projeler-form-group" style="gap: 4px;">
              <label for="projeler-form-risk">Risk Seviyesi</label>
              <select id="projeler-form-risk" required>
                <option value="Düşük">Düşük</option>
                <option value="Orta">Orta</option>
                <option value="Yüksek">Yüksek</option>
              </select>
            </div>
          </div>
          <div class="projeler-form-group">
            <label for="projeler-form-budget">Bütçe</label>
            <input type="text" id="projeler-form-budget" placeholder="Örn: ₺450.000 / ₺650.000">
          </div>
          <div class="projeler-form-group">
            <label for="projeler-form-description">Açıklama</label>
            <textarea id="projeler-form-description" placeholder="Projenin amacı ve kapsamı..."></textarea>
          </div>
        </div>
        <div class="projeler-modal-footer">
          <button type="button" class="projeler-btn projeler-btn-outline" id="projeler-form-btn-cancel">İptal</button>
          <button type="submit" class="projeler-btn projeler-btn-primary">Kaydet</button>
        </div>
      </form>
    </div>
  </div>
</div>
`;
