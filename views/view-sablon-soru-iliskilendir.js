// ==========================================
// VIEW MODULE: view-sablon-soru-iliskilendir
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-sablon-soru-iliskilendir'] = `\
<div class="view-container" id="view-sablon-soru-iliskilendir">


        <!-- Custom Header Section inside the container -->
        <div class="sh-rel-header">
          <div class="sh-rel-header-left">
            <h1 class="sh-rel-title" id="sh-rel-title-heading">ISO 27001 Bilgi Güvenliği Denetim Şablonu – Soru Ekle /
              İlişkilendir</h1>

          </div>
          <div class="sh-rel-header-right">
            <button class="btn btn-primary sh-rel-btn-save" id="sh-rel-btn-save">
              Kaydet ve Kapat
            </button>
          </div>
        </div>

        <!-- Stats Row -->
        <div class="sh-rel-stats-row">
          <div class="sh-rel-stat-card">
            <div class="sh-rel-stat-icon-wrapper blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
            </div>
            <div class="sh-rel-stat-info">
              <span class="sh-rel-stat-label">Şablon</span>
              <span class="sh-rel-stat-value text-ellipsis" id="sh-rel-stat-template-name">-</span>
            </div>
          </div>
          <div class="sh-rel-stat-card">
            <div class="sh-rel-stat-icon-wrapper blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="list-checks" aria-hidden="true" class="lucide lucide-list-checks"><path d="M13 5h8"></path><path d="M13 12h8"></path><path d="M13 19h8"></path><path d="m3 17 2 2 4-4"></path><path d="m3 7 2 2 4-4"></path></svg>
            </div>
            <div class="sh-rel-stat-info">
              <span class="sh-rel-stat-label">Toplam Soru (Şablonda)</span>
              <span class="sh-rel-stat-value" id="sh-rel-stat-total-questions">0</span>
            </div>
          </div>
          <div class="sh-rel-stat-card">
            <div class="sh-rel-stat-icon-wrapper green">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
            </div>
            <div class="sh-rel-stat-info">
              <span class="sh-rel-stat-label">İlişkilendirilen Soru</span>
              <span class="sh-rel-stat-value" id="sh-rel-stat-linked-questions">0</span>
            </div>
          </div>
          <div class="sh-rel-stat-card">
            <div class="sh-rel-stat-icon-wrapper green">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="help-circle" aria-hidden="true" class="lucide lucide-help-circle"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
            </div>
            <div class="sh-rel-stat-info">
              <span class="sh-rel-stat-label">Kalan Boş Soru Alanı</span>
              <span class="sh-rel-stat-value" id="sh-rel-stat-remaining-slots">0</span>
            </div>
          </div>
        </div>

        <!-- Split Layout -->
        <div class="sh-rel-split-layout">
          <!-- LEFT PANEL: Soru Havuzu -->
          <div class="sh-rel-panel" id="sh-rel-panel-pool">
            <div class="sh-rel-panel-header">
              <div class="sh-rel-panel-header-left">
                <h3 class="sh-rel-panel-title">Soru Havuzu</h3>
                <p class="sh-rel-panel-subtitle">Havuzdaki sorulardan seçerek şablonunuza ekleyin.</p>
              </div>
              <div class="sh-rel-panel-header-right">
                <span class="sh-rel-panel-count">Toplam <span id="sh-rel-pool-total-count">0</span> soru</span>
                <button class="sh-rel-refresh-btn" id="sh-rel-pool-refresh" title="Yenile">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-cw" aria-hidden="true" class="lucide lucide-rotate-cw"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path></svg>
                </button>
              </div>
            </div>

            <!-- Filter Row -->
            <div class="sh-rel-filter-row">
              <div class="sh-rel-search-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search sh-rel-search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input type="text" id="sh-rel-pool-search" class="sh-rel-search-input" placeholder="Soru ara...">
              </div>
              <select id="sh-rel-pool-filter-cat" class="sh-rel-select">
                <option value="">Kategori (Tümü)</option>
                <option value="is-sagligi">İş Sağlığı &amp; Güvenlik</option>
                <option value="kalite">Kalite Yönetimi</option>
                <option value="cevre">Çevre</option>
                <option value="yangin">Yangın Güvenliği</option>
                <option value="elektrik">Elektrik Güvenliği</option>
                <option value="genel">Genel</option>
              </select>
              <select id="sh-rel-pool-filter-type" class="sh-rel-select">
                <option value="">Tip (Tümü)</option>
                <option value="evet-hayir">Evet/Hayır</option>
                <option value="coktan-secmeli">Çoktan Seçmeli</option>
                <option value="metin">Metin</option>
                <option value="puan">Puan</option>
              </select>
            </div>

            <!-- Questions Table -->
            <div class="sh-rel-table-wrap">
              <table class="sh-rel-table">
                <thead>
                  <tr>
                    <th class="sh-rel-th-chk"><input type="checkbox" id="sh-rel-pool-select-all"></th>
                    <th class="sh-rel-th-code">Soru Kodu</th>
                    <th class="sh-rel-th-text">Soru Metni</th>
                    <th class="sh-rel-th-cat">Kategori</th>
                    <th class="sh-rel-th-type">Tip</th>
                  </tr>
                </thead>
                <tbody id="sh-rel-pool-tbody">
                  <!-- Dynamic render -->
                </tbody>
              </table>
            </div>

            <!-- Pagination footer -->
            <div class="sh-pagination">
              <span class="sh-table-result-count" id="sh-rel-pool-result-count">1 - 10 / 0 soru</span>
              <div class="sh-pagination-controls">
                <button class="sh-page-btn" id="sh-rel-pool-prev">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"></path></svg>
                </button>
                <span class="sh-page-info" id="sh-rel-pool-page-info">Sayfa 1 / 1</span>
                <button class="sh-page-btn" id="sh-rel-pool-next">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"></path></svg>
                </button>
                <select id="sh-rel-pool-page-size" class="sh-select sh-select--sm">
                  <option value="10" selected="">10 / sayfa</option>
                  <option value="20">20 / sayfa</option>
                  <option value="50">50 / sayfa</option>
                </select>
              </div>
            </div>
          </div>

          <!-- ACTIONS MIDDLE COLUMN -->
          <div class="sh-rel-actions-column">
            <button class="sh-rel-action-btn" id="sh-rel-btn-add-selected" title="Seçilenleri Ekle">
              <span class="sh-rel-btn-text">Seçilenleri Ekle</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"></path></svg>
            </button>
            <button class="sh-rel-action-btn" id="sh-rel-btn-remove-selected" title="Seçilenleri Çıkar">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"></path></svg>
              <span class="sh-rel-btn-text">Seçilenleri Çıkar</span>
            </button>
            <button class="sh-rel-action-btn" id="sh-rel-btn-add-all" title="Tümünü Ekle">
              <span class="sh-rel-btn-text">Tümü Ekle</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevrons-right" aria-hidden="true" class="lucide lucide-chevrons-right"><path d="m6 17 5-5-5-5"></path><path d="m13 17 5-5-5-5"></path></svg>
            </button>
            <button class="sh-rel-action-btn" id="sh-rel-btn-remove-all" title="Tümünü Çıkar">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevrons-left" aria-hidden="true" class="lucide lucide-chevrons-left"><path d="m11 17-5-5 5-5"></path><path d="m18 17-5-5 5-5"></path></svg>
              <span class="sh-rel-btn-text">Tümü Çıkar</span>
            </button>

            <div class="sh-rel-drag-drop-zone" id="sh-rel-drag-drop">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-input" aria-hidden="true" class="lucide lucide-file-input"><path d="M4 11V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M2 15h10"></path><path d="m9 18 3-3-3-3"></path></svg>
              <span class="drag-drop-text">Sürükle &amp; Bırak ile ekleyin</span>
            </div>
          </div>

          <!-- RIGHT PANEL: Şablondaki Sorular -->
          <div class="sh-rel-panel" id="sh-rel-panel-template">
            <div class="sh-rel-panel-header">
              <div class="sh-rel-panel-header-left">
                <h3 class="sh-rel-panel-title">Şablondaki Sorular</h3>
                <p class="sh-rel-panel-subtitle">Şablona dahil edilmiş güncel soru listesi.</p>
              </div>
              <div class="sh-rel-panel-header-right">
                <span class="sh-rel-panel-count">Toplam <span id="sh-rel-template-total-count">0</span> soru</span>
                <button class="sh-rel-refresh-btn" id="sh-rel-template-refresh" title="Yenile">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-cw" aria-hidden="true" class="lucide lucide-rotate-cw"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path></svg>
                </button>
              </div>
            </div>

            <!-- Table wrapper -->
            <div class="sh-rel-table-wrap">
              <table class="sh-rel-table">
                <thead>
                  <tr>
                    <th class="sh-rel-th-drag">Sıra</th>
                    <th class="sh-rel-th-code">Soru Kodu</th>
                    <th class="sh-rel-th-text">Soru Metni</th>
                    <th class="sh-rel-th-cat">Kategori</th>
                    <th class="sh-rel-th-type">Tip</th>
                    <th class="sh-rel-th-actions">İşlemler</th>
                  </tr>
                </thead>
                <tbody id="sh-rel-template-tbody">
                  <!-- Dynamic render -->
                </tbody>
              </table>
            </div>

            <!-- Pagination footer -->
            <div class="sh-pagination">
              <span class="sh-table-result-count" id="sh-rel-template-result-count">1 - 10 / 0 soru</span>
              <div class="sh-pagination-controls">
                <button class="sh-page-btn" id="sh-rel-template-prev">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left"><path d="m15 18-6-6 6-6"></path></svg>
                </button>
                <span class="sh-page-info" id="sh-rel-template-page-info">Sayfa 1 / 1</span>
                <button class="sh-page-btn" id="sh-rel-template-next">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right"><path d="m9 18 6-6-6-6"></path></svg>
                </button>
                <select id="sh-rel-template-page-size" class="sh-select sh-select--sm">
                  <option value="10" selected="">10 / sayfa</option>
                  <option value="20">20 / sayfa</option>
                  <option value="50">50 / sayfa</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </div>
`;
