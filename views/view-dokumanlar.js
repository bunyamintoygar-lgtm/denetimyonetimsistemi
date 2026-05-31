// ==========================================
// VIEW MODULE: view-dokumanlar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-dokumanlar'] = `\
<div class="view-container is-padding-24px-32px-overflow-y-077af8" id="view-dokumanlar">
        <div class="dokumanlar-layout">

          <!-- Top Title and Actions -->
          <div class="is-display-flex-justify-content-s-b8cb25">
            <div>
              <div class="is-font-size-12px-color-text-6e42e3">
                <span>Ana Sayfa</span> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-12px-height-12px-78dd53"><path d="m9 18 6-6-6-6"></path></svg>
                <span class="is-color-primary-font-weight-500-a9d0da">Dokümanlar</span>
              </div>
            </div>
            <div class="is-display-flex-align-items-cente-db91d0">
              <div class="is-position-relative-019b32">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-position-absolute-left-10px-to-cb61c3"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                <select id="dokumanlar-date-range" class="is-padding-8px-12px-8px-32px-e5b485">
                  <option value="01.05.2024 - 31.05.2024">01.05.2024 - 31.05.2024</option>
                  <option value="son-30">Son 30 Gün</option>
                  <option value="son-90">Son 90 Gün</option>
                  <option value="bu-yil">Bu Yıl</option>
                </select>
              </div>
              <button class="btn btn-secondary is-padding-8px-16px-display-flex-6fd079" id="btn-dokumanlar-date-filter">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="filter" aria-hidden="true" class="lucide lucide-filter is-width-14px-height-14px-dea3b8"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path></svg>
                <span data-i18n="btn_filter">Filtrele</span>
              </button>
              <button class="btn btn-primary is-padding-8px-16px-background-co-115ad6" id="btn-dokumanlar-upload-main">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                <span>Yeni Doküman Yükle</span>
              </button>
            </div>
          </div>

          <!-- KPI Grid (6 metrics) -->
          <div class="dokumanlar-kpi-grid">
            <!-- KPI 1 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="files" aria-hidden="true" class="lucide lucide-files is-width-20px-height-20px-d0a03b"><path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8"></path><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z"></path><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1"></path></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Toplam Doküman</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-total">256</div>
                  <div class="dokumanlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up is-width-12px-height-12px-78dd53"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                    <span>%18.3</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- KPI 2 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper green">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-check" aria-hidden="true" class="lucide lucide-file-check is-width-20px-height-20px-d0a03b"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="m9 15 2 2 4-4"></path></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Yayınlanan</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-published">198</div>
                  <div class="dokumanlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up is-width-12px-height-12px-78dd53"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                    <span>%12.6</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- KPI 3 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-warning" aria-hidden="true" class="lucide lucide-file-warning is-width-20px-height-20px-d0a03b"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Taslak</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-draft">24</div>
                  <div class="dokumanlar-kpi-trend down">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-down" aria-hidden="true" class="lucide lucide-arrow-down is-width-12px-height-12px-78dd53"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg>
                    <span>%4.0</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- KPI 4 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper purple">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-20px-height-20px-d0a03b"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Gözden Geçirme Bekleyen</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-review">18</div>
                  <div class="dokumanlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up is-width-12px-height-12px-78dd53"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                    <span>%28.6</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- KPI 5 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper cyan is-background-color-rgba-239-68-f69460">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar-x" aria-hidden="true" class="lucide lucide-calendar-x is-width-20px-height-20px-d0a03b"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="m14 14-4 4"></path><path d="m10 14 4 4"></path></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Süresi Dolan</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-expired">6</div>
                  <div class="dokumanlar-kpi-trend down is-color-ef4444-c9e348">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up is-width-12px-height-12px-78dd53"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                    <span>%20.0</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- KPI 6 -->
            <div class="dokumanlar-kpi-card">
              <div class="dokumanlar-kpi-icon-wrapper pink">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="archive" aria-hidden="true" class="lucide lucide-archive is-width-20px-height-20px-d0a03b"><rect width="20" height="5" x="2" y="3" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="M10 12h4"></path></svg>
              </div>
              <div class="dokumanlar-kpi-content">
                <div class="dokumanlar-kpi-label">Arşivlenen</div>
                <div class="dokumanlar-kpi-value-row">
                  <div class="dokumanlar-kpi-value" id="kpi-dokuman-archived">10</div>
                  <div class="dokumanlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up is-width-12px-height-12px-78dd53"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                    <span>%5.3</span>
                  </div>
                </div>
                <div class="dokumanlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
          </div>

          <!-- Horizontal Advanced Filters -->
          <div class="dokumanlar-filter-bar">
            <div class="dokumanlar-filter-group search">
              <span class="dokumanlar-filter-label">Doküman Ara</span>
              <div class="dokumanlar-search-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search dokumanlar-search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input type="text" id="dokumanlar-search" class="dokumanlar-search-input" placeholder="Doküman adı, kodu veya açıklama ara...">
              </div>
            </div>
            <div class="dokumanlar-filter-group">
              <span class="dokumanlar-filter-label">Doküman Kategorisi</span>
              <select id="filter-dokuman-category" class="dokumanlar-filter-select"><option value="Tümü">Tümü</option><option value="Tedarikçi Yönetimi">Tedarikçi Yönetimi</option><option value="Denetim">Denetim</option><option value="Uygunsuzluk &amp; Düz. Faaliyet">Uygunsuzluk &amp; Düz. Faaliyet</option><option value="Risk Yönetimi">Risk Yönetimi</option><option value="İş Sağlığı ve Güvenliği">İş Sağlığı ve Güvenliği</option><option value="Çevre Yönetimi">Çevre Yönetimi</option><option value="Eğitim">Eğitim</option></select>
            </div>
            <div class="dokumanlar-filter-group">
              <span class="dokumanlar-filter-label">Doküman Tipi</span>
              <select id="filter-dokuman-type" class="dokumanlar-filter-select"><option value="Tümü">Tümü</option><option value="Prosedür">Prosedür</option><option value="Talimat">Talimat</option><option value="Form">Form</option><option value="Plan">Plan</option><option value="Politika">Politika</option><option value="Şablon">Şablon</option><option value="Kriter">Kriter</option></select>
            </div>
            <div class="dokumanlar-filter-group">
              <span class="dokumanlar-filter-label">Durum</span>
              <select id="filter-dokuman-status" class="dokumanlar-filter-select"><option value="Tümü">Tümü</option><option value="Yayınlandı">Yayınlandı</option><option value="Gözden Geçirme Bekliyor">Gözden Geçirme Bekliyor</option><option value="Taslak">Taslak</option></select>
            </div>
            <div class="dokumanlar-filter-actions">
              <button class="btn btn-secondary is-padding-10px-14px-white-space-961057" id="btn-dokumanlar-more">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="sliders-horizontal" aria-hidden="true" class="lucide lucide-sliders-horizontal is-width-14px-height-14px-742e54"><path d="M10 5H3"></path><path d="M12 19H3"></path><path d="M14 3v4"></path><path d="M16 17v4"></path><path d="M21 12h-9"></path><path d="M21 19h-5"></path><path d="M21 5h-7"></path><path d="M8 10v4"></path><path d="M8 12H3"></path></svg>
                <span>Daha fazla filtre</span>
              </button>
              <button class="btn btn-secondary is-padding-10px-14px-display-flex-5fe696" id="btn-dokumanlar-clear" title="Filtreleri Temizle">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-ccw" aria-hidden="true" class="lucide lucide-rotate-ccw is-width-14px-height-14px-742e54"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                <span>Temizle</span>
              </button>
            </div>
          </div>

          <!-- Main Layout Grid (Categories + Table) -->
          <div class="dokumanlar-main-grid">

            <!-- Left Sidebar: Categories list -->
            <div class="dokumanlar-categories-card">
              <div class="dokumanlar-categories-title">Kategoriler</div>
              <div class="dokumanlar-category-list" id="dokumanlar-categories-list">
                <!-- Populated dynamically via controller -->
              </div>
            </div>

            <!-- Right Side: Document Table Card -->
            <div class="dokumanlar-table-card">
              <div class="dokumanlar-table-header">
                <div class="dokumanlar-table-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-18px-height-18px-color-2c7172"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                  <span>Doküman Listesi</span>
                </div>
                <div class="is-display-flex-align-items-cente-2761a6">
                  <span id="dokuman-filtered-info" class="is-font-size-12px-color-text-1bfcff">Tümü gösteriliyor</span>
                </div>
              </div>

              <!-- Responsive Table Container -->
              <div class="dokumanlar-table-container">
                <table class="dokumanlar-table">
                  <thead>
                    <tr>
                      <th>Doküman Adı</th>
                      <th>Doküman Kodu</th>
                      <th>Kategori</th>
                      <th>Doküman Tipi</th>
                      <th>Versiyon</th>
                      <th>Yayın Tarihi</th>
                      <th>Son Gözden Geçirme</th>
                      <th>Son Geçerlilik</th>
                      <th>Durum</th>
                      <th class="is-width-110px-text-align-center-feb252">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody id="dokumanlar-table-body">
                    <!-- Dynamically populated rows -->
                  </tbody>
                </table>
              </div>

              <!-- Table Pagination Footer -->
              <div class="dokumanlar-pagination">
                <div class="dokumanlar-pagination-info" id="dokuman-pagination-info">
                  1 - 10 / 256 doküman
                </div>
                <div class="dokumanlar-pagination-controls">
                  <button class="dokumanlar-page-btn" id="dokuman-prev-page" disabled="">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left is-width-14px-height-14px-742e54"><path d="m15 18-6-6 6-6"></path></svg>
                  </button>
                  <div id="dokuman-page-numbers" class="is-display-flex-gap-4px-245375">
                    <!-- Populated dynamically -->
                  </div>
                  <button class="dokumanlar-page-btn" id="dokuman-next-page">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-742e54"><path d="m9 18 6-6-6-6"></path></svg>
                  </button>

                  <select id="dokuman-limit-select" class="dokumanlar-limit-select is-margin-left-8px-903040">
                    <option value="10">10 / sayfa</option>
                    <option value="20">20 / sayfa</option>
                    <option value="50">50 / sayfa</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          <!-- Bottom Dashboard Grid (3-columns) -->
          <div class="dokumanlar-bottom-grid">

            <!-- Block 1: Recently Uploaded Documents -->
            <div class="dokumanlar-bottom-card">
              <div class="dokumanlar-bottom-card-header">
                <span class="dokumanlar-bottom-card-title">Son Yüklenen Dokümanlar</span>
                <a href="#" class="dokumanlar-bottom-card-link" id="link-view-all-recent">
                  <span>Tümünü Görüntüle</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-12px-height-12px-78dd53"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
              <div class="dokumanlar-recent-list" id="dokumanlar-recent-uploaded-list">
                <!-- Dynamically populated -->
              </div>
            </div>

            <!-- Block 2: Upcoming Expiry Dates -->
            <div class="dokumanlar-bottom-card">
              <div class="dokumanlar-bottom-card-header">
                <span class="dokumanlar-bottom-card-title">Yaklaşan Son Geçerlilik Tarihleri</span>
                <a href="#" class="dokumanlar-bottom-card-link" id="link-view-all-expiry">
                  <span>Tümünü Görüntüle</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-12px-height-12px-78dd53"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
              <div class="dokumanlar-expiry-list" id="dokumanlar-expiry-alerts-list">
                <!-- Dynamically populated -->
              </div>
            </div>

            <!-- Block 3: Quick Actions Grid -->
            <div class="dokumanlar-bottom-card">
              <div class="dokumanlar-bottom-card-header is-border-bottom-1px-solid-border-970872">
                <span class="dokumanlar-bottom-card-title">Hızlı İşlemler</span>
              </div>
              <div class="dokumanlar-quick-grid">
                <div class="dokumanlar-quick-card" id="quick-upload-doc">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-up" aria-hidden="true" class="lucide lucide-file-up dokumanlar-quick-card-icon"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M12 12v6"></path><path d="m15 15-3-3-3 3"></path></svg>
                  <span class="dokumanlar-quick-card-label">Yeni Doküman Yükle</span>
                </div>
                <div class="dokumanlar-quick-card" id="quick-create-folder">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="folder-plus" aria-hidden="true" class="lucide lucide-folder-plus dokumanlar-quick-card-icon"><path d="M12 10v6"></path><path d="M9 13h6"></path><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path></svg>
                  <span class="dokumanlar-quick-card-label">Klasör Oluştur</span>
                </div>
                <div class="dokumanlar-quick-card" id="quick-bulk-download">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download-cloud" aria-hidden="true" class="lucide lucide-download-cloud dokumanlar-quick-card-icon"><path d="M12 13v8l-4-4"></path><path d="m12 21 4-4"></path><path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"></path></svg>
                  <span class="dokumanlar-quick-card-label">Toplu İndirme</span>
                </div>
                <div class="dokumanlar-quick-card" id="quick-version-history">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="history" aria-hidden="true" class="lucide lucide-history dokumanlar-quick-card-icon"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>
                  <span class="dokumanlar-quick-card-label">Versiyon Geçmişi</span>
                </div>
                <div class="dokumanlar-quick-card" id="quick-review-requests">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="message-square-code" aria-hidden="true" class="lucide lucide-message-square-code dokumanlar-quick-card-icon"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path><path d="m10 8-3 3 3 3"></path><path d="m14 14 3-3-3-3"></path></svg>
                  <span class="dokumanlar-quick-card-label">Gözden Geçirme</span>
                </div>
                <div class="dokumanlar-quick-card" id="quick-trash-bin">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2 dokumanlar-quick-card-icon"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                  <span class="dokumanlar-quick-card-label">Çöp Kutusu</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
`;
