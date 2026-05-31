// ==========================================
// VIEW MODULE: view-uygunsuzluklar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-uygunsuzluklar'] = `\
<div class="view-container u-077af8cd" id="view-uygunsuzluklar">
        <!-- Breadcrumbs & Actions -->
        <div class="page-actions-row is-display-flex-justify-content-f-9e1473">
          <button class="btn btn-secondary is-background-color-ffffff-border-7bb745" id="btn-uyg-export" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-16px-height-16px-margin-ffe50d"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
            Raporu Dışa Aktar
          </button>
          <button class="btn btn-primary is-background-color-primary-color-2a91c8" id="btn-yeni-uygunsuzluk" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus is-width-16px-height-16px-margin-ffe50d"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
            Yeni Uygunsuzluk
          </button>
        </div>
        <!-- KPI Metrics Grid (5 Columns) -->
        <div class="metrics-grid u-7104432d">
          <!-- KPI 1 -->
          <div class="metric-card u-bcd0d86e">
            <div class="metric-card-header u-ac4bac65">
              <span class="metric-title u-f12a1830">Toplam Uygunsuzluk</span>
              <div class="metric-icon u-513330a2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle u-f4a566a2"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
              </div>
            </div>
            <div class="metric-value-container u-711435e9">
              <span class="metric-value u-f355bce1" id="uyg-kpi-total">24</span>
            </div>
            <div class="u-efd13c55">Önceki Dönem: <span class="u-fed06023">28</span> <span class="trend-pill positive u-87682e4e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down u-3e02d15c"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
                %14,3</span></div>
          </div>
          <!-- KPI 2 -->
          <div class="metric-card u-bcd0d86e">
            <div class="metric-card-header u-ac4bac65">
              <span class="metric-title u-f12a1830">Açık (Yeni &amp; Takip)</span>
              <div class="metric-icon u-b8fe242d">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-alert" aria-hidden="true" class="lucide lucide-shield-alert u-f4a566a2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-711435e9">
              <span class="metric-value u-f355bce1" id="uyg-kpi-open">8</span>
            </div>
            <div class="u-efd13c55">Önceki Dönem: <span class="u-fed06023">12</span> <span class="trend-pill positive u-87682e4e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down u-3e02d15c"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
                %33,3</span></div>
          </div>
          <!-- KPI 3 -->
          <div class="metric-card u-bcd0d86e">
            <div class="metric-card-header u-ac4bac65">
              <span class="metric-title u-f12a1830">Düzeltici Faaliyette</span>
              <div class="metric-icon u-fd5cf0b2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="refresh-cw" aria-hidden="true" class="lucide lucide-refresh-cw u-f4a566a2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-711435e9">
              <span class="metric-value u-f355bce1" id="uyg-kpi-ongoing">10</span>
            </div>
            <div class="u-efd13c55">Önceki Dönem: <span class="u-fed06023">9</span> <span class="trend-pill negative u-502de236"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up u-3e02d15c"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> %11,1</span>
            </div>
          </div>
          <!-- KPI 4 -->
          <div class="metric-card u-bcd0d86e">
            <div class="metric-card-header u-ac4bac65">
              <span class="metric-title u-f12a1830">Kapatıldı</span>
              <div class="metric-icon u-7a122d42">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle u-f4a566a2"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-711435e9">
              <span class="metric-value u-f355bce1" id="uyg-kpi-closed">6</span>
            </div>
            <div class="u-efd13c55">Önceki Dönem: <span class="u-fed06023">7</span> <span class="trend-pill positive u-87682e4e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down u-3e02d15c"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
                %14,3</span></div>
          </div>
          <!-- KPI 5 -->
          <div class="metric-card u-bcd0d86e">
            <div class="metric-card-header u-ac4bac65">
              <span class="metric-title u-a1869746">Ortalama Kapanma Süresi</span>
              <div class="metric-icon u-38c43f8c">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="hourglass" aria-hidden="true" class="lucide lucide-hourglass u-f4a566a2"><path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-711435e9">
              <span class="metric-value u-f355bce1" id="uyg-kpi-avg-time">18 Gün</span>
            </div>
            <div class="u-efd13c55">Önceki Dönem: <span class="u-fed06023">22 Gün</span> <span class="trend-pill positive u-87682e4e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down u-3e02d15c"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg> 4
                Gün</span></div>
          </div>
        </div>
        <!-- Filter Box Card -->
        <div class="filter-card u-0d457351">
          <div class="filter-grid u-58d2b28c">
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-search">Arama</label>
              <div class="u-849b96e8">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search u-33cfecd3"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input class="filter-select u-fa433741" id="uyg-filter-search" placeholder="No, başlık, tedarikçi ara..." type="text">
              </div>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-status">Durum</label>
              <select class="filter-select u-51b97595" id="uyg-filter-status"><option value="Tümü">Tümü</option><option value="Açık">Açık</option><option value="Düzeltici Faaliyette">Düzeltici Faaliyette</option><option value="Kapatıldı">Kapatıldı</option><option value="Uygulama Aşamasında">Uygulama Aşamasında</option></select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-severity">Ciddiyet Seviyesi</label>
              <select class="filter-select u-51b97595" id="uyg-filter-severity"><option value="Tümü">Tümü</option><option value="Majör">Majör</option><option value="Minör">Minör</option><option value="Gözlem">Gözlem</option></select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-category">Uygunsuzluk Tipi</label>
              <select class="filter-select u-51b97595" id="uyg-filter-category"><option value="Tümü">Tümü</option><option value="kalite">Kalite Yönetimi</option><option value="isg">İş Sağlığı ve Güvenliği</option><option value="dokumantasyon">Dokümantasyon &amp; Uyum</option><option value="teslimat">Lojistik &amp; Teslimat</option></select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-supplier">Tedarikçi</label>
              <select class="filter-select u-51b97595" id="uyg-filter-supplier">
                <option value="Tümü">Tümü</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="uyg-filter-source">Kaynak</label>
              <select class="filter-select u-51b97595" id="uyg-filter-source">
                <option value="Tümü">Tümü</option>
                <option value="Proses Denetimi">Proses Denetimi</option>
                <option value="Ürün Denetimi">Ürün Denetimi</option>
                <option value="Sistem Denetimi">Sistem Denetimi</option>
                <option value="Giriş Kalite Muayene">Giriş Kalite Muayene</option>
              </select>
            </div>
            <div class="u-280ea3ca">
              <button class="btn btn-secondary u-9ced498d" id="btn-uyg-clear-filters" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="refresh-cw" aria-hidden="true" class="lucide lucide-refresh-cw u-dea3b8f5"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>
                Temizle
              </button>
            </div>
          </div>
        </div>
        <!-- Left Panel: Table Card (Full Width) -->
        <div class="card u-8f14f1d7 is-margin-bottom-24px-0d4573">
          <div class="u-a1b8fa6c">
            <h3 class="u-9e0a786f">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="list" aria-hidden="true" class="lucide lucide-list u-4a00688f"><path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path></svg>
              Uygunsuzluk Takip Listesi
            </h3>
            <div class="u-133d27bd">
              <span class="u-d51e9502">Satır Limiti:</span>
              <select class="filter-select u-7dce6a09" id="uyg-limit-select">
                <option value="8">8</option>
                <option value="12">12</option>
                <option value="24">24</option>
              </select>
            </div>
          </div>
          <!-- Table -->
          <div class="table-container u-f5f7ffd0">
            <table class="u-fdf2fb9e">
              <thead>
                <tr class="u-45c80ed6">
                  <th class="u-a71bf623">NC No</th>
                  <th class="u-29d64eee">Başlık</th>
                  <th class="u-f233c06a">Tedarikçi</th>
                  <th class="u-497840b2">NC Tipi</th>
                  <th class="u-d173f685">Ciddiyet</th>
                  <th class="u-30bc4d7c">Kaynak</th>
                  <th class="u-f0f8b3b5">Tespit Tar.</th>
                  <th class="u-f0f8b3b5">Hedef Kap.</th>
                  <th class="u-f0f8b3b5">Durum</th>
                  <th class="u-30bc4d7c">Sorumlu</th>
                  <th class="u-7cf5a1e0">İşlemler</th>
                </tr>
              </thead>
              <tbody id="uyg-tbody">
                <!-- Handled dynamically in JS -->
              </tbody>
            </table>
          </div>
          <!-- Table Pagination Footer -->
          <div class="u-6c150893">
            <span class="u-962b0649" id="uyg-pagination-info">
              0 uygunsuzluk kaydı
            </span>
            <div class="u-b29cf5e1" id="uyg-pagination-buttons">
              <!-- Buttons rendered dynamically -->
            </div>
          </div>
        </div>

        <!-- Bottom Charts & Activity Row (4 Columns Grid) -->
        <div class="is-display-grid-grid-template-col-1a003d">
          <!-- Chart Card 1: Uygunsuzluk Tipine Göre Dağılım -->
          <div class="chart-card u-c233d6f2 is-background-white-border-1px-so-a19a28">
            <div class="chart-card-header u-273e413e is-margin-bottom-15px-border-bott-150bf2">
              <span class="chart-card-title u-302de8aa is-font-size-13px-font-weight-302de8">Uygunsuzluk Tipine Göre
                Dağılım</span>
            </div>
            <div class="is-display-flex-flex-direction-co-67d904">
              <div class="is-position-relative-height-120px-918301">
                <canvas id="uyg-type-doughnut"></canvas>
                <div class="is-position-absolute-top-50-left-920430">
                  <span class="is-font-size-18px-font-weight-349b25">24</span>
                  <span class="is-font-size-9px-color-text-4aa2ba">Toplam</span>
                </div>
              </div>
              <div class="u-bc441023 is-display-flex-flex-direction-co-a90dcb" id="uyg-type-legend-container">
                <!-- Dynamically Rendered -->
              </div>
            </div>
          </div>

          <!-- Chart Card 2: Ciddiyet Seviyesine Göre Dağılım -->
          <div class="chart-card u-c233d6f2 is-background-white-border-1px-so-a19a28">
            <div class="chart-card-header u-273e413e is-margin-bottom-15px-border-bott-150bf2">
              <span class="chart-card-title u-302de8aa is-font-size-13px-font-weight-302de8">Ciddiyet Seviyesine Göre
                Dağılım</span>
            </div>
            <div class="is-display-flex-flex-direction-co-67d904">
              <div class="is-position-relative-height-120px-918301">
                <canvas id="uyg-severity-doughnut"></canvas>
                <div class="is-position-absolute-top-50-left-920430">
                  <span class="is-font-size-18px-font-weight-349b25">24</span>
                  <span class="is-font-size-9px-color-text-4aa2ba">Toplam</span>
                </div>
              </div>
              <div class="u-bc441023 is-display-flex-flex-direction-co-a90dcb" id="uyg-severity-legend-container">
                <!-- Dynamically Rendered -->
              </div>
            </div>
          </div>

          <!-- Chart Card 3: Duruma Göre Dağılım -->
          <div class="chart-card u-c233d6f2 is-background-white-border-1px-so-a19a28">
            <div class="chart-card-header u-273e413e is-margin-bottom-15px-border-bott-150bf2">
              <span class="chart-card-title u-302de8aa is-font-size-13px-font-weight-302de8">Duruma Göre Dağılım</span>
            </div>
            <div class="is-display-flex-flex-direction-co-67d904">
              <div class="is-position-relative-height-120px-918301">
                <canvas id="uyg-status-doughnut"></canvas>
                <div class="is-position-absolute-top-50-left-920430">
                  <span class="is-font-size-18px-font-weight-349b25">24</span>
                  <span class="is-font-size-9px-color-text-4aa2ba">Toplam</span>
                </div>
              </div>
              <div class="u-bc441023 is-display-flex-flex-direction-co-a90dcb" id="uyg-status-legend-container">
                <!-- Dynamically Rendered -->
              </div>
            </div>
          </div>

          <!-- Column 4: Son Eklenen Uygunsuzluklar -->
          <div class="card u-c251645a is-background-white-border-1px-so-a19a28">
            <div class="u-b9f2ae20 is-margin-bottom-15px-border-bott-62f912">
              <h3 class="u-b3794612 is-font-size-13px-font-weight-9b8c84">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="activity" aria-hidden="true" class="lucide lucide-activity is-width-16px-height-16px-color-5f2e1e"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"></path></svg>
                Son Eklenen Uygunsuzluklar
              </h3>
            </div>
            <div class="u-be90e7f9 is-display-flex-flex-direction-co-13e347" id="uyg-activity-feed">
              <!-- Rendered dynamically -->
            </div>
            <div class="is-text-align-right-margin-top-d26256">
              <a href="#" onclick="event.preventDefault(); window.scrollTo({top: 0, behavior: 'smooth'});" class="is-font-size-12px-font-weight-72f046">
                Tüm Uygunsuzluklar
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Bottom Summary Bar: Uygunsuzluk Takip Özeti -->
        <div class="card u-1a163102 is-background-ffffff-border-1px-s-1a1631">
          <div class="u-a3a6b7d1 is-border-right-1px-solid-border-e42b2c">
            <span class="u-8ffa75a5">Bu Dönem Açılan</span>
            <span class="u-9ac8865d is-color-text-main-font-size-de2452" id="summary-opened">8 NC</span>
            <span class="trend-pill positive is-font-size-9-5px-padding-56d965">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down is-width-10px-height-10px-ca2b55"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
              %33,3 Düşüş
            </span>
          </div>
          <div class="u-a3a6b7d1 is-border-right-1px-solid-border-e42b2c">
            <span class="u-8ffa75a5">Bu Dönem Kapatılan</span>
            <span class="u-9ac8865d is-color-text-main-font-size-de2452" id="summary-closed">5 NC</span>
            <span class="trend-pill positive is-font-size-9-5px-padding-56d965">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down is-width-10px-height-10px-ca2b55"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
              %44,4 Düşüş
            </span>
          </div>
          <div class="u-a3a6b7d1 is-border-right-1px-solid-border-e42b2c">
            <span class="u-8ffa75a5">Ortalama Kapanma Süresi</span>
            <span class="u-9ac8865d is-color-text-main-font-size-de2452" id="summary-avg-time">18 Gün</span>
            <span class="trend-pill positive is-font-size-9-5px-padding-56d965">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down is-width-10px-height-10px-ca2b55"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
              %18,2 İyileşme
            </span>
          </div>
          <div class="u-a3a6b7d1 is-border-right-1px-solid-border-e42b2c">
            <span class="u-8ffa75a5">Süresi Geçen (Gecikmiş)</span>
            <span class="u-40c6adda is-color-danger-font-size-20px-ef066e" id="summary-overdue">0 NC</span>
            <span class="trend-pill positive is-font-size-9-5px-padding-56d965">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle is-width-10px-height-10px-ca2b55"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
              Tamamı Süresinde
            </span>
          </div>
          <div class="u-7441cbc2">
            <span class="u-8ffa75a5">Kök Neden Analizi</span>
            <span class="u-b8059d36 is-color-success-font-size-20px-c717d5" id="summary-root-cause">%100</span>
            <span class="trend-pill positive is-font-size-9-5px-padding-00ff1d">
              Tamamlandı
            </span>
          </div>
        </div>
      </div>
`;
