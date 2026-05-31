// ==========================================
// VIEW MODULE: view-surec-yonetimi
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-surec-yonetimi'] = `
<div class="view-container" id="view-surec-yonetimi">
        <div class="varlik-view-container">
          <!-- Navigation Tabs -->
          <div class="varlik-tabs-row">
            <button class="varlik-tab active" data-surec-tab="surecler">Süreçler</button>
            <button class="varlik-tab" data-surec-tab="kategoriler">Süreç Kategorileri</button>
            <button class="varlik-tab" data-surec-tab="sahipler">Süreç Sahipleri</button>
          </div>

          <!-- SUB-VIEW: Süreçler -->
          <div class="varlik-sub-view" id="surec-tab-content-surecler">
            <div class="varlik-inventory-layout">
              <!-- Left panel with grid -->
              <div class="varlik-inventory-main">
                <div class="varlik-filter-bar-card">
                  <div class="premium-grid-container premium-grid-container--surecler">
                    <div class="premium-grid-header premium-grid-header--surecler">
                      <div>Kod</div>
                      <div>Süreç Adı</div>
                      <div>Kategori</div>
                      <div>Süreç Sahibi</div>
                      <div class="text-right">İşlemler</div>
                    </div>
                    <div class="premium-grid-body premium-grid-body--surecler" id="surec-table-tbody-surecler">
                      <!-- Dynamic Rows -->
                    </div>
                  </div>
                  <div class="pagination-row-container">
                    <span class="pagination-stats" id="surec-pagination-stats"></span>
                    <div class="pagination-container" id="surec-pagination-surecler"></div>
                  </div>
                </div>
              </div>

              <!-- Right drawer panel: selected item details -->
              <div class="varlik-detail-drawer" id="surec-drawer-detail">
             
                <!-- Hero Info Card -->
                <div class="varlik-drawer-hero-card">
                  <div class="varlik-drawer-hero-info">
                    <div class="varlik-drawer-hero-title-row">
                      <h4 class="varlik-drawer-hero-title" id="surec-detail-hero-title">Süreç Seçiniz</h4>
                    </div>
                    <span class="varlik-drawer-hero-code"><code id="surec-detail-hero-code">-</code></span>
                  </div>
                </div>
                 <!-- Tabs within Drawer -->
                 <div class="varlik-drawer-tabs">
                   <button class="varlik-drawer-tab-btn active" data-drawer-tab="genel">Genel Bilgiler</button>
                   <button class="varlik-drawer-tab-btn" data-drawer-tab="is-akislar">İş Akışları</button>
                   <button class="varlik-drawer-tab-btn" data-drawer-tab="dokumanlar">Dokümanlar</button>
                 </div>
                 <!-- Drawer Contents -->
                 <div class="varlik-drawer-body">
                   <!-- Genel Bilgiler Tab Content -->
                   <div class="varlik-drawer-tab-content" id="surec-drawer-content-genel" style="position: relative;">
                     <!-- VIEW MODE CONTAINER -->
                     <div class="varlik-drawer-grid" id="surec-drawer-view-container" style="position: relative;">
                       <button class="sh-action-btn edit" id="surec-drawer-edit-btn" style="position: absolute; right: 0; top: 0; width: 28px; height: 28px; border-radius: 6px; background: #ffffff; border: 1px solid #cbd5e1; display: flex; align-items: center; justify-content: center; color: var(--primary); cursor: pointer; transition: all 0.2s;" title="Düzenle">
                         <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit-3"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>
                       </button>
                       <div class="varlik-drawer-item" style="padding-right: 36px;">
                         <label>Açıklama</label>
                         <p class="desc-text" id="surec-detail-aciklama">-</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Kategorisi</label>
                         <p id="surec-detail-kategorisi">-</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Sahibi</label>
                         <p id="surec-detail-sahip">-</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Önceliği</label>
                         <p id="surec-detail-oncelik">Yüksek</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>İlişkili Varlıklar</label>
                         <p id="surec-detail-varliklar">CRM Web Uygulaması, Ana Veritabanı Sunucusu</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>İlişkili Departmanlar</label>
                         <p id="surec-detail-departmanlar">Bilgi Teknolojileri, Satış</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Son Güncelleyen</label>
                         <p id="surec-detail-guncelleyen">-</p>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Son Güncelleme</label>
                         <p class="date-text" id="surec-detail-updated">-</p>
                       </div>
                     </div>

                     <!-- EDIT MODE CONTAINER -->
                     <div class="varlik-drawer-grid sh-hidden" id="surec-drawer-edit-container" style="gap: 12px; margin-top: 8px;">
                       <div class="varlik-drawer-item">
                         <label>Süreç Adı</label>
                         <input type="text" id="surec-drawer-edit-name" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Kodu</label>
                         <input type="text" id="surec-drawer-edit-code" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;">
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Açıklama</label>
                         <textarea id="surec-drawer-edit-aciklama" style="width: 100%; height: 60px; padding: 6px 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; resize: none;"></textarea>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Kategorisi</label>
                         <select id="surec-drawer-edit-kategori" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                           <!-- Options populated dynamically from db.surecKategorileri -->
                         </select>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Süreç Sahibi</label>
                         <select id="surec-drawer-edit-sahip" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                           <!-- Options populated dynamically from db.surecSahipleri -->
                         </select>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Öncelik</label>
                         <select id="surec-drawer-edit-oncelik" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                           <option value="Düşük">Düşük</option>
                           <option value="Orta">Orta</option>
                           <option value="Yüksek">Yüksek</option>
                           <option value="Kritik">Kritik</option>
                         </select>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>Durum</label>
                         <select id="surec-drawer-edit-durum" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; background: white;">
                           <option value="Aktif">Aktif</option>
                           <option value="Pasif">Pasif</option>
                         </select>
                       </div>
                       <div class="varlik-drawer-item">
                         <label>İlişkili Varlıklar</label>
                         <input type="text" id="surec-drawer-edit-varliklar" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;" placeholder="Virgülle ayırın...">
                       </div>
                       <div class="varlik-drawer-item">
                         <label>İlişkili Departmanlar</label>
                         <input type="text" id="surec-drawer-edit-departmanlar" style="width: 100%; height: 36px; padding: 0 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px;" placeholder="Virgülle ayırın...">
                       </div>
                       <div style="display: flex; gap: 10px; margin-top: 10px;">
                         <button class="sh-btn sh-btn--outline" id="surec-drawer-btn-cancel" style="flex: 1; height: 36px; font-size: 13px; display: flex; align-items: center; justify-content: center;">İptal</button>
                         <button class="sh-btn sh-btn--primary" id="surec-drawer-btn-save" style="flex: 1; height: 36px; font-size: 13px; display: flex; align-items: center; justify-content: center;">Kaydet</button>
                       </div>
                     </div>
                   </div>

                    <!-- İş Akışları Tab Content -->
                    <div class="varlik-drawer-tab-content sh-hidden" id="surec-drawer-content-is-akislar">
                      
                      <div class="premium-grid-container premium-grid-container--is-akislar" style="border: 1px solid var(--border-color, #e2e8f0); border-radius: 8px; overflow: hidden; background: #ffffff;">
                        <div class="premium-grid-header premium-grid-header--is-akislar">
                          <div>İş Akışı Adı</div>
                          <div class="text-right">İşlemler</div>
                        </div>
                        <div class="premium-grid-body premium-grid-body--is-akislar" id="surec-table-tbody-is-akislar">
                          <!-- Dynamic Workflow Rows -->
                        </div>
                      </div>
                      <div class="pagination-row-container" style="margin-top: 12px; padding: 0 4px;">
                        <span class="pagination-stats" id="surec-is-akislar-pagination-stats"></span>
                        <div class="pagination-container" id="surec-pagination-is-akislar"></div>
                      </div>
                    </div>

                    <!-- Dokümanlar Tab Content -->
                    <div class="varlik-drawer-tab-content sh-hidden" id="surec-drawer-content-dokumanlar">
                    
                      <div class="premium-grid-container premium-grid-container--surec-dokumanlar" style="border: 1px solid var(--border-color, #e2e8f0); border-radius: 8px; overflow: hidden; background: #ffffff;">
                        <div class="premium-grid-header premium-grid-header--surec-dokumanlar">
                          <div>Doküman Adı</div>
                          <div>Doküman Tipi</div>
                          <div class="text-right">İşlemler</div>
                        </div>
                        <div class="premium-grid-body premium-grid-body--surec-dokumanlar" id="surec-table-tbody-surec-dokumanlar">
                          <!-- Dynamic Document Rows -->
                        </div>
                      </div>
                      <div class="pagination-row-container" style="margin-top: 12px; padding: 0 4px;">
                        <span class="pagination-stats" id="surec-dokumanlar-pagination-stats"></span>
                        <div class="pagination-container" id="surec-pagination-surec-dokumanlar"></div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Süreç Kategorileri -->
          <div class="varlik-sub-view sh-hidden" id="surec-tab-content-kategoriler">
            <div class="card">
              <div class="premium-grid-container premium-grid-container--surec-kategorileri">
                <div class="premium-grid-header premium-grid-header--surec-kategorileri">
                  <div>Kategori Kodu</div>
                  <div>Kategori Adı</div>
                  <div>Açıklama</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--surec-kategorileri" id="surec-table-tbody-kategoriler">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <div class="pagination-row-container">
                <span class="pagination-stats" id="surec-kategori-pagination-stats"></span>
                <div class="pagination-container" id="surec-pagination-kategoriler"></div>
              </div>
            </div>
          </div>

          <!-- SUB-VIEW: Süreç Sahipleri -->
          <div class="varlik-sub-view sh-hidden" id="surec-tab-content-sahipler">
            <div class="card">
              <div class="premium-grid-container premium-grid-container--surec-sahipleri">
                <div class="premium-grid-header premium-grid-header--surec-sahipleri">
                  <div>Sahip Adı</div>
                  <div>E-Posta</div>
                  <div>Departman</div>
                  <div>Süreç Sayısı</div>
                  <div>Durum</div>
                  <div>İşlemler</div>
                </div>
                <div class="premium-grid-body premium-grid-body--surec-sahipleri" id="surec-table-tbody-sahipler">
                  <!-- Dynamic Rows -->
                </div>
              </div>
              <div class="pagination-row-container">
                <span class="pagination-stats" id="surec-sahip-pagination-stats"></span>
                <div class="pagination-container" id="surec-pagination-sahipler"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
`;
