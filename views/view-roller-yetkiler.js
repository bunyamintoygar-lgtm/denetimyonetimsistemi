// ==========================================
// VIEW MODULE: view-roller-yetkiler
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-roller-yetkiler'] = `\
<div class="view-container" id="view-roller-yetkiler">


        <!-- Main Grid Layout: 2 Columns -->
        <div class="roller-view-layout">

          <!-- Left Column: Roles Panel -->
          <div class="roles-list-card">
            <div>
              <h3 class="roles-card-header-title">Roller</h3>
              <p class="roles-card-header-desc">Sistemde tanımlı rolleri görüntüleyebilir, düzenleyebilir ve yeni rol
                oluşturabilirsiniz.</p>
            </div>

            <!-- Add Role button -->
            <button class="btn btn-primary btn-add-role-custom" id="btn-add-role">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
              <span>Yeni Rol Ekle</span>
            </button>

            <!-- Search roles input -->
            <div class="search-role-wrapper">
              <input type="text" id="search-role-input" placeholder="Rol adı ile ara..." class="search-role-input-custom">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search search-role-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
            </div>

            <!-- Roles Cards List container -->
            <div id="roles-cards-container">
              <!-- Populated dynamically via JS -->
            </div>

            <!-- Roles Pagination Footer -->
            <div class="roles-pagination-container">
              <span id="roles-pagination-info">1 - 6 / 6 rol</span>
              <div class="roles-pagination-buttons">
                <button id="btn-roles-prev" class="btn-roles-page-nav"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"></path></svg></button>
                <span class="roles-page-number" id="roles-current-page-num">1</span>
                <button id="btn-roles-next" class="btn-roles-page-nav"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"></path></svg></button>
              </div>
            </div>
          </div>

          <!-- Right Column: Details & Permissions Panels -->
          <div class="role-details-container">

            <!-- Panel 1: Rol Bilgileri -->
            <div class="role-details-card">
              <div class="role-details-header">
                <h3 class="role-details-title">Rol Bilgileri</h3>
                <div class="role-details-buttons">
                  <button id="btn-edit-role-info" class="btn-role-edit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-3" aria-hidden="true" class="lucide lucide-edit-3"><path d="M13 21h8"></path><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg>
                    <span id="btn-edit-role-text">Düzenle</span>
                  </button>
                  <button id="btn-delete-role-info" class="btn-role-delete">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    <span>Rolü Sil</span>
                  </button>
                </div>
              </div>

              <div class="role-fields-grid">
                <div>
                  <label class="role-field-label">Rol Adı</label>
                  <input type="text" id="role-name-input" class="risk-input role-field-input" disabled="">
                </div>
                <div>
                  <label class="role-field-label">Rol Açıklaması</label>
                  <input type="text" id="role-desc-input" class="risk-input role-field-input" disabled="">
                </div>
              </div>

              <!-- Role Metadata Fields -->
              <div class="role-metadata-grid">
                <div>
                  <span class="role-metadata-item-label">Oluşturulma Tarihi</span>
                  <span id="role-created-date" class="role-metadata-item-val">-</span>
                </div>
                <div>
                  <span class="role-metadata-item-label">Son Güncelleme</span>
                  <span id="role-updated-date" class="role-metadata-item-val">-</span>
                </div>
                <div>
                  <span class="role-metadata-item-label">Toplam Kullanıcı</span>
                  <span id="role-total-users" class="role-metadata-item-val">0</span>
                </div>
              </div>
            </div>

            <!-- Panel 2: Yetkiler -->
            <div class="permissions-card">
              <div class="permissions-header-container">
                <div class="permissions-header-left">
                  <h3 class="permissions-header-title">Yetkiler</h3>
                  <p class="permissions-header-desc">Bu role sahip kullanıcıların erişebileceği modül ve işlemler.</p>
                </div>
                <div class="permissions-header-actions">
                  <button id="btn-toggle-all-on" class="btn-permission-action">Tümünü Aç</button>
                  <button id="btn-toggle-all-off" class="btn-permission-action">Tümünü Kapat</button>
                </div>
              </div>

              <!-- Permissions Table container -->
              <div class="permissions-table-wrapper">
                <table class="permissions-table">
                  <thead>
                    <tr>
                      <th>Modül / Özellik</th>
                      <th class="align-center">Görüntüle</th>
                      <th class="align-center">Ekle</th>
                      <th class="align-center">Düzenle</th>
                      <th class="align-center">Sil</th>
                      <th class="align-center">Dışa Aktar</th>
                    </tr>
                  </thead>
                  <tbody id="permissions-table-body">
                    <!-- Rendered Dynamically via JS -->
                  </tbody>
                </table>
              </div>

              <!-- Bottom Warning/Info Alert -->
              <div class="permissions-alert-banner">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info permissions-alert-icon"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                <span class="permissions-alert-text">Yetki değişiklikleri, role atanmış tüm kullanıcılar için geçerli
                  olacaktır.</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Custom Add/Edit Role Modal -->
        <div class="modal-backdrop" id="add-role-modal">
          <div class="modal-box modal-box-role-custom">
            <div class="modal-header">
              <h3 id="role-modal-title">Yeni Rol Ekle</h3>
              <button class="modal-close-btn" id="close-add-role-modal-btn"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
            <form id="add-role-form" class="role-modal-form">
              <input type="hidden" id="edit-role-id" value="">

              <div class="role-modal-form-group">
                <label class="role-modal-form-label">Rol Adı <span class="required">*</span></label>
                <input type="text" id="modal-role-name" class="risk-input role-modal-input-width-full" placeholder="Örn: Bölüm Denetçisi" required="">
              </div>

              <div class="role-modal-form-group">
                <label class="role-modal-form-label">Açıklama <span class="required">*</span></label>
                <input type="text" id="modal-role-desc" class="risk-input role-modal-input-width-full" placeholder="Rolün görev ve yetki sınırlarını giriniz..." required="">
              </div>

              <div class="role-modal-form-group">
                <label class="role-modal-form-label">Simge Sınıfı (Lucide)</label>
                <select id="modal-role-icon" class="risk-select role-modal-select-custom">
                  <option value="shield">Kalkan (Shield)</option>
                  <option value="users">Grup (Users)</option>
                  <option value="calendar">Takvim (Calendar)</option>
                  <option value="edit-3">Kalem (Edit)</option>
                  <option value="eye">Göz (Eye)</option>
                  <option value="user">Tekil Kullanıcı (User)</option>
                  <option value="award">Başarı/Ödül (Award)</option>
                  <option value="briefcase">Yönetici/İş Çantası (Briefcase)</option>
                  <option value="file-text">Doküman/Rapor (File Text)</option>
                  <option value="settings">Ayarlar (Settings)</option>
                  <option value="key">Anahtar/Yetki (Key)</option>
                  <option value="lock">Kilit/Güvenlik (Lock)</option>
                  <option value="activity">Performans/Aktivite (Activity)</option>
                  <option value="search">Denetçi/Arama (Search)</option>
                  <option value="check-circle">Onay/Kontrol (Check Circle)</option>
                  <option value="alert-triangle">Risk/Uyarı (Alert Triangle)</option>
                  <option value="globe">Global/Bölge (Globe)</option>
                </select>
              </div>

              <div class="role-modal-form-group">
                <label class="role-modal-form-label">Renk Teması</label>
                <select id="modal-role-color" class="risk-select role-modal-select-custom">
                  <option value="purple">Mor (Purple)</option>
                  <option value="orange">Turuncu (Orange)</option>
                  <option value="blue">Mavi (Blue)</option>
                  <option value="green">Yeşil (Green)</option>
                  <option value="slate">Gri (Slate)</option>
                  <option value="yellow">Sarı (Yellow)</option>
                  <option value="red">Kırmızı (Red)</option>
                  <option value="cyan">Turkuaz (Cyan)</option>
                </select>
              </div>

              <div class="role-modal-footer-container">
                <button type="button" class="btn btn-secondary role-modal-btn-cancel" id="cancel-add-role-modal-btn">İptal</button>
                <button type="submit" class="btn btn-primary role-modal-btn-save">Kaydet</button>
              </div>
            </form>
          </div>
        </div>

      </div>
`;
