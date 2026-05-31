// ==========================================
// VIEW MODULE: view-kullanicilar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-kullanicilar'] = `\
<div class="view-container" id="view-kullanicilar">
  <style>
    .kullanicilar-stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 20px;
    }
    .kullanicilar-stats-card {
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 16px;
      display: flex;
      align-items: center;
      gap: 14px;
      box-shadow: 0 1px 3px rgba(0,0,0,.05);
      transition: all .25s ease;
    }
    .kullanicilar-stats-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,.08);
      border-color: var(--primary);
    }
    .kullanicilar-stats-icon-wrapper {
      width: 44px; height: 44px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      color: #fff; flex-shrink: 0;
    }
    .kullanicilar-stats-icon-wrapper.blue  { background: linear-gradient(135deg,#3b82f6,#1d4ed8); }
    .kullanicilar-stats-icon-wrapper.green { background: linear-gradient(135deg,#10b981,#047857); }
    .kullanicilar-stats-icon-wrapper.red   { background: linear-gradient(135deg,#ef4444,#b91c1c); }
    .kullanicilar-stats-info { display: flex; flex-direction: column; gap: 2px; }
    .kullanicilar-stats-label { font-size: 12px; font-weight: 500; color: #64748b; }
    .kullanicilar-stats-value { font-size: 24px; font-weight: 700; color: #0f172a; line-height: 1.2; }

    .kullanicilar-profile-cell { display: flex; align-items: center; gap: 10px; }
    .kullanicilar-avatar {
      width: 36px; height: 36px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; color: #fff; flex-shrink: 0;
    }
    .kullanicilar-avatar.color-1  { background: linear-gradient(135deg,#6366f1,#4f46e5); }
    .kullanicilar-avatar.color-2  { background: linear-gradient(135deg,#ec4899,#db2777); }
    .kullanicilar-avatar.color-3  { background: linear-gradient(135deg,#14b8a6,#0d9488); }
    .kullanicilar-avatar.color-4  { background: linear-gradient(135deg,#f59e0b,#d97706); }
    .kullanicilar-avatar.color-5  { background: linear-gradient(135deg,#8b5cf6,#7c3aed); }
    .kullanicilar-avatar.color-6  { background: linear-gradient(135deg,#3b82f6,#2563eb); }
    .kullanicilar-avatar.color-7  { background: linear-gradient(135deg,#ef4444,#dc2626); }
    .kullanicilar-avatar.color-8  { background: linear-gradient(135deg,#10b981,#059669); }
    .kullanicilar-avatar.color-9  { background: linear-gradient(135deg,#f97316,#ea580c); }
    .kullanicilar-avatar.color-10 { background: linear-gradient(135deg,#0ea5e9,#0284c7); }
    .kullanicilar-name { font-size: 13.5px; font-weight: 600; color: #0f172a; line-height: 1.3; }
    .kullanicilar-role-tag { font-size: 11px; color: #64748b; }

    .kul-badge {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 3px 9px; border-radius: 20px;
      font-size: 11px; font-weight: 700;
    }
    .kul-badge-dot { width: 6px; height: 6px; border-radius: 50%; }
    .kul-badge.aktif  { background: #ecfdf5; color: #10b981; }
    .kul-badge.aktif  .kul-badge-dot { background: #10b981; }
    .kul-badge.pasif  { background: #fef2f2; color: #ef4444; }
    .kul-badge.pasif  .kul-badge-dot { background: #ef4444; }

    .kullanicilar-actions { display: flex; align-items: center; gap: 4px; justify-content: flex-end; }
    .kullanicilar-action-btn {
      width: 28px; height: 28px; border-radius: 6px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; color: #64748b;
      transition: all .15s; border: 1px solid transparent; background: transparent;
    }
    .kullanicilar-action-btn:hover { background: #f1f5f9; color: #0f172a; }
    .kullanicilar-action-btn.delete:hover { background: #fee2e2; color: #ef4444; }
    .kul-empty { padding: 48px 16px; text-align: center; color: #94a3b8; font-size: 13.5px; }
  </style>

  <!-- Stats Cards -->
  <div class="kullanicilar-stats-grid" id="kullanicilar-stats-grid"></div>

  <!-- PremiumGrid -->
  <div class="premium-grid-container premium-grid-container--kullanicilar">
    <div class="premium-grid-header premium-grid-header--kullanicilar">
      <div class="premium-grid-header-cell">Kullanıcı</div>
      <div class="premium-grid-header-cell">E-posta</div>
      <div class="premium-grid-header-cell">Rol</div>
      <div class="premium-grid-header-cell">Departman</div>
      <div class="premium-grid-header-cell">Durum</div>
      <div class="premium-grid-header-cell">Son Giriş</div>
      <div style="text-align:right">İşlemler</div>
    </div>
    <div class="premium-grid-body premium-grid-body--kullanicilar" id="kullanicilar-table-body"></div>
  </div>

  <!-- Pagination -->
  <div class="pagination-row-container">
    <span class="pagination-stats" id="kullanicilar-pagination-info">0 kullanıcı</span>
    <div class="pagination-container" id="kullanicilar-pagination-buttons"></div>
  </div>
</div>
`;
