// ==========================================
// VIEW MODULE: view-varlik-yonetimi
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-varlik-yonetimi'] = `\
<div class="view-container" id="view-varlik-yonetimi">
        <div class="varlik-view-container">
          <!-- Navigation Tabs -->
          <div class="varlik-tabs-row">
            <button class="varlik-tab active" data-varlik-tab="envanteri">Varlık Envanteri</button>
            <button class="varlik-tab" data-varlik-tab="gruplari">Varlık Grupları</button>
            <button class="varlik-tab" data-varlik-tab="kategorileri">Varlık Kategorileri</button>
            <button class="varlik-tab" data-varlik-tab="etiketleri">Sınıflandırma Etiketleri</button>
            <button class="varlik-tab" data-varlik-tab="seviyeleri">Kritiklik Seviyeleri</button>
            <button class="varlik-tab" data-varlik-tab="lokasyonlar">Lokasyonlar</button>
            <button class="varlik-tab" data-varlik-tab="sahipler">Sahipler</button>
          </div>

          <!-- SUB-VIEW: Varlık Envanteri -->
          <div class="varlik-sub-view" id="varlik-tab-content-envanteri">

            <!-- Main two-column layout: left panel (filter+table) + right detail drawer -->
            <div class="varlik-inventory-layout">

              <!-- LEFT: Filter bar + toolbar + table -->
              <div class="varlik-inventory-main">

               

                <!-- Div-based Responsive Grid -->
                <div class="varlik-filter-bar-card">
                  <div class="premium-grid-container premium-grid-container--envanter">
                    <div class="premium-grid-header premium-grid-header--envanter">
                      <div>Kod</div>
                      <div>Varlık Adı</div>
                      <div>Grup</div>
                      <div>Kategori</div>
                      <div>Sahip</div>
                      <div>Kritiklik</div>
                      <div>Lokasyon</div>
                      <div>Durum</div>
                      <div class="is-text-align-center-e7943d">İşlemler</div>
                    </div>
                    <div class="premium-grid-body premium-grid-body--envanter" id="varlik-table-tbody-envanteri"><div class="premium-grid-row premium-grid-row--envanter selected" data-id="1">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0001</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Ana Veritabanı Sunucusu</div>
                  <div class="varlik-name-desc">Müşteri veritabanı ve ERP verilerini barındıran fiziksel sunucu.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Donanım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Sunucu</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Mehmet Kaya</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--very-high">Çok Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-1" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(1)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(1)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-1" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(1)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(1)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="2">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0002</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">CRM Web Uygulaması</div>
                  <div class="varlik-name-desc">Müşteri ilişkileri yönetimi SaaS platformu.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Yazılım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Web Uygulaması</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Zeynep Arslan</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--high">Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">Bulut</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-2" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(2)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(2)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-2" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(2)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(2)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="3">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0003</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">IK Personel Portalı</div>
                  <div class="varlik-name-desc">Çalışanların izin, avans ve performans kayıtlarını yönettikleri portal.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Yazılım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Uygulama</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Ahmet Yılmaz</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--medium">Orta</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-3" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(3)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(3)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-3" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(3)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(3)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="4">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0004</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Merkez Router (Cisco)</div>
                  <div class="varlik-name-desc">Tüm ofisin dış dünya ile bağlantısını sağlayan omurga router.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Donanım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Ağ Cihazı</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Mehmet Kaya</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--very-high">Çok Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-4" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(4)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(4)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-4" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(4)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(4)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="5">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0005</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Bulut Depolama (AWS S3)</div>
                  <div class="varlik-name-desc">Tüm dijital arşiv, dökümanlar ve müşteri dosyalarının yedeklendiği bulut alanı.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Bulut Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Depolama</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Zeynep Arslan</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--high">Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">Bulut</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-5" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(5)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(5)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-5" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(5)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(5)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="6">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0006</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Muhasebe Yazılımı (Logo)</div>
                  <div class="varlik-name-desc">Mali tablolar, fatura takibi ve cari hesap yönetimi yazılımı.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Yazılım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">SaaS</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Ahmet Yılmaz</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--high">Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-6" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(6)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(6)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-6" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(6)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(6)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="7">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0007</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Saha Tabletleri (Samsung)</div>
                  <div class="varlik-name-desc">Saha denetçilerinin veri girişi yaptığı taşınabilir tabletler.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Donanım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Kişisel Veri</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Mehmet Kaya</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--low">Düşük</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--arsiv">Pasif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-7" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(7)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(7)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-7" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(7)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(7)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="8">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0008</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">İç İletişim Slack</div>
                  <div class="varlik-name-desc">Şirket içi anlık mesajlaşma ve dosya paylaşım uygulaması.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Bulut Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">SaaS</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Zeynep Arslan</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--medium">Orta</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">Bulut</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-8" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(8)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(8)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-8" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(8)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(8)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="9">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0009</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Ar-Ge Laboratuvar PC</div>
                  <div class="varlik-name-desc">Ürün tasarımları ve CAD çizimlerinin yapıldığı laboratuvar bilgisayarı.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Donanım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Sunucu</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Mehmet Kaya</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--high">Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-9" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(9)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(9)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-9" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(9)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(9)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div><div class="premium-grid-row premium-grid-row--envanter" data-id="10">
                <div class="premium-grid-cell premium-grid-cell--envanter sh-question-code" data-label="Kod">VAR-0010</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Varlık Adı">
                  <div class="varlik-name-title">Güvenlik Duvarı (Fortinet)</div>
                  <div class="varlik-name-desc">Yerel ağı siber saldırılara karşı koruyan firewall cihazı.</div>
                </div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Grup"><span class="sh-cat-badge">Donanım Varlıkları</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kategori"><span class="sh-cat-badge">Ağ Cihazı</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Sahip">Mehmet Kaya</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Kritiklik"><span class="sh-risk-badge sh-risk--very-high">Çok Yüksek</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Lokasyon">İstanbul / Merkez</div>
                <div class="premium-grid-cell premium-grid-cell--envanter" data-label="Durum"><span class="sh-status-badge sh-status--aktif">Aktif</span></div>
                <div class="premium-grid-cell premium-grid-cell--envanter actions-cell" data-label="İşlemler">
                  <div id="varlik-action-group-10" class="varlik-actions-wrap">
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.editVarlik(10)" title="Düzenle"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.confirmDeleteVarlik(10)" title="Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>
                  </div>
                  <div id="varlik-confirm-group-10" class="sh-hidden varlik-confirm-wrap">
                    <span class="varlik-confirm-text">Emin misiniz?</span>
                    <button class="sh-action-btn sh-action-btn--danger" onclick="event.stopPropagation(); window.deleteVarlik(10)" title="Evet, Sil"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check"><path d="M20 6 9 17l-5-5"></path></svg></button>
                    <button class="sh-action-btn" onclick="event.stopPropagation(); window.cancelDeleteVarlik(10)" title="Vazgeç"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
                  </div>
                </div>
              </div></div>
                  </div>
                  <div class="pagination-row-container">
                    <span class="pagination-stats" id="varlik-envanter-pagination-stats"></span>
                    <div class="pagination-container" id="varlik-pagination-envanteri"></div>
                  </div>
                </div>
              </div>

              <!-- Sliding Detail Drawer -->
              <div class="varlik-detail-drawer" id="varlik-drawer-detail">
                <div class="varlik-drawer-header">
                  <h3>Varlık Detayı</h3>
                </div>
                <!-- Hero Info Card -->
                <div class="varlik-drawer-hero-card">
                  <div class="varlik-drawer-hero-icon-box">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="laptop" aria-hidden="true" class="lucide lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"></path><path d="M20.054 15.987H3.946"></path></svg>
                  </div>
                  <div class="varlik-drawer-hero-info">
                    <div class="varlik-drawer-hero-title-row">
                      <h4 class="varlik-drawer-hero-title" id="varlik-detail-hero-title">Ana Veritabanı Sunucusu</h4>
                      <span class="varlik-badge-status active" id="varlik-detail-hero-status"><span class="varlik-badge-status-dot"></span>Aktif</span>
                    </div>
                    <span class="varlik-drawer-hero-code">Varlık Kodu: <code id="varlik-detail-hero-code">VAR-0001</code></span>
                  </div>
                </div>
                <!-- Tabs within Drawer -->
                <div class="varlik-drawer-tabs">
                  <button class="varlik-drawer-tab-btn active" data-drawer-tab="genel">Genel Bilgiler</button>
                  <button class="varlik-drawer-tab-btn" data-drawer-tab="siniflandirma">Sınıflandırma</button>
                  <button class="varlik-drawer-tab-btn" data-drawer-tab="iliskiler">İlişkiler</button>
                  <button class="varlik-drawer-tab-btn" data-drawer-tab="riskler">Riskler</button>
                  <button class="varlik-drawer-tab-btn" data-drawer-tab="gecmis">Geçmiş</button>
                </div>
                <!-- Drawer Contents -->
                <div class="varlik-drawer-body">
                  <!-- Genel Bilgiler Tab Content -->
                  <div class="varlik-drawer-tab-content" id="varlik-drawer-content-genel">
                    <div class="varlik-drawer-grid">
                      <div class="varlik-drawer-item">
                        <label>Açıklama</label>
                        <p class="desc-text" id="varlik-detail-aciklama">Müşteri veritabanı ve ERP verilerini barındıran fiziksel sunucu.</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Varlık Grubu</label>
                        <p id="varlik-detail-grubu">Donanım Varlıkları</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Varlık Kategorisi</label>
                        <p id="varlik-detail-kategorisi">Sunucu</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Sahip</label>
                        <p id="varlik-detail-sahip">Mehmet Kaya</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Sorumlu Kişi</label>
                        <p id="varlik-detail-sorumlu">Ali Demir</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Kritiklik Seviyesi</label>
                        <p id="varlik-detail-kritiklik">Çok Yüksek</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Lokasyon</label>
                        <p id="varlik-detail-lokasyon">İstanbul / Merkez</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Oluşturulma Tarihi</label>
                        <p class="date-text" id="varlik-detail-created">10.01.2024 09:15</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Son Güncelleme</label>
                        <p class="date-text" id="varlik-detail-updated">25.04.2024 14:30</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Etiketler</label>
                        <div class="varlik-drawer-pills" id="varlik-detail-etiketler"><span class="varlik-drawer-pill">Veritabanı</span><span class="varlik-drawer-pill">ERP</span><span class="varlik-drawer-pill">Kritik</span></div>
                      </div>
                    </div>
                  </div>

                  <!-- Diğer Drawer tab contents (Simulated content for premium feel) -->
                  <div class="varlik-drawer-tab-content sh-hidden" id="varlik-drawer-content-siniflandirma">
                    <div class="varlik-drawer-grid">
                      <div class="varlik-drawer-item">
                        <label>Gizlilik Sınıfı</label>
                        <p>Gizli (Sadece yetkili personel erişebilir)</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Bütünlük Gereksinimi</label>
                        <p>Yüksek (Veri değişimi sıkı takip edilmeli)</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Erişilebilirlik Gereksinimi</label>
                        <p>Çok Yüksek (7/24 çalışır durumda olmalı)</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Kişisel Veri (KVKK) Durumu</label>
                        <p>Evet (Kişisel veri barındırıyor)</p>
                      </div>
                    </div>
                  </div>

                  <div class="varlik-drawer-tab-content sh-hidden" id="varlik-drawer-content-iliskiler">
                    <div class="varlik-drawer-grid">
                      <div class="varlik-drawer-item">
                        <label>Üst İlişkili Varlık</label>
                        <p>Yok</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Bağlı Alt Varlıklar</label>
                        <p>Sanallaştırma Platformu (VAR-0042), Depolama Alanı (VAR-0012)</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>İlişkili İş Süreçleri</label>
                        <p>Müşteri İlişkileri Yönetimi, Faturalama Süreci</p>
                      </div>
                    </div>
                  </div>

                  <div class="varlik-drawer-tab-content sh-hidden" id="varlik-drawer-content-riskler">
                    <div class="varlik-drawer-grid">
                      <div class="varlik-drawer-item">
                        <label>Aktif Riskler</label>
                        <p>R-024: Yetkisiz Erişim Riski (Orta - Aksiyon Bekliyor)</p>
                        <p>R-089: Donanım Arızası Riski (Düşük - Kontrol Altında)</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>Son Risk Analizi</label>
                        <p>12.04.2024 - Risk Puanı: 12 (Orta)</p>
                      </div>
                    </div>
                  </div>

                  <div class="varlik-drawer-tab-content sh-hidden" id="varlik-drawer-content-gecmis">
                    <div class="varlik-drawer-grid">
                      <div class="varlik-drawer-item">
                        <label>25.04.2024 14:30 - Mehmet Kaya</label>
                        <p>Varlık durumu "Aktif" olarak güncellendi. Açıklama metni revize edildi.</p>
                      </div>
                      <div class="varlik-drawer-item">
                        <label>10.01.2024 09:15 - Sistem</label>
                        <p>Varlık envantere eklendi.</p>
                      </div>
                    </div>
                  </div>

                </div>
                <!-- Drawer Footer removed per request -->
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Varlık Grupları -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-gruplari">
            <!-- Premium Header Row -->
           

            <!-- KPI Summary Blocks -->
            <div class="varlik-kpi-grid-4">
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="folder" aria-hidden="true" class="lucide lucide-folder"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Grup</span>
                  <span class="kpi-val" id="varlik-grup-kpi-toplam">12</span>
                  <span class="kpi-desc">Toplam varlık grubu sayısı</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap green">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="laptop" aria-hidden="true" class="lucide lucide-laptop"><path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"></path><path d="M20.054 15.987H3.946"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Varlık</span>
                  <span class="kpi-val" id="varlik-grup-kpi-varlik">12</span>
                  <span class="kpi-desc">Bu gruplardaki toplam varlık sayısı</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Aktif Grup</span>
                  <span class="kpi-val" id="varlik-grup-kpi-aktif">12</span>
                  <span class="kpi-desc">Aktif varlık grubu sayısı</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap orange">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Pasif Grup</span>
                  <span class="kpi-val" id="varlik-grup-kpi-pasif">0</span>
                  <span class="kpi-desc">Pasif varlık grubu sayısı</span>
                </div>
              </div>
            </div>

            <!-- Responsive Grid Container -->
            <div class="card">
              <div class="premium-grid-container premium-grid-container--gruplar">
                <div class="premium-grid-header premium-grid-header--gruplar">
                  <div>Grup Kodu</div>
                  <div>Grup Adı</div>
                  <div>Açıklama</div>
                  <div>Varlık Sayısı</div>
                  <div>Sahip</div>
                  <div>Durum</div>
                  <div class="text-right">İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--gruplar" id="varlik-table-tbody-gruplari">
                  <!-- Dynamic Grid Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-grup-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-gruplari"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Varlık Kategorileri -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-kategorileri">
            <!-- Breadcrumb Row -->
            

            <!-- KPI Summary Blocks -->
            <div class="varlik-kpi-grid-4">
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="grid" aria-hidden="true" class="lucide lucide-grid"><rect width="18" height="18" x="3" y="3" rx="2"></rect><path d="M3 9h18"></path><path d="M3 15h18"></path><path d="M9 3v18"></path><path d="M15 3v18"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Kategori</span>
                  <span class="kpi-val" id="varlik-kategori-kpi-toplam">7</span>
                  <span class="kpi-desc">Sistemde tanımlı kategoriler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap green">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Aktif Kategori</span>
                  <span class="kpi-val" id="varlik-kategori-kpi-aktif">7</span>
                  <span class="kpi-desc">Kullanılabilir durumda</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap orange">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Pasif Kategori</span>
                  <span class="kpi-val" id="varlik-kategori-kpi-pasif">0</span>
                  <span class="kpi-desc">Kullanıma kapalı kategoriler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="layers" aria-hidden="true" class="lucide lucide-layers"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Varlık</span>
                  <span class="kpi-val" id="varlik-kategori-kpi-varlik">12</span>
                  <span class="kpi-desc">Kategorize edilmiş tüm varlıklar</span>
                </div>
              </div>
            </div>

            <!-- Kategoriler Grid -->
            <div class="card">
              <div class="premium-grid-container premium-grid-container--kategoriler">
                <div class="premium-grid-header premium-grid-header--kategoriler">
                  <div>Kategori Adı</div>
                  <div>Kategori Kodu</div>
                  <div>Açıklama</div>
                  <div>Varlık Sayısı</div>
                  <div>Üst Kategori</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--kategoriler" id="varlik-table-tbody-kategorileri">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-kategori-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-kategorileri"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Sınıflandırma Etiketleri -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-etiketleri">
           

            <!-- KPI Summary Blocks -->
            <div class="varlik-kpi-grid-4">
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="tag" aria-hidden="true" class="lucide lucide-tag"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Etiket</span>
                  <span class="kpi-val" id="varlik-etiket-kpi-toplam">5</span>
                  <span class="kpi-desc">Sistemde tanımlı etiketler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap green">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Aktif Etiket</span>
                  <span class="kpi-val" id="varlik-etiket-kpi-aktif">5</span>
                  <span class="kpi-desc">Kullanılabilir durumda</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap orange">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Pasif Etiket</span>
                  <span class="kpi-val" id="varlik-etiket-kpi-pasif">0</span>
                  <span class="kpi-desc">Kullanıma kapalı etiketler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="award" aria-hidden="true" class="lucide lucide-award"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Kullanımda Olan Etiket</span>
                  <span class="kpi-val" id="varlik-etiket-kpi-kullanim">13</span>
                  <span class="kpi-desc">Varlıklara atanmış etiketler</span>
                </div>
              </div>
            </div>

            <!-- Etiketler Grid -->
            <div class="card">
              <div class="premium-grid-container premium-grid-container--etiketler">
                <div class="premium-grid-header premium-grid-header--etiketler">
                  <div>Etiket Adı</div>
                  <div>Etiket Kodu</div>
                  <div>Açıklama</div>
                  <div>Renk</div>
                  <div>Durum</div>
                  <div>Kullanım</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--etiketler" id="varlik-table-tbody-etiketleri">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-etiket-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-etiketleri"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Kritiklik Seviyeleri -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-seviyeleri">
           

            <!-- KPI Summary Blocks -->
            <div class="varlik-kpi-grid-4">
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap red">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Toplam Seviye</span>
                  <span class="kpi-val" id="varlik-seviye-kpi-toplam">4</span>
                  <span class="kpi-desc">Sistemde tanımlı seviyeler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap green">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Aktif Seviye</span>
                  <span class="kpi-val" id="varlik-seviye-kpi-aktif">4</span>
                  <span class="kpi-desc">Kullanılabilir durumda</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap orange">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Pasif Seviye</span>
                  <span class="kpi-val" id="varlik-seviye-kpi-pasif">0</span>
                  <span class="kpi-desc">Kullanıma kapalı seviyeler</span>
                </div>
              </div>
              <div class="varlik-kpi-card">
                <div class="varlik-kpi-icon-wrap blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                </div>
                <div class="varlik-kpi-info">
                  <span class="kpi-label">Varsayılan Seviye</span>
                  <span class="kpi-val" id="varlik-seviye-kpi-varsayilan">1</span>
                  <span class="kpi-desc">Yeni varlıklar için varsayılan</span>
                </div>
              </div>
            </div>

            <!-- Div-based Responsive Grid -->
            <div class="card">
              <div class="premium-grid-container premium-grid-container--seviyeler">
                <div class="premium-grid-header premium-grid-header--seviyeler">
                  <div>Seviye Kodu</div>
                  <div>Seviye Adı</div>
                  <div>Açıklama</div>
                  <div>Etki</div>
                  <div>Renk</div>
                  <div>Varsayılan</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--seviyeler" id="varlik-table-tbody-seviyeleri">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-seviye-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-seviyeleri"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Lokasyonlar -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-lokasyonlar">
            
            <div class="card">
              <div class="premium-grid-container premium-grid-container--lokasyonlar">
                <div class="premium-grid-header premium-grid-header--lokasyonlar">
                  <div>Lokasyon Kodu</div>
                  <div>Lokasyon Adı</div>
                  <div>Lokasyon Türü</div>
                  <div>Üst Lokasyon</div>
                  <div>Açıklama</div>
                  <div>Varlık Sayısı</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--lokasyonlar" id="varlik-table-tbody-lokasyonlar">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-lokasyon-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-lokasyonlar"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Sahipler -->
          <div class="varlik-sub-view sh-hidden" id="varlik-tab-content-sahipler">
           
            <div class="card">
              <div class="premium-grid-container premium-grid-container--sahipler">
                <div class="premium-grid-header premium-grid-header--sahipler">
                  <div>Sahip Kodu</div>
                  <div>Sahip Adı</div>
                  <div>Türü</div>
                  <div>Departman</div>
                  <div>E-Posta</div>
                  <div>Telefon</div>
                  <div>Sahiplik Sayısı</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--sahipler" id="varlik-table-tbody-sahipler">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <!-- Pagination -->
              <div class="pagination-row-container">
                <span class="pagination-stats" id="varlik-sahip-pagination-stats"></span>
                <div class="pagination-container" id="varlik-pagination-sahipler"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
`;
