// ==========================================
// VIEW MODULE: view-ayarlar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-ayarlar'] = `\
<div class="view-container" id="view-ayarlar">

        <div class="ayarlar-layout">
          <!-- 12 categories grid -->

          <div class="ayarlar-grid" id="ayarlar-categories-grid">
            <!-- Will be populated dynamically via JS -->
          </div>

          <!-- 3-Column main configurations panel -->
          <div class="ayarlar-main-grid">
            <!-- Genel Sistem Ayarları Column -->
            <div class="ayarlar-form-card">
              <div class="ayarlar-form-header">
                <h3 class="ayarlar-form-title" data-i18n="settings_general_title">Genel Sistem Ayarları</h3>
              </div>
              <div class="ayarlar-form-body">
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_system_name">Sistem Adı</label>
                  <input type="text" id="setting-system-name" class="ayarlar-form-input" value="Tedarikçi Performans Takibi ve Denetim Sistemi">
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_language">Dil</label>
                  <select id="setting-language" class="ayarlar-form-select">
                    <option value="tr" selected="">Türkçe</option>
                    <option value="en">English</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_timezone">Zaman Dilimi</label>
                  <select id="setting-timezone" class="ayarlar-form-select">
                    <option value="Europe/Istanbul" selected="">(UTC+03:00) İstanbul</option>
                    <option value="Europe/London">(UTC+00:00) London</option>
                    <option value="Europe/Paris">(UTC+01:00) Paris</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_date_format">Tarih Formatı</label>
                  <select id="setting-date-format" class="ayarlar-form-select">
                    <option value="dd.mm.yyyy" selected="">dd.mm.yyyy</option>
                    <option value="yyyy-mm-dd">yyyy-mm-dd</option>
                    <option value="mm/dd/yyyy">mm/dd/yyyy</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_time_format">Saat Formatı</label>
                  <select id="setting-time-format" class="ayarlar-form-select">
                    <option value="24" selected="">24 Saat</option>
                    <option value="12">12 Saat</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label" data-i18n="settings_currency">Para Birimi</label>
                  <select id="setting-currency" class="ayarlar-form-select">
                    <option value="TRY" selected="">₺ - Türk Lirası (TRY)</option>
                    <option value="USD">\$ - Amerikan Doları (USD)</option>
                    <option value="EUR">€ - Euro (EUR)</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label">Oturum Zaman Aşımı</label>
                  <select id="setting-session-timeout" class="ayarlar-form-select">
                    <option value="15">15 dakika</option>
                    <option value="30" selected="">30 dakika</option>
                    <option value="60">60 dakika</option>
                    <option value="120">120 dakika</option>
                  </select>
                </div>
                <div class="ayarlar-form-group">
                  <label class="ayarlar-form-label">Sayfa Başına Kayıt</label>
                  <select id="setting-page-limit" class="ayarlar-form-select">
                    <option value="10" selected="">10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                  </select>
                </div>
              </div>
              <div class="ayarlar-form-footer">
                <button class="btn btn-primary is-background-color-primary-paddi-cf5bea" id="btn-save-general-settings">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="save" aria-hidden="true" class="lucide lucide-save is-width-14px-height-14px-dea3b8"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path><path d="M7 3v4a1 1 0 0 0 1 1h7"></path></svg>
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </div>

            <!-- Bildirim Tercihleri Column -->
            <div class="ayarlar-form-card">
              <div class="ayarlar-form-header">
                <h3 class="ayarlar-form-title" data-i18n="settings_notify_title">Bildirim Tercihleri</h3>
              </div>
              <div class="ayarlar-form-body">
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">E-posta Bildirimleri</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-email" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Sistem İçi Bildirimler</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-system" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Denetim Atamaları</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-audits" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Uygunsuzluk Bildirimleri</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-nonconformities" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Düzeltici Faaliyet Hatırlatmaları</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-capa" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Kritik Risk Uyarıları</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-risks" checked="">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Haftalık Özet Raporlar</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-reports">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
                <div class="ayarlar-toggle-item">
                  <div class="ayarlar-toggle-info">
                    <span class="ayarlar-toggle-label">Pazarlama ve Duyurular</span>
                  </div>
                  <label class="ayarlar-switch">
                    <input type="checkbox" id="notify-marketing">
                    <span class="ayarlar-switch-slider"></span>
                  </label>
                </div>
              </div>
              <div class="ayarlar-form-footer">
                <button class="btn btn-primary is-background-color-primary-paddi-cf5bea" id="btn-save-notification-settings">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="bell" aria-hidden="true" class="lucide lucide-bell is-width-14px-height-14px-dea3b8"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
                  <span>Tercihleri Kaydet</span>
                </button>
              </div>
            </div>

            <!-- Logo ve Kurumsal Kimlik Column -->
            <div class="ayarlar-form-card">
              <div class="ayarlar-form-header">
                <h3 class="ayarlar-form-title">Logo ve Kurumsal Kimlik</h3>
              </div>
              <div class="ayarlar-form-body">
                <span class="ayarlar-form-label">Mevcut Logo</span>
                <div class="ayarlar-logo-box">
                  <div id="ayarlar-logo-preview-wrapper" class="is-width-100-display-flex-justify-7cb126">
                    <svg class="ayarlar-logo-preview-img" viewBox="0 0 350 70" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100%" height="100%" fill="none"></rect>
                      <g transform="translate(10, 10)">
                        <path d="M25 0 L50 15 L50 45 L25 60 L0 45 L0 15 Z" fill="none" stroke="var(--primary)" stroke-width="4"></path>
                        <path d="M25 10 L40 20 L40 40 L25 50 L10 40 L10 20 Z" fill="var(--primary)"></path>
                        <text x="70" y="30" font-family="'Inter', sans-serif" font-weight="800" font-size="16" fill="#1e293b" letter-spacing="1">TEDARİKÇİ PERFORMANS</text>
                        <text x="70" y="48" font-family="'Inter', sans-serif" font-weight="600" font-size="13" fill="#64748b" letter-spacing="0.5">TAKİBİ VE DENETİM SİSTEMİ</text>
                      </g>
                    </svg>
                  </div>
                  <div class="ayarlar-logo-actions">
                    <button class="ayarlar-logo-btn change" id="btn-change-logo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="upload" aria-hidden="true" class="lucide lucide-upload is-width-12px-height-12px-559ebd"><path d="M12 3v12"></path><path d="m17 8-5-5-5 5"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path></svg>
                      <span>Logo Değiştir</span>
                    </button>
                    <button class="ayarlar-logo-btn remove" id="btn-remove-logo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2 is-width-12px-height-12px-559ebd"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      <span>Kaldır</span>
                    </button>
                  </div>
                </div>

                <div class="ayarlar-form-group is-margin-top-10px-8ced3a">
                  <label class="ayarlar-form-label">Tema Rengi</label>
                  <div class="ayarlar-color-palette" id="ayarlar-theme-palette">
                    <div class="ayarlar-color-circle active is-background-color-1e6ffd-2a5362" data-color="blue" title="Mavi (Varsayılan)">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-10b981-25a13a" data-color="green" title="Yeşil">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-8b5cf6-61e2bb" data-color="purple" title="Mor">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-f59e0b-7a15ad" data-color="orange" title="Turuncu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-ef4444-a285ef" data-color="red" title="Kırmızı">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-06b6d4-4c4aa0" data-color="cyan" title="Turkuaz">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                    <div class="ayarlar-color-circle is-background-color-6b7280-ce9013" data-color="grey" title="Kurşuni">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check is-width-14px-height-14px-dea3b8"><path d="M20 6 9 17l-5-5"></path></svg>
                    </div>
                  </div>
                </div>
              </div>
              <div class="ayarlar-form-footer">
                <button class="btn btn-primary is-background-color-primary-paddi-cf5bea" id="btn-save-branding">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="palette" aria-hidden="true" class="lucide lucide-palette is-width-14px-height-14px-dea3b8"><path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"></path><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>
                  <span>Değişiklikleri Kaydet</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Son Ayar Değişiklikleri Table -->
          <div class="ayarlar-logs-card">
            <div class="ayarlar-logs-header">
              <h3 class="ayarlar-logs-title">Son Ayar Değişiklikleri</h3>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="history" aria-hidden="true" class="lucide lucide-history is-width-16px-height-16px-color-86c933"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>
            </div>
            <div class="table-responsive is-margin-top-10px-border-1px-e8d0ba">
              <table class="table is-width-100-border-collapse-coll-2d9a95">
                <thead>
                  <tr class="is-background-color-fafbfc-border-01fcaa">
                    <th class="is-padding-10px-14px-font-size-95fe3f">Tarih</th>
                    <th class="is-padding-10px-14px-font-size-52f76c">Kullanıcı</th>
                    <th class="is-padding-10px-14px-font-size-95fe3f">Modül</th>
                    <th class="is-padding-10px-14px-font-size-381268">İşlem</th>
                    <th class="is-padding-10px-14px-font-size-086205">Açıklama</th>
                    <th class="is-padding-10px-14px-font-size-166894">Eylem</th>
                  </tr>
                </thead>
                <tbody id="ayarlar-logs-table-body">
                  <!-- Rendered Dynamically via JS -->
                </tbody>
              </table>
            </div>
            <div class="ayarlar-logs-footer">
              <a href="#" class="ayarlar-logs-link" id="link-view-all-activity">
                <span>Tüm Aktivite Geçmişini Görüntüle</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
`;
