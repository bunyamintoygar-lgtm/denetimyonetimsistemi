// ==========================================
// VIEW MODULE: view-duzeltici-faaliyetler
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-duzeltici-faaliyetler'] = `\
<div class="view-container" id="view-duzeltici-faaliyetler">
        <!-- Header Row with Breadcrumbs & Action Buttons -->
        <div class="dfa-header-row">
          <div class="dfa-breadcrumbs">
            <span class="dfa-breadcrumb-item">Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right dfa-breadcrumb-separator"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="dfa-breadcrumb-item">Denetimler</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right dfa-breadcrumb-separator"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="dfa-breadcrumb-item active">Düzeltici Faaliyetler</span>
          </div>
          <div class="dfa-actions">
            <button class="btn btn-secondary dfa-btn-download" id="dfa-export-report">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg> Raporu İndir
            </button>
            <button class="btn btn-primary dfa-btn-create" id="dfa-create-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Yeni Düzeltici Faaliyet
            </button>
          </div>
        </div>

        <!-- KPI Row (5 columns) -->
        <div class="dfa-kpi-grid">
          <div class="dfa-kpi-card is-cursor-pointer-265908" data-filter="all">
            <div class="dfa-kpi-info">
              <span class="dfa-kpi-title">Toplam Faaliyet</span>
              <span class="dfa-kpi-value" id="dfa-kpi-total">42</span>
              <span class="dfa-kpi-trend up"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> + %16,7 <span class="dfa-kpi-trend-sub">Önceki Dönem: 36</span></span>
            </div>
            <div class="dfa-kpi-icon total"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clipboard-list" aria-hidden="true" class="lucide lucide-clipboard-list"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg></div>
          </div>
          <div class="dfa-kpi-card is-cursor-pointer-265908" data-filter="Açık">
            <div class="dfa-kpi-info">
              <span class="dfa-kpi-title">Açık</span>
              <span class="dfa-kpi-value" id="dfa-kpi-open">14</span>
              <span class="dfa-kpi-trend down"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg> - %22,2 <span class="dfa-kpi-trend-sub">Önceki Dönem: 18</span></span>
            </div>
            <div class="dfa-kpi-icon open"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg></div>
          </div>
          <div class="dfa-kpi-card is-cursor-pointer-265908" data-filter="Uygulama Aşamasında">
            <div class="dfa-kpi-info">
              <span class="dfa-kpi-title">Uygulama Aşamasında</span>
              <span class="dfa-kpi-value" id="dfa-kpi-progress">10</span>
              <span class="dfa-kpi-trend up-red"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> + %25,0 <span class="dfa-kpi-trend-sub">Önceki Dönem: 8</span></span>
            </div>
            <div class="dfa-kpi-icon progress-state"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="loader" aria-hidden="true" class="lucide lucide-loader"><path d="M12 2v4"></path><path d="m16.2 7.8 2.9-2.9"></path><path d="M18 12h4"></path><path d="m16.2 16.2 2.9 2.9"></path><path d="M12 18v4"></path><path d="m4.9 19.1 2.9-2.9"></path><path d="M2 12h4"></path><path d="m4.9 4.9 2.9 2.9"></path></svg></div>
          </div>
          <div class="dfa-kpi-card is-cursor-pointer-265908" data-filter="Tamamlandı">
            <div class="dfa-kpi-info">
              <span class="dfa-kpi-title">Tamamlandı</span>
              <span class="dfa-kpi-value" id="dfa-kpi-completed">16</span>
              <span class="dfa-kpi-trend up"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> + %60,0 <span class="dfa-kpi-trend-sub">Önceki Dönem: 10</span></span>
            </div>
            <div class="dfa-kpi-icon completed"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg></div>
          </div>
          <div class="dfa-kpi-card is-cursor-pointer-265908" data-filter="Etkinlik Doğrulandı">
            <div class="dfa-kpi-info">
              <span class="dfa-kpi-title">Etkinlik Doğrulandı</span>
              <span class="dfa-kpi-value" id="dfa-kpi-verified">6</span>
              <span class="dfa-kpi-trend up"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> + %20,0 <span class="dfa-kpi-trend-sub">Önceki Dönem: 5</span></span>
            </div>
            <div class="dfa-kpi-icon verified"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-check" aria-hidden="true" class="lucide lucide-shield-check"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg></div>
          </div>
        </div>

        <!-- Filter Row (Search + 5 Dropdowns + Temizle) -->
        <div class="dfa-filter-row">
          <div class="dfa-search-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search dfa-search-icon"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
            <input type="text" id="dfa-search-input" placeholder="Faaliyet no, başlık, tedarikçi ara...">
          </div>
          <div class="dfa-select-wrapper">
            <select id="dfa-filter-status" class="dfa-select-filter"><option value="">Durum Seçin</option><option value="Açık">Açık</option><option value="Düzeltici Faaliyette">Düzeltici Faaliyette</option><option value="Kapatıldı">Kapatıldı</option><option value="Uygulama Aşamasında">Uygulama Aşamasında</option></select>
          </div>
          <div class="dfa-select-wrapper">
            <select id="dfa-filter-priority" class="dfa-select-filter"><option value="">Öncelik Seçin</option><option value="Yüksek">Yüksek</option><option value="Orta">Orta</option><option value="Düşük">Düşük</option></select>
          </div>
          <div class="dfa-select-wrapper">
            <select id="dfa-filter-supplier" class="dfa-select-filter">
              <option value="">Tedarikçi Seçin</option>
            </select>
          </div>
          <div class="dfa-select-wrapper">
            <select id="dfa-filter-source" class="dfa-select-filter">
              <option value="">Kaynak Seçin</option>
              <option value="Süreç Denetimi">Süreç Denetimi</option>
              <option value="Ürün Denetimi">Ürün Denetimi</option>
              <option value="Sistem Denetimi">Sistem Denetimi</option>
            </select>
          </div>
          <div class="dfa-select-wrapper">
            <select id="dfa-filter-date" class="dfa-select-filter">
              <option value="">Hedef Tarih</option>
              <option value="expired">Gecikmiş</option>
              <option value="this-month">Bu Ay</option>
              <option value="next-month">Gelecek Ay</option>
            </select>
          </div>
          <button class="btn btn-secondary dfa-btn-reset" id="dfa-clear-filters">
            Temizle
          </button>
        </div>

        <!-- Premium Card for Table & Pagination -->
        <div class="card u-8f14f1d7 is-margin-bottom-24px-0d4573">
          <div class="u-a1b8fa6c is-display-flex-justify-content-s-86c8e5">
            <h3 class="u-9e0a786f is-display-flex-align-items-cente-b6beee">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="list" aria-hidden="true" class="lucide lucide-list u-4a00688f is-width-18px-height-18px-color-4a0068"><path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path></svg>
              Düzeltici Faaliyet Takip Listesi
            </h3>
          </div>

          <!-- Data Table Container -->
          <div class="table-container u-f5f7ffd0">
            <table class="dfa-table">
              <thead>
                <tr>
                  <th>Faaliyet No</th>
                  <th>Uygunsuzluk No</th>
                  <th>Faaliyet Başlığı</th>
                  <th>Tedarikçi</th>
                  <th>Kaynak</th>
                  <th>Öncelik</th>
                  <th>Sorumlu</th>
                  <th>Hedef Tarih</th>
                  <th>Gerçekleşme</th>
                  <th>Durum</th>
                  <th>Etkinlik</th>
                  <th>İşlemler</th>
                </tr>
              </thead>
              <tbody id="dfa-tbody">
              </tbody>
            </table>
          </div>

          <!-- Table Pagination Footer inside Card -->
          <div class="u-6c150893">
            <span class="dfa-pagination-info" id="dfa-pagination-info-text">
              1-8 / 42 faaliyet gösteriliyor
            </span>
            <div style="display: flex; align-items: center; gap: 16px;">
              <div class="dfa-pagination-pages" id="dfa-pagination-pages-list">
                <!-- Renders dynamically -->
              </div>
              <div class="is-display-flex-align-items-cente-598951">
                <span class="is-font-size-13px-color-text-c3151b">Sayfa Başına:</span>
                <select id="dfa-page-limit-select" class="filter-select is-width-auto-padding-4px-8px-3c5762">
                  <option value="5">5</option>
                  <option selected="" value="8">8</option>
                  <option value="12">12</option>
                  <option value="20">20</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Analytical Row (4 Grid blocks) -->
        <div class="dfa-analytics-grid">
          <!-- Box 1: Duruma Göre Dağılım -->
          <div class="dfa-analytics-card">
            <h3 class="dfa-card-title">Duruma Göre Dağılım</h3>
            <div class="dfa-chart-wrapper-row">
              <div class="dfa-canvas-container">
                <canvas id="dfa-status-chart" width="160" height="160"></canvas>
                <div class="dfa-chart-center-label">
                  <span class="dfa-chart-center-value">42</span>
                  <span class="dfa-chart-center-text">Toplam</span>
                </div>
              </div>
              <div class="dfa-chart-legend" id="dfa-status-legend">
              </div>
            </div>
          </div>

          <!-- Box 2: Önceliğe Göre Dağılım -->
          <div class="dfa-analytics-card">
            <h3 class="dfa-card-title">Önceliğe Göre Dağılım</h3>
            <div class="dfa-chart-wrapper-row">
              <div class="dfa-canvas-container">
                <canvas id="dfa-priority-chart" width="160" height="160"></canvas>
                <div class="dfa-chart-center-label">
                  <span class="dfa-chart-center-value">42</span>
                  <span class="dfa-chart-center-text">Toplam</span>
                </div>
              </div>
              <div class="dfa-chart-legend" id="dfa-priority-legend">
              </div>
            </div>
          </div>

          <!-- Box 3: Kaynağa Göre Dağılım -->
          <div class="dfa-analytics-card">
            <h3 class="dfa-card-title">Kaynağa Göre Dağılım</h3>
            <div class="dfa-source-progress-list" id="dfa-source-progress-container">
            </div>
          </div>

          <!-- Box 4: Son Eklenen Faaliyetler -->
          <div class="dfa-analytics-card">
            <h3 class="dfa-card-title">Son Eklenen Faaliyetler</h3>
            <div class="dfa-timeline-list" id="dfa-timeline-container">
            </div>
          </div>
        </div>

        <!-- Bottom Process Flow Timeline -->
        <div class="dfa-process-flow-card">
          <h3 class="dfa-card-title text-center is-margin-bottom-24px-0d4573">Düzeltici Faaliyet Süreç Aşamaları</h3>
          <div class="dfa-flow-stepper">
            <div class="dfa-flow-step" id="dfa-step-1">
              <div class="dfa-step-circle">1</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Açık</span>
                <span class="dfa-step-count" id="dfa-flow-count-1">14 faaliyet</span>
              </div>
            </div>
            <div class="dfa-flow-line"></div>
            <div class="dfa-flow-step" id="dfa-step-2">
              <div class="dfa-step-circle">2</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Kök Neden Analizi</span>
                <span class="dfa-step-count" id="dfa-flow-count-2">12 faaliyet</span>
              </div>
            </div>
            <div class="dfa-flow-line text-dotted"></div>
            <div class="dfa-flow-step" id="dfa-step-3">
              <div class="dfa-step-circle">3</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Düzeltici Faaliyet Planı</span>
                <span class="dfa-step-count" id="dfa-flow-count-3">10 faaliyet</span>
              </div>
            </div>
            <div class="dfa-flow-line"></div>
            <div class="dfa-flow-step" id="dfa-step-4">
              <div class="dfa-step-circle">4</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Uygulama</span>
                <span class="dfa-step-count" id="dfa-flow-count-4">10 faaliyet</span>
              </div>
            </div>
            <div class="dfa-flow-line text-dotted"></div>
            <div class="dfa-flow-step" id="dfa-step-5">
              <div class="dfa-step-circle">5</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Etkinlik Doğrulama</span>
                <span class="dfa-step-count" id="dfa-flow-count-5">6 faaliyet</span>
              </div>
            </div>
            <div class="dfa-flow-line"></div>
            <div class="dfa-flow-step" id="dfa-step-6">
              <div class="dfa-step-circle">6</div>
              <div class="dfa-step-info">
                <span class="dfa-step-name">Kapatıldı</span>
                <span class="dfa-step-count" id="dfa-flow-count-6">16 faaliyet</span>
              </div>
            </div>
          </div>
        </div>
      </div>
`;
