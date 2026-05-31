// ==========================================
// VIEW MODULE: view-raporlar
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-raporlar'] = `\
<div class="view-container is-padding-24px-32px-overflow-y-077af8" id="view-raporlar">
        <div class="raporlar-layout">
          <!-- Top Action Bar -->
          <div class="is-display-flex-justify-content-s-7bb305">
            <div></div>
            <div class="is-display-flex-gap-12px-align-16025a">
              <div class="is-display-flex-align-items-cente-19cf7c">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-width-14px-height-14px-color-380c22"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                <span class="is-font-weight-500-color-text-5497be">01.05.2024 - 31.05.2024</span>
              </div>
              <button class="btn btn-secondary is-padding-8px-14px-font-size-a53c04" onclick="document.getElementById('raporlar-filter-panel').scrollIntoView({behavior: 'smooth'})">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="sliders-horizontal" aria-hidden="true" class="lucide lucide-sliders-horizontal is-width-14px-height-14px-dea3b8"><path d="M10 5H3"></path><path d="M12 19H3"></path><path d="M14 3v4"></path><path d="M16 17v4"></path><path d="M21 12h-9"></path><path d="M21 19h-5"></path><path d="M21 5h-7"></path><path d="M8 10v4"></path><path d="M8 12H3"></path></svg>
                <span data-i18n="btn_filter">Filtrele</span>
              </button>
            </div>
          </div>

          <!-- Create Report Action Buttons Row -->
          <div class="is-display-flex-justify-content-f-12ed38">
            <button class="btn btn-secondary is-padding-8px-14px-font-size-64e718" id="raporlar-btn-custom-create">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="wand-2" aria-hidden="true" class="lucide lucide-wand-2 is-width-14px-height-14px-dea3b8"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"></path><path d="m14 7 3 3"></path><path d="M5 6v4"></path><path d="M19 14v4"></path><path d="M10 2v2"></path><path d="M7 8H3"></path><path d="M21 16h-4"></path><path d="M11 3H9"></path></svg>
              <span>Özel Rapor Oluştur</span>
            </button>
            <button class="btn btn-primary is-padding-8px-14px-font-size-d0fbd3" id="raporlar-btn-create">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus-circle" aria-hidden="true" class="lucide lucide-plus-circle is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path><path d="M12 8v8"></path></svg>
              <span>Rapor Oluştur</span>
            </button>
          </div>

          <!-- KPI Row -->
          <div class="raporlar-kpis">
            <!-- 1. Toplam Rapor -->
            <div class="raporlar-kpi-card">
              <div class="raporlar-kpi-icon-wrapper blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-20px-height-20px-9ce255"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
              </div>
              <div class="raporlar-kpi-content">
                <div class="raporlar-kpi-label">Toplam Rapor</div>
                <div class="raporlar-kpi-value-row">
                  <span class="raporlar-kpi-value" id="raporlar-kpi-total">42</span>
                  <span class="raporlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                    <span>%16,7</span>
                  </span>
                </div>
                <div class="raporlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- 2. Otomatik Rapor -->
            <div class="raporlar-kpi-card">
              <div class="raporlar-kpi-icon-wrapper green">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="cpu" aria-hidden="true" class="lucide lucide-cpu is-width-20px-height-20px-9ce255"><path d="M12 20v2"></path><path d="M12 2v2"></path><path d="M17 20v2"></path><path d="M17 2v2"></path><path d="M2 12h2"></path><path d="M2 17h2"></path><path d="M2 7h2"></path><path d="M20 12h2"></path><path d="M20 17h2"></path><path d="M20 7h2"></path><path d="M7 20v2"></path><path d="M7 2v2"></path><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="8" y="8" width="8" height="8" rx="1"></rect></svg>
              </div>
              <div class="raporlar-kpi-content">
                <div class="raporlar-kpi-label">Otomatik Rapor</div>
                <div class="raporlar-kpi-value-row">
                  <span class="raporlar-kpi-value" id="raporlar-kpi-auto">18</span>
                  <span class="raporlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                    <span>%12,5</span>
                  </span>
                </div>
                <div class="raporlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- 3. Özel Rapor -->
            <div class="raporlar-kpi-card">
              <div class="raporlar-kpi-icon-wrapper purple">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="sparkles" aria-hidden="true" class="lucide lucide-sparkles is-width-20px-height-20px-9ce255"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>
              </div>
              <div class="raporlar-kpi-content">
                <div class="raporlar-kpi-label">Özel Rapor</div>
                <div class="raporlar-kpi-value-row">
                  <span class="raporlar-kpi-value" id="raporlar-kpi-custom">24</span>
                  <span class="raporlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                    <span>%21,1</span>
                  </span>
                </div>
                <div class="raporlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- 4. İndirilen Rapor -->
            <div class="raporlar-kpi-card">
              <div class="raporlar-kpi-icon-wrapper orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-20px-height-20px-9ce255"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              </div>
              <div class="raporlar-kpi-content">
                <div class="raporlar-kpi-label">İndirilen Rapor</div>
                <div class="raporlar-kpi-value-row">
                  <span class="raporlar-kpi-value" id="raporlar-kpi-downloads">96</span>
                  <span class="raporlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                    <span>%28,6</span>
                  </span>
                </div>
                <div class="raporlar-kpi-subtext">Bu Dönem</div>
              </div>
            </div>
            <!-- 5. Planlanan Rapor -->
            <div class="raporlar-kpi-card">
              <div class="raporlar-kpi-icon-wrapper cyan">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-width-20px-height-20px-9ce255"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
              </div>
              <div class="raporlar-kpi-content">
                <div class="raporlar-kpi-label">Planlanan Rapor</div>
                <div class="raporlar-kpi-value-row">
                  <span class="raporlar-kpi-value" id="raporlar-kpi-scheduled">12</span>
                  <span class="raporlar-kpi-trend up">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                    <span>%9,1</span>
                  </span>
                </div>
                <div class="raporlar-kpi-subtext">Aktif</div>
              </div>
            </div>
          </div>

          <!-- Two Column Layout Grid -->
          <div class="raporlar-grid">

            <!-- Left Main Panel (Tables & Charts) -->
            <div class="is-display-flex-flex-direction-co-869f8c">

              <!-- Charts row -->
              <div class="raporlar-charts-grid">
                <!-- Pie Chart: Distribution by Type -->
                <div class="raporlar-chart-card">
                  <div class="raporlar-chart-title">
                    <span>Rapor Türlerine Göre Dağılım</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="pie-chart" aria-hidden="true" class="lucide lucide-pie-chart is-width-16px-height-16px-color-86c933"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"></path><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path></svg>
                  </div>
                  <div class="raporlar-donut-wrapper">
                    <div class="raporlar-donut-chart-container">
                      <canvas id="raporlar-donut-chart-canvas"></canvas>
                      <div class="raporlar-donut-center-text">
                        <div class="raporlar-donut-center-value" id="raporlar-donut-total-count">42</div>
                        <div class="raporlar-donut-center-label">Toplam</div>
                      </div>
                    </div>
                    <div class="raporlar-donut-legend" id="raporlar-donut-legend-list">
                      <!-- Generated via JS -->
                    </div>
                  </div>
                </div>

                <!-- Line Chart: Monthly Trend -->
                <div class="raporlar-chart-card">
                  <div class="raporlar-chart-title">
                    <span>Aylara Göre Rapor Sayısı</span>
                    <span class="is-font-size-11px-font-weight-cf8236">
                      <span class="is-width-6px-height-6px-border-60b507"></span>
                      Rapor Sayısı
                    </span>
                  </div>
                  <div class="is-flex-1-position-relative-min-4cdfc1">
                    <canvas id="raporlar-line-chart-canvas"></canvas>
                  </div>
                </div>
              </div>

              <!-- Reports List Table Card -->
              <div class="raporlar-table-card">
                <div class="raporlar-table-header">
                  <div class="raporlar-table-title">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="list" aria-hidden="true" class="lucide lucide-list is-width-16px-height-16px-color-5f2e1e"><path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path></svg>
                    <span>Rapor Listesi</span>
                  </div>
                </div>
                <div class="raporlar-table-container">
                  <table class="raporlar-table">
                    <thead>
                      <tr>
                        <th>Rapor Adı</th>
                        <th>Rapor Türü</th>
                        <th>Kategori</th>
                        <th>Tedarikçi</th>
                        <th>Oluşturan</th>
                        <th>Oluşturulma Tarihi</th>
                        <th>Durum</th>
                        <th class="is-width-110px-text-align-center-feb252">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody id="raporlar-list-tbody">
                      <!-- Generated via JS -->
                    </tbody>
                  </table>
                </div>
                <!-- Table Pagination -->
                <div class="is-display-flex-justify-content-s-78a6f7">
                  <div>
                    <span id="raporlar-pagination-info">1-8 / 42 rapor</span>
                  </div>
                  <div class="is-display-flex-align-items-cente-e58941">
                    <div class="is-display-flex-align-items-cente-598951">
                      <button class="raporlar-action-btn" id="raporlar-page-prev"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left is-width-14px-height-14px-dea3b8"><path d="m15 18-6-6 6-6"></path></svg></button>
                      <div id="raporlar-page-numbers" class="is-display-flex-align-items-cente-816e5b">
                        <!-- Page buttons via JS -->
                      </div>
                      <button class="raporlar-action-btn" id="raporlar-page-next"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-dea3b8"><path d="m9 18 6-6-6-6"></path></svg></button>
                    </div>
                    <div class="is-display-flex-align-items-cente-cf8cbc">
                      <select id="raporlar-limit-select" class="raporlar-filter-select is-width-100px-padding-4px-8px-38e091">
                        <option value="5">5 / sayfa</option>
                        <option value="10" selected="">10 / sayfa</option>
                        <option value="20">20 / sayfa</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Scheduled Reports Table Card -->
              <div class="raporlar-table-card">
                <div class="raporlar-table-header">
                  <div class="raporlar-table-title">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-width-16px-height-16px-color-5f2e1e"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                    <span>Rapor Planlamaları</span>
                  </div>
                  <a href="#" id="raporlar-link-all-schedules" class="is-font-size-12-5px-color-4838c0">
                    <span>Tüm Planlamaları Görüntüle</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </a>
                </div>
                <div class="raporlar-table-container">
                  <table class="raporlar-table">
                    <thead>
                      <tr>
                        <th>Rapor Adı</th>
                        <th>Sıklık</th>
                        <th>Alıcılar</th>
                        <th>Son Çalıştırma</th>
                        <th>Sonraki Çalıştırma</th>
                        <th>Durum</th>
                        <th class="is-width-120px-text-align-center-409e9d">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody id="raporlar-schedules-tbody">
                      <!-- Generated via JS -->
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <!-- Right Sidebar Panel (Filters & Quick Templates) -->
            <div id="raporlar-filter-panel" class="is-display-flex-flex-direction-co-35800f">

              <!-- Filters Card -->
              <div class="raporlar-filter-card">
                <div class="is-display-flex-justify-content-s-b4137a">
                  <span class="is-font-size-13px-font-weight-b37946">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="filter" aria-hidden="true" class="lucide lucide-filter is-width-15px-height-15px-color-3c8a0e"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path></svg>
                    Rapor Filtreleri
                  </span>
                  <button id="raporlar-filter-clear" class="is-background-none-border-none-fo-c08b09">
                    <span>Filtreleri Temizle</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-ccw" aria-hidden="true" class="lucide lucide-rotate-ccw is-width-12px-height-12px-559ebd"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
                  </button>
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Tarih Aralığı</label>
                  <input type="text" id="raporlar-filter-date" class="raporlar-filter-input" value="01.05.2024 - 31.05.2024" placeholder="GG.AA.YYYY - GG.AA.YYYY">
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Rapor Türü</label>
                  <select id="raporlar-filter-type" class="raporlar-filter-select"><option value="tümü">Tümü</option><option value="Denetim Raporu">Denetim Raporu</option><option value="Uygunsuzluk Raporu">Uygunsuzluk Raporu</option><option value="Düzeltici Faaliyet Raporu">Düzeltici Faaliyet Raporu</option><option value="Performans Raporu">Performans Raporu</option><option value="Risk Raporu">Risk Raporu</option><option value="Diğer Rapor">Diğer Rapor</option></select>
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Rapor Kategorisi</label>
                  <select id="raporlar-filter-category" class="raporlar-filter-select">
                    <option value="tümü">Tümü</option>
                    <option value="Süreç Denetimi">Süreç Denetimi</option>
                    <option value="Analiz">Analiz</option>
                    <option value="Faaliyet Takibi">Faaliyet Takibi</option>
                    <option value="Özet">Özet</option>
                    <option value="Çeyrek">Çeyrek</option>
                    <option value="Planlama">Planlama</option>
                    <option value="Değerlendirme">Değerlendirme</option>
                    <option value="Çevresel">Çevresel</option>
                  </select>
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Tedarikçi</label>
                  <select id="raporlar-filter-supplier" class="raporlar-filter-select">
                    <!-- Will be populated dynamically based on supplier list -->
                  </select>
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Oluşturan</label>
                  <select id="raporlar-filter-creator" class="raporlar-filter-select">
                    <option value="tümü">Tümü</option>
                    <option value="Mehmet Kaya">Mehmet Kaya</option>
                    <option value="Elif Aksoy">Elif Aksoy</option>
                    <option value="Can Yılmaz">Can Yılmaz</option>
                    <option value="Fatma Şahin">Fatma Şahin</option>
                    <option value="İlker Demir">İlker Demir</option>
                    <option value="Ayşe Demir">Ayşe Demir</option>
                  </select>
                </div>

                <div class="raporlar-filter-group">
                  <label class="raporlar-filter-label">Durum</label>
                  <select id="raporlar-filter-status" class="raporlar-filter-select">
                    <option value="tümü">Tümü</option>
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Taslak">Taslak</option>
                  </select>
                </div>

                <button class="btn btn-primary is-width-100-padding-10px-backgro-66078e" id="raporlar-filter-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="filter" aria-hidden="true" class="lucide lucide-filter is-width-14px-height-14px-dea3b8"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path></svg>
                  <span data-i18n="btn_filter">Filtrele</span>
                </button>
              </div>

              <!-- Quick Reports Card -->
              <div class="raporlar-quick-card">
                <span class="is-font-size-13px-font-weight-b37946">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="zap" aria-hidden="true" class="lucide lucide-zap is-width-15px-height-15px-color-8b3680"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                  Hızlı Raporlar
                </span>
                <div class="raporlar-quick-list">
                  <a href="#" class="raporlar-quick-item" data-template="Denetim Raporu">
                    <div class="raporlar-quick-item-left">
                      <div class="raporlar-quick-item-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-16px-height-16px-bac159"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg></div>
                      <span>Denetim Raporu</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-color-380c22"><path d="m9 18 6-6-6-6"></path></svg>
                  </a>
                  <a href="#" class="raporlar-quick-item" data-template="Uygunsuzluk Raporu">
                    <div class="raporlar-quick-item-left">
                      <div class="raporlar-quick-item-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle is-width-16px-height-16px-bac159"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg></div>
                      <span>Uygunsuzluk Raporu</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-color-380c22"><path d="m9 18 6-6-6-6"></path></svg>
                  </a>
                  <a href="#" class="raporlar-quick-item" data-template="Düzeltici Faaliyet Raporu">
                    <div class="raporlar-quick-item-left">
                      <div class="raporlar-quick-item-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-square" aria-hidden="true" class="lucide lucide-check-square is-width-16px-height-16px-bac159"><path d="M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344"></path><path d="m9 11 3 3L22 4"></path></svg></div>
                      <span>Düzeltici Faaliyet Raporu</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-color-380c22"><path d="m9 18 6-6-6-6"></path></svg>
                  </a>
                  <a href="#" class="raporlar-quick-item" data-template="Performans Raporu">
                    <div class="raporlar-quick-item-left">
                      <div class="raporlar-quick-item-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-16px-height-16px-bac159"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg></div>
                      <span>Tedarikçi Performans Raporu</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-color-380c22"><path d="m9 18 6-6-6-6"></path></svg>
                  </a>
                  <a href="#" class="raporlar-quick-item" data-template="Risk Raporu">
                    <div class="raporlar-quick-item-left">
                      <div class="raporlar-quick-item-icon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield" aria-hidden="true" class="lucide lucide-shield is-width-16px-height-16px-bac159"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></div>
                      <span>Risk Değerlendirme Raporu</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-color-380c22"><path d="m9 18 6-6-6-6"></path></svg>
                  </a>
                </div>
                <a href="#" id="raporlar-link-all-templates" class="is-font-size-12-5px-color-86369f">
                  <span>Tüm Şablonları Görüntüle</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>
`;
