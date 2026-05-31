// ==========================================
// VIEW MODULE: view-denetim-turleri
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-turleri'] = `\
<div class="view-container" id="view-denetim-turleri">

        <div class="audit-types-layout">
          <!-- Left Main Card: Audit Types Table -->
          <div class="card audit-types-table-card">
            <!-- Search & Actions -->
            <div class="audit-types-actions-row">
              <div class="audit-types-search-group">
                <div class="audit-types-search-wrapper">
                  <input type="text" id="search-audit-type-input" placeholder="Denetim türü veya kod ile ara..." class="audit-types-search-input">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                </div>
                <div class="audit-types-select-wrapper">
                  <select id="filter-audit-type-status" class="audit-types-status-select">
                    <option value="Tümü">Durum: Tümü</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Pasif">Pasif</option>
                  </select>
                </div>
              </div>
              <button class="btn btn-primary btn-sm" id="btn-add-audit-type">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                <span>Yeni Denetim Türü</span>
              </button>
            </div>

            <!-- Table -->
            <div class="premium-grid-container premium-grid-container--denetim-turleri" style="border: 1px solid var(--border-color, #e2e8f0); border-radius: 8px; overflow: hidden; background: #ffffff;">
              <div class="premium-grid-header premium-grid-header--denetim-turleri">
                <div>Denetim Türü</div>
                <div>Kod</div>
                <div>Açıklama</div>
                <div class="text-center-semibold">Varsayılan Süre</div>
                <div class="text-center-semibold">Aktif Şablon</div>
                <div>Durum</div>
                <div class="text-right">İşlemler</div>
              </div>
              <div class="premium-grid-body premium-grid-body--denetim-turleri" id="audit-types-table-body">
                <!-- Dynamic Rows -->
              </div>
            </div>

            <!-- Table Footer -->
            <div class="pagination-row-container" style="margin-top: 16px; padding: 0 4px;">
              <span class="pagination-stats" id="audit-types-pagination-stats"></span>
              <div class="pagination-container" id="audit-types-pagination"></div>
            </div>
          </div>

          <!-- Right Column: Detail Panel -->
          <div class="card audit-type-details-card" id="audit-type-details-panel">
            <!-- Selected Info Header -->
            <div class="details-panel-header">
              <div class="details-panel-title-row">
                <div class="details-type-icon-wrapper" id="details-type-icon-container">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield" aria-hidden="true" id="details-type-icon" class="lucide lucide-shield"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
                </div>
                <div class="details-type-name-group">
                  <h4 class="details-type-title" id="details-type-title">Seçili Denetim Türü</h4>
                  <div class="details-type-badges">
                    <span class="badge" id="details-type-status-badge">Aktif</span>
                    <span class="badge badge-code" id="details-type-code-badge">ICD</span>
                  </div>
                </div>
              </div>
              <div class="details-meta-info">
                <div class="details-meta-item">
                  <span class="details-meta-label">Oluşturulma:</span>
                  <span class="details-meta-value" id="details-type-created">10.01.2024 10:15</span>
                </div>
                <div class="details-meta-item">
                  <span class="details-meta-label">Güncellenme:</span>
                  <span class="details-meta-value" id="details-type-updated">25.04.2024 14:30</span>
                </div>
              </div>
            </div>

            <!-- Tabs -->
            <div class="details-tabs-container">
              <button class="details-tab-btn active" data-detail-tab="genel">Genel Bilgiler</button>
              <button class="details-tab-btn" data-detail-tab="alanlar">Alanlar</button>
              <button class="details-tab-btn" data-detail-tab="sablonlar">İlişkili Şablonlar</button>
              <button class="details-tab-btn" data-detail-tab="ayarlar">Ayarlar</button>
            </div>

            <!-- Tab Content -->
            <div class="details-content-container">
              <!-- Tab: Genel -->
              <div class="details-tab-content active" id="details-tab-content-genel">
                <div class="details-form-group">
                  <label class="details-label">Açıklama</label>
                  <textarea id="details-type-desc" class="details-textarea" readonly=""></textarea>
                </div>
                <div class="details-grid-3">
                  <div class="details-form-group">
                    <label class="details-label">Varsayılan Süre</label>
                    <div class="details-value-box" id="details-type-duration">5 Gün</div>
                  </div>
                  <div class="details-form-group">
                    <label class="details-label">Raporlama Süresi</label>
                    <div class="details-value-box" id="details-type-reporting">2 Gün</div>
                  </div>
                  <div class="details-form-group">
                    <label class="details-label">Takip Süresi</label>
                    <div class="details-value-box" id="details-type-followup">30 Gün</div>
                  </div>
                </div>
                <div class="details-grid-2">
                  <div class="details-form-group">
                    <label class="details-label">Sistem Rengi</label>
                    <div class="details-color-indicator-row">
                      <div class="details-color-preview" id="details-type-color-preview"></div>
                      <span class="details-color-code" id="details-type-color-code">#2563EB</span>
                    </div>
                  </div>
                  <div class="details-form-group">
                    <label class="details-label">Sıralama</label>
                    <div class="details-value-box" id="details-type-order">1</div>
                  </div>
                </div>
                <div class="details-form-group">
                  <label class="details-label">Kapsam</label>
                  <div class="details-checkbox-group">
                    <label class="details-checkbox-label">
                      <input type="checkbox" id="details-scope-surec" disabled="">
                      <span>Süreçler</span>
                    </label>
                    <label class="details-checkbox-label">
                      <input type="checkbox" id="details-scope-departman" disabled="">
                      <span>Departmanlar</span>
                    </label>
                    <label class="details-checkbox-label">
                      <input type="checkbox" id="details-scope-lokasyon" disabled="">
                      <span>Lokasyonlar</span>
                    </label>
                  </div>
                </div>
                <div class="details-actions">
                  <button class="btn btn-danger-outline" id="btn-toggle-audit-type-status">
                    <span id="btn-toggle-status-text">Pasif Hale Getir</span>
                  </button>
                </div>
              </div>

              <!-- Tab: Alanlar -->
              <div class="details-tab-content" id="details-tab-content-alanlar">
                <div class="details-fields-list">
                  <div class="details-field-item">
                    <div class="field-item-info">
                      <span class="field-item-name">Denetim Tarihi</span>
                      <span class="field-item-type">Tarih (Zorunlu)</span>
                    </div>
                    <span class="badge badge-system">Sistem</span>
                  </div>
                  <div class="details-field-item">
                    <div class="field-item-info">
                      <span class="field-item-name">Denetçi</span>
                      <span class="field-item-type">Kullanıcı (Zorunlu)</span>
                    </div>
                    <span class="badge badge-system">Sistem</span>
                  </div>
                  <div class="details-field-item">
                    <div class="field-item-info">
                      <span class="field-item-name">Tedarikçi</span>
                      <span class="field-item-type">Tedarikçi (Zorunlu)</span>
                    </div>
                    <span class="badge badge-system">Sistem</span>
                  </div>
                  <div class="details-field-item">
                    <div class="field-item-info">
                      <span class="field-item-name">Bulgular &amp; Uygunsuzluklar</span>
                      <span class="field-item-type">Liste (İsteğe Bağlı)</span>
                    </div>
                    <span class="badge badge-system">Sistem</span>
                  </div>
                  <div class="details-field-item">
                    <div class="field-item-info">
                      <span class="field-item-name">Denetim Kapsamı</span>
                      <span class="field-item-type">Çoklu Seçim (İsteğe Bağlı)</span>
                    </div>
                    <span class="badge badge-custom">Özel</span>
                  </div>
                </div>
              </div>

              <!-- Tab: Şablonlar -->
              <div class="details-tab-content" id="details-tab-content-sablonlar">
                <div class="details-templates-list" id="details-templates-container">
                  <!-- Populated via JS -->
                </div>
              </div>

              <!-- Tab: Ayarlar -->
              <div class="details-tab-content" id="details-tab-content-ayarlar">
                <div class="details-advanced-settings">
                  <div class="advanced-setting-item">
                    <div class="advanced-setting-info">
                      <span class="advanced-setting-title">Otomatik Uygunsuzluk Açma</span>
                      <span class="advanced-setting-desc">Kritik soru başarısız olduğunda otomatik DÖF başlatır.</span>
                    </div>
                    <label class="switch-toggle">
                      <input type="checkbox" checked="" disabled="">
                      <span class="switch-slider"></span>
                    </label>
                  </div>
                  <div class="advanced-setting-item">
                    <div class="advanced-setting-info">
                      <span class="advanced-setting-title">Çevrimdışı Mod</span>
                      <span class="advanced-setting-desc">Mobil uygulamada bu denetim türünü çevrimdışı önbelleğe
                        alır.</span>
                    </div>
                    <label class="switch-toggle">
                      <input type="checkbox" checked="" disabled="">
                      <span class="switch-slider"></span>
                    </label>
                  </div>
                  <div class="advanced-setting-item">
                    <div class="advanced-setting-info">
                      <span class="advanced-setting-title">Fotoğraf/Dosya Ekleme</span>
                      <span class="advanced-setting-desc">Her soru için fotoğraf ve ek dosya yüklemeyi zorunlu
                        kılar.</span>
                    </div>
                    <label class="switch-toggle">
                      <input type="checkbox" disabled="">
                      <span class="switch-slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
`;
