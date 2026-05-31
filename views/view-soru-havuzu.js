// ==========================================
// VIEW MODULE: view-soru-havuzu
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-soru-havuzu'] = `\
<div class="view-container" id="view-soru-havuzu">




        <!-- Split Layout: Table + Detail Panel -->
        <div class="sh-split-layout" id="sh-split-layout">

          <!-- LEFT: Questions Table -->
          <div class="sh-table-panel" id="sh-table-panel">

            <!-- QUESTIONS GRID -->
            <div class="premium-grid-container premium-grid-container--soru-havuzu" style="border: 1px solid var(--border-color, #e2e8f0); border-radius: 8px; overflow: hidden; background: #ffffff;">
              <div class="premium-grid-header premium-grid-header--soru-havuzu">
                <div>Soru No</div>
                <div>Soru</div>
                <div>Kategori</div>
                <div>Tip</div>
                <div>Durum</div>
                <div class="text-right">İşlemler</div>
              </div>
              <div class="premium-grid-body premium-grid-body--soru-havuzu" id="sh-questions-tbody">
                <!-- Dynamically populated by PremiumGrid -->
              </div>
            </div>

            <!-- PAGINATION -->
            <div class="pagination-row-container" style="margin-top: 16px; padding: 0 4px;">
              <span class="pagination-stats" id="sh-result-count"></span>
              <div class="pagination-container" id="sh-pagination"></div>
            </div>
          </div>

          <!-- RIGHT: Detail Panel -->
          <div class="sh-detail-panel" id="sh-detail-panel">
            <!-- Empty state -->
            <div class="sh-detail-empty" id="sh-detail-empty">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="mouse-pointer-click" aria-hidden="true" class="lucide lucide-mouse-pointer-click sh-detail-empty-icon"><path d="M14 4.1 12 6"></path><path d="m5.1 8-2.9-.8"></path><path d="m6 12-1.9 2"></path><path d="M7.2 2.2 8 5.1"></path><path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"></path></svg>
              <p>Detayları görmek için tablodaki bir soruya tıklayın.</p>
            </div>

            <!-- Detail content (hidden until selection) -->
            <div class="sh-detail-content" id="sh-detail-content">
              <!-- Header -->
              <div class="sh-detail-header">
                <div class="sh-detail-header-info">
                  <span class="sh-detail-code" id="sh-detail-code">SRU-001</span>
                  <div class="sh-detail-badges">
                    <span class="sh-badge" id="sh-detail-category-badge">Kategori</span>
                    <span class="sh-badge sh-badge--type" id="sh-detail-type-badge">Tip</span>
                    <span class="sh-badge sh-badge--status" id="sh-detail-status-badge">Durum</span>
                  </div>
                </div>
                <div class="sh-detail-action-bar">
                  <button class="sh-detail-action-btn sh-detail-action-btn--edit" id="sh-detail-btn-edit" title="Düzenle">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg>
                  </button>
                  <button class="sh-detail-action-btn sh-detail-action-btn--delete" id="sh-detail-btn-delete" title="Sil">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  </button>
                </div>
              </div>

              <!-- Question Text -->
              <div class="sh-detail-section">
                <h3 class="sh-detail-section-title">Soru Metni</h3>
                <p class="sh-detail-question-text" id="sh-detail-question-text"></p>
              </div>

              <!-- Answer Options -->
              <div class="sh-detail-section" id="sh-detail-options-section">
                <h3 class="sh-detail-section-title">Cevap Seçenekleri</h3>
                <div class="sh-detail-options-list" id="sh-detail-options-list"></div>
              </div>

              <!-- Scoring -->
              <div class="sh-detail-section">
                <h3 class="sh-detail-section-title">Puanlama &amp; Ağırlık</h3>
                <div class="sh-detail-score-row">
                  <div class="sh-detail-score-item">
                    <span class="sh-detail-score-label">Ağırlık</span>
                    <span class="sh-detail-score-val" id="sh-detail-weight">1</span>
                  </div>
                  <div class="sh-detail-score-item">
                    <span class="sh-detail-score-label">Risk Seviyesi</span>
                    <span class="sh-detail-score-val sh-risk-badge" id="sh-detail-risk">Düşük</span>
                  </div>
                  <div class="sh-detail-score-item">
                    <span class="sh-detail-score-label">Zorunlu</span>
                    <span class="sh-detail-score-val" id="sh-detail-required">Hayır</span>
                  </div>
                </div>
              </div>

              <!-- Stats -->
              <div class="sh-detail-section">
                <h3 class="sh-detail-section-title">İstatistikler</h3>
                <div class="sh-detail-stats-grid">
                  <div class="sh-detail-stat">
                    <span class="sh-detail-stat-val" id="sh-detail-usage-count">0</span>
                    <span class="sh-detail-stat-lbl">Şablonda</span>
                  </div>
                  <div class="sh-detail-stat">
                    <span class="sh-detail-stat-val" id="sh-detail-audit-count">0</span>
                    <span class="sh-detail-stat-lbl">Denetimde</span>
                  </div>
                  <div class="sh-detail-stat">
                    <span class="sh-detail-stat-val" id="sh-detail-avg-score">-</span>
                    <span class="sh-detail-stat-lbl">Ort. Puan</span>
                  </div>
                </div>
              </div>

              <!-- Tags -->
              <div class="sh-detail-section">
                <h3 class="sh-detail-section-title">Etiketler</h3>
                <div class="sh-detail-tags" id="sh-detail-tags"></div>
              </div>

              <!-- Templates Using This Question -->
              <div class="sh-detail-section">
                <h3 class="sh-detail-section-title">Kullanıldığı Şablonlar</h3>
                <ul class="sh-detail-templates-list" id="sh-detail-templates-list"></ul>
              </div>

              <!-- Meta -->
              <div class="sh-detail-section sh-detail-meta">
                <div class="sh-detail-meta-row">
                  <span class="sh-detail-meta-label">Oluşturan</span>
                  <span class="sh-detail-meta-val" id="sh-detail-created-by">-</span>
                </div>
                <div class="sh-detail-meta-row">
                  <span class="sh-detail-meta-label">Oluşturma Tarihi</span>
                  <span class="sh-detail-meta-val" id="sh-detail-created-at">-</span>
                </div>
                <div class="sh-detail-meta-row">
                  <span class="sh-detail-meta-label">Son Güncelleme</span>
                  <span class="sh-detail-meta-val" id="sh-detail-updated-at">-</span>
                </div>
              </div>
            </div>
          </div>

          <!-- RIGHT: Inline Add/Edit Form Panel -->
          <div class="sh-inline-form-panel sh-hidden" id="sh-inline-form-panel">
            <div class="sh-inline-form-header">
              <div class="sh-inline-form-title-row">
                <span class="sh-inline-form-mode-badge" id="sh-inline-form-mode-badge">Yeni</span>
                <h3 class="sh-inline-form-title" id="sh-inline-form-title">Yeni Soru Ekle</h3>
              </div>
              <button class="sh-inline-form-close" id="sh-inline-form-close" title="Kapat">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
              </button>
            </div>
            <div class="sh-inline-form-body">
              <input type="hidden" id="sh-modal-question-id">
              <div class="sh-form-group">
                <label class="sh-form-label" for="sh-modal-text">Soru Metni <span class="sh-required">*</span></label>
                <textarea id="sh-modal-text" class="sh-form-textarea" rows="3" placeholder="Soru metnini girin..."></textarea>
              </div>
              <div class="sh-form-row">
                <div class="sh-form-group">
                  <label class="sh-form-label" for="sh-modal-category">Kategori <span class="sh-required">*</span></label>
                  <select id="sh-modal-category" class="sh-form-select">
                    <option value="">Seçin...</option>
                    <option value="is-sagligi">İş Sağlığı &amp; Güvenlik
                    </option>
                    <option value="kalite">Kalite Yönetimi</option>
                    <option value="cevre">Çevre</option>
                    <option value="yangin">Yangın Güvenliği</option>
                    <option value="elektrik">Elektrik Güvenliği</option>
                    <option value="genel">Genel</option>
                  </select>
                </div>
              <div class="sh-form-group">
                  <label class="sh-form-label" for="sh-modal-type">Soru Tipi <span class="sh-required">*</span></label>
                  <select id="sh-modal-type" class="sh-form-select">
                    <option value="evet-hayir">Evet / Hayır</option>
                    <option value="coktan-secmeli">Çoktan Seçmeli</option>
                    <option value="metin">Metin</option>
                    <option value="puan">Puan (1-5)</option>
                    <option value="dosya">Dosya Yükleme</option>
                  </select>
                </div>
              </div>
              <div class="sh-form-row">
                <div class="sh-form-group">
                  <label class="sh-form-label" for="sh-modal-weight">Ağırlık</label>
                  <input type="number" id="sh-modal-weight" class="sh-form-input" min="1" max="10" value="1">
                </div>
                <div class="sh-form-group">
                  <label class="sh-form-label" for="sh-modal-risk">Risk Seviyesi</label>
                  <select id="sh-modal-risk" class="sh-form-select">
                    <option value="dusuk">Düşük</option>
                    <option value="orta">Orta</option>
                    <option value="yuksek">Yüksek</option>
                    <option value="kritik">Kritik</option>
                  </select>
                </div>
                <div class="sh-form-group">
                  <label class="sh-form-label" for="sh-modal-status">Durum</label>
                  <select id="sh-modal-status" class="sh-form-select">
                    <option value="aktif">Aktif</option>
                    <option value="taslak">Taslak</option>
                    <option value="arsiv">Arşivlendi</option>
                  </select>
                </div>
              </div>
              <div class="sh-form-group sh-form-group--inline">
                <input type="checkbox" id="sh-modal-required" class="sh-form-checkbox">
                <label class="sh-form-label" for="sh-modal-required">Bu soru zorunlu mu?</label>
              </div>
              <div class="sh-form-group">
                <label class="sh-form-label" for="sh-modal-tags">Etiketler</label>
                <input type="text" id="sh-modal-tags" class="sh-form-input" placeholder="Virgülle ayırın: elektrik, kablo, isg">
              </div>
              <div class="sh-form-group" id="sh-modal-options-group">
                <label class="sh-form-label">Cevap Seçenekleri</label>
                <div id="sh-modal-options-list">
                  <div class="sh-option-row"><input type="text" class="sh-form-input sh-option-input" placeholder="Seçenek 1"><button class="sh-option-remove" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
                  <div class="sh-option-row"><input type="text" class="sh-form-input sh-option-input" placeholder="Seçenek 2"><button class="sh-option-remove" type="button"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button></div>
                </div>
                <button class="btn btn-secondary btn--sm sh-add-option-btn" type="button" id="sh-modal-add-option">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Seçenek Ekle
                </button>
              </div>
            </div>
            <div class="sh-inline-form-footer">
              <button class="btn btn-secondary" id="sh-modal-cancel">İptal</button>
              <button class="btn btn-primary" id="sh-modal-save">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="save" aria-hidden="true" class="lucide lucide-save"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path><path d="M7 3v4a1 1 0 0 0 1 1h7"></path></svg>
                <span>Kaydet</span>
              </button>
            </div>
          </div>

        </div>
      </div>
`;
