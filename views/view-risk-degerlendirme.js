// ==========================================
// VIEW MODULE: view-risk-degerlendirme
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-risk-degerlendirme'] = `\
<div class="view-container is-padding-24px-32px-overflow-y-077af8" id="view-risk-degerlendirme">
        <!-- Header / Breadcrumbs -->
        <div class="is-display-flex-justify-content-s-6e8b32">
          <div>
            <div class="is-display-flex-align-items-cente-a1fe38">
              <span>Tedarikçi Audit</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-12px-height-12px-559ebd"><path d="m9 18 6-6-6-6"></path></svg>
              <span>Risk Yönetimi</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-12px-height-12px-559ebd"><path d="m9 18 6-6-6-6"></path></svg>
              <span class="is-color-text-color-font-weight-efb0a2">Risk Değerlendirme</span>
            </div>
            <h1 class="is-font-size-24px-font-weight-737bd8">Risk Değerlendirme</h1>
          </div>

          <div class="is-display-flex-gap-12px-align-16025a">
            <div class="is-position-relative-019b32">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-position-absolute-left-12px-to-6be559"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
              <input type="text" class="filter-select is-padding-left-36px-width-140px-9c415d" id="risk-header-datepicker" value="Mayıs 2024">
            </div>
            <button class="btn btn-secondary is-height-38px-display-flex-align-ccf859" id="export-risk-report">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-16px-height-16px-bac159"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg> Raporu İndir
            </button>
            <button class="btn btn-primary is-height-38px-display-flex-align-ccf859" id="open-add-risk-modal-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus is-width-16px-height-16px-bac159"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg> Yeni Risk Değerlendirmesi
            </button>
          </div>
        </div>

        <!-- KPI Cards Row -->
        <div class="is-display-grid-grid-template-col-d92fe9">
          <!-- Card 1 -->
          <div class="card u-8f14f1d7 is-padding-16px-20px-display-flex-e8e16a">
            <div class="is-background-rgba-30-111-253-2a255b">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-alert" aria-hidden="true" class="lucide lucide-shield-alert is-width-24px-height-24px-7abf1d"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
            </div>
            <div>
              <div class="is-font-size-13px-color-text-c3151b">Toplam Risk</div>
              <div id="kpi-total-risks" class="is-font-size-24px-font-weight-ed7a69">38</div>
            </div>
          </div>
          <!-- Card 2 -->
          <div class="card u-8f14f1d7 is-padding-16px-20px-display-flex-e8e16a">
            <div class="is-background-rgba-239-68-68-3b75ea">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-octagon" aria-hidden="true" class="lucide lucide-alert-octagon is-width-24px-height-24px-7abf1d"><path d="M12 16h.01"></path><path d="M12 8v4"></path><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"></path></svg>
            </div>
            <div>
              <div class="is-font-size-13px-color-text-c3151b">Yüksek Seviye</div>
              <div id="kpi-high-risks" class="is-font-size-24px-font-weight-ed7a69">7</div>
            </div>
          </div>
          <!-- Card 3 -->
          <div class="card u-8f14f1d7 is-padding-16px-20px-display-flex-e8e16a">
            <div class="is-background-rgba-245-158-11-dc583f">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle is-width-24px-height-24px-7abf1d"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
            </div>
            <div>
              <div class="is-font-size-13px-color-text-c3151b">Orta Seviye</div>
              <div id="kpi-medium-risks" class="is-font-size-24px-font-weight-ed7a69">18</div>
            </div>
          </div>
          <!-- Card 4 -->
          <div class="card u-8f14f1d7 is-padding-16px-20px-display-flex-e8e16a">
            <div class="is-background-rgba-59-130-246-170ac9">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-question" aria-hidden="true" class="lucide lucide-shield-question is-width-24px-height-24px-7abf1d"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
            </div>
            <div>
              <div class="is-font-size-13px-color-text-c3151b">Düşük Seviye</div>
              <div id="kpi-low-risks" class="is-font-size-24px-font-weight-ed7a69">10</div>
            </div>
          </div>
          <!-- Card 5 -->
          <div class="card u-8f14f1d7 is-padding-16px-20px-display-flex-e8e16a">
            <div class="is-background-rgba-16-185-129-f954bc">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield-check" aria-hidden="true" class="lucide lucide-shield-check is-width-24px-height-24px-7abf1d"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
            </div>
            <div>
              <div class="is-font-size-13px-color-text-c3151b">Kabul Edilebilir</div>
              <div id="kpi-acceptable-risks" class="is-font-size-24px-font-weight-ed7a69">3</div>
            </div>
          </div>
        </div>

        <!-- Filters Panel -->
        <div class="card u-8f14f1d7 is-padding-20px-margin-bottom-24p-51d9eb">
          <div class="is-display-grid-grid-template-col-faab1c">
            <!-- Search -->
            <div class="is-position-relative-019b32">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search is-position-absolute-left-12px-to-6be559"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
              <input type="text" class="filter-select is-padding-left-36px-width-100-1b4392" id="risk-search-input" placeholder="Risk adı veya tedarikçi ara...">
            </div>
            <!-- Supplier -->
            <div>
              <select class="filter-select is-width-100-height-38px-41e561" id="risk-filter-supplier">
                <option value="">Tedarikçi (Tümü)</option>
              </select>
            </div>
            <!-- Category -->
            <div>
              <select class="filter-select is-width-100-height-38px-41e561" id="risk-filter-category">
                <option value="">Kategori (Tümü)</option>
                <option value="Tedarik Zinciri">Tedarik Zinciri</option>
                <option value="Kalite">Kalite</option>
                <option value="Finansal">Finansal</option>
                <option value="Uyum">Uyum</option>
                <option value="Bilgi Güvenliği">Bilgi Güvenliği</option>
                <option value="Operasyonel">Operasyonel</option>
                <option value="Çevresel">Çevresel</option>
                <option value="İş Sağlığı ve Güv.">İş Sağlığı ve Güv.</option>
              </select>
            </div>
            <!-- Owner -->
            <div>
              <select class="filter-select is-width-100-height-38px-41e561" id="risk-filter-owner">
                <option value="">Risk Sahibi (Tümü)</option>
                <option value="İlker Demir">İlker Demir</option>
                <option value="Elif Aksoy">Elif Aksoy</option>
                <option value="Can Yılmaz">Can Yılmaz</option>
                <option value="Fatma Şahin">Fatma Şahin</option>
                <option value="Mehmet Kaya">Mehmet Kaya</option>
                <option value="Ayşe Demir">Ayşe Demir</option>
              </select>
            </div>
            <!-- Severity -->
            <div>
              <select class="filter-select is-width-100-height-38px-41e561" id="risk-filter-severity"><option value="">Risk Seviyesi (Tümü)</option><option value="Yüksek (15-25)">Yüksek (15-25)</option><option value="Orta (8-14)">Orta (8-14)</option><option value="Düşük (3-7)">Düşük (3-7)</option><option value="Kabul Edilebilir (1-2)">Kabul Edilebilir (1-2)</option></select>
            </div>
            <!-- Date Picker -->
            <div class="is-position-relative-019b32">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar is-position-absolute-left-12px-to-7a55fb"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
              <input type="text" class="filter-select is-padding-left-32px-width-100-68e333" id="risk-filter-date" placeholder="Değerlendirme Tarihi">
            </div>
            <!-- Reset -->
            <button class="btn btn-secondary is-height-38px-display-flex-align-ccf859" id="risk-clear-filters">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-ccw" aria-hidden="true" class="lucide lucide-rotate-ccw is-width-15px-height-15px-f4a566"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg> Temizle
            </button>
          </div>
        </div>

        <!-- Middle Analytics Row: 3 columns -->
        <div class="risk-view-grid">
          <!-- Col 1: Compact 5x5 Matrix -->
          <div class="risk-matrix-card">
            <h2 class="is-font-size-14px-font-weight-adfc7a">Risk Matrisi (5x5)</h2>
            <div class="risk-matrix-layout">
              <div class="risk-matrix-vertical-label">
                <span>← OLASILIK</span>
              </div>
              <div class="risk-matrix-container">
                <!-- Y-axis labels -->
                <div class="is-display-grid-grid-template-col-5e43d1">
                  <div class="is-display-flex-flex-direction-co-5fc2df">
                    <span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
                  </div>
                  <div class="risk-matrix-grid" id="interactive-risk-matrix">
                    <div class="risk-matrix-cell cell-medium" data-likelihood="5" data-impact="1"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="5" data-impact="2"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="5" data-impact="3"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="5" data-impact="4"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="5" data-impact="5"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="4" data-impact="1"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="4" data-impact="2"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="4" data-impact="3"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="4" data-impact="4"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="4" data-impact="5"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="3" data-impact="1"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="3" data-impact="2"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="3" data-impact="3"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="3" data-impact="4"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-high" data-likelihood="3" data-impact="5"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-acceptable" data-likelihood="2" data-impact="1"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="2" data-impact="2"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="2" data-impact="3"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="2" data-impact="4"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-medium" data-likelihood="2" data-impact="5"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-acceptable" data-likelihood="1" data-impact="1"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-acceptable" data-likelihood="1" data-impact="2"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="1" data-impact="3"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="1" data-impact="4"><span class="cell-count">0</span></div>
                    <div class="risk-matrix-cell cell-low" data-likelihood="1" data-impact="5"><span class="cell-count">0</span></div>
                  </div>
                </div>
                <!-- X-axis labels -->
                <div class="is-display-grid-grid-template-col-5e43d1">
                  <div></div>
                  <div class="risk-matrix-horizontal-labels">
                    <span>Çok Düşük</span><span>Düşük</span><span>Orta</span><span>Yüksek</span><span>Çok Yüksek</span>
                  </div>
                </div>
                <div class="is-text-align-center-margin-top-2896ec">
                  <span class="is-font-size-10px-font-weight-496d3b">Etki →</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Col 2: Donut Chart + Legend -->
          <div class="card u-8f14f1d7 is-padding-20px-23a200">
            <h2 class="is-font-size-14px-font-weight-08dcd1">Risk Seviyesine Göre Dağılım</h2>
            <div class="risk-donut-wrapper is-margin-bottom-16px-efb699">
              <canvas id="risk-level-donut-chart" width="140" height="140"></canvas>
              <div class="risk-donut-center">
                <div class="donut-total" id="donut-center-total">38</div>
                <div class="donut-label">Toplam</div>
              </div>
            </div>
            <!-- Legend -->
            <div class="is-display-flex-flex-direction-co-60496a">
              <div class="is-display-flex-align-items-cente-20d708">
                <div class="is-display-flex-align-items-cente-598951">
                  <span class="is-width-10px-height-10px-border-ae47c9"></span>
                  <span class="is-font-size-12px-color-text-a95ad6">Yüksek (15-25)</span>
                </div>
                <span id="legend-high-count" class="is-font-size-12px-font-weight-c7e384">7 (%18,4)</span>
              </div>
              <div class="is-display-flex-align-items-cente-20d708">
                <div class="is-display-flex-align-items-cente-598951">
                  <span class="is-width-10px-height-10px-border-f93fbf"></span>
                  <span class="is-font-size-12px-color-text-a95ad6">Orta (8-14)</span>
                </div>
                <span id="legend-medium-count" class="is-font-size-12px-font-weight-c7e384">18 (%47,4)</span>
              </div>
              <div class="is-display-flex-align-items-cente-20d708">
                <div class="is-display-flex-align-items-cente-598951">
                  <span class="is-width-10px-height-10px-border-a4da7c"></span>
                  <span class="is-font-size-12px-color-text-a95ad6">Düşük (3-7)</span>
                </div>
                <span id="legend-low-count" class="is-font-size-12px-font-weight-c7e384">10 (%26,3)</span>
              </div>
              <div class="is-display-flex-align-items-cente-20d708">
                <div class="is-display-flex-align-items-cente-598951">
                  <span class="is-width-10px-height-10px-border-db37b9"></span>
                  <span class="is-font-size-12px-color-text-a95ad6">Kabul Edilebilir (1-2)</span>
                </div>
                <span id="legend-acceptable-count" class="is-font-size-12px-font-weight-c7e384">3 (%7,9)</span>
              </div>
            </div>
          </div>

          <!-- Col 3: Risk Summary -->
          <div class="card u-8f14f1d7 is-padding-20px-23a200">
            <h2 class="is-font-size-14px-font-weight-adfc7a">Risk Özeti</h2>
            <div class="is-display-flex-flex-direction-co-ad67f1">
              <div class="risk-summary-row">
                <span class="is-font-size-12px-color-text-46e44a">En Yüksek Risk Skoru</span>
                <span id="risk-summary-max" class="is-font-size-16px-font-weight-148761">20</span>
              </div>
              <div class="risk-summary-row">
                <span class="is-font-size-12px-color-text-46e44a">Ortalama Risk Skoru</span>
                <span id="risk-summary-avg" class="is-font-size-16px-font-weight-4e5b28">9,2</span>
              </div>
              <div class="risk-summary-row">
                <span class="is-font-size-12px-color-text-46e44a">Toplam Risk Sayısı</span>
                <span id="risk-summary-total" class="is-font-size-16px-font-weight-90a65f">9</span>
              </div>
              <div class="risk-summary-row">
                <span class="is-font-size-12px-color-text-46e44a">Değerlendirilen Süreç</span>
                <span class="is-font-size-16px-font-weight-964a59">15</span>
              </div>
              <div class="risk-summary-row">
                <span class="is-font-size-12px-color-text-46e44a">Son Değerlendirme Tarihi</span>
                <span class="is-font-size-13px-font-weight-345534">30.05.2024</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Premium Risk Table Card -->
        <div class="card u-8f14f1d7">
          <div class="is-padding-20px-24px-border-botto-9e7d0a">
            <div>
              <h2 class="is-font-size-16px-font-weight-4fa184">Detaylı Risk Kayıt Listesi</h2>
              <p id="risk-list-table-count" class="is-font-size-12px-color-text-e7596b">Toplam 38 risk kaydı
                listeleniyor.</p>
            </div>

            <div class="is-display-flex-gap-8px-8ac551">
              <button class="btn btn-secondary is-height-32px-padding-0-12px-89e9c0" id="risk-bulk-action">Toplu
                İşlemler</button>
            </div>
          </div>

          <!-- Table Body Container -->
          <div class="is-overflow-x-auto-89a1df">
            <table class="table is-min-width-1100px-6e0195">
              <thead>
                <tr>
                  <th class="is-width-110px-e82200">Risk No</th>
                  <th class="is-width-250px-e8dbad">Risk Adı</th>
                  <th>Tedarikçi</th>
                  <th>Kategori</th>
                  <th class="is-text-align-center-width-80px-41414d">Olasılık</th>
                  <th class="is-text-align-center-width-80px-41414d">Etki</th>
                  <th class="is-text-align-center-width-90px-dbdcf2">Skor</th>
                  <th class="is-width-140px-90f955">Risk Seviyesi</th>
                  <th>Sorumlu</th>
                  <th class="is-width-110px-e82200">Tarih</th>
                  <th class="is-width-80px-db80b5">Durum</th>
                  <th class="is-width-70px-text-align-center-23b1cf">İşlem</th>
                </tr>
              </thead>
              <tbody id="risk-table-body">
                <!-- Dynamic rows populated via JS -->
              </tbody>
            </table>
          </div>

          <!-- Table Pagination Footer -->
          <div class="card-footer is-padding-16px-24px-display-flex-19e405">
            <div class="is-display-flex-align-items-cente-205991">
              <span>Gösterilen: <strong id="risk-showing-range" class="is-color-text-color-04b067">1-10</strong> /
                <strong id="risk-total-count" class="is-color-text-color-04b067">38</strong></span>
              <div class="is-display-flex-align-items-cente-cf8cbc">
                <span>Limit:</span>
                <select class="filter-select is-padding-2px-8px-font-size-73ba66" id="risk-limit-select">
                  <option value="5">5</option>
                  <option value="10" selected="">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                </select>
              </div>
            </div>

            <div id="risk-pagination-controls" class="is-display-flex-gap-6px-b29cf5">
              <!-- Dynamic pagination controls -->
            </div>
          </div>
        </div>

        <!-- Bottom Analytics Row: 3 columns -->
        <div class="risk-bottom-grid">
          <!-- Col 1: Category Distribution -->
          <div class="card u-8f14f1d7 is-padding-20px-23a200">
            <h2 class="is-font-size-14px-font-weight-08dcd1">Risk Kategorilerine Göre Dağılım</h2>
            <div id="risk-category-bars-container">
              <!-- Dynamic progress bars loaded here -->
            </div>
          </div>

          <!-- Col 2: Risk Trend Chart -->
          <div class="card u-8f14f1d7 is-padding-20px-23a200">
            <div class="is-display-flex-justify-content-s-c45ac5">
              <h2 class="is-font-size-14px-font-weight-dd85ae">Risk Trendi</h2>
              <div class="is-display-flex-gap-10px-font-61efa4">
                <span class="is-display-inline-flex-align-item-161dd7"><span class="is-width-6px-height-6px-border-f88c6c"></span> Toplam Risk</span>
                <span class="is-display-inline-flex-align-item-161dd7"><span class="is-width-6px-height-6px-border-2cfc35"></span> Yüksek Risk</span>
                <span class="is-display-inline-flex-align-item-161dd7"><span class="is-width-6px-height-6px-border-8bfece"></span> Orta Risk</span>
                <span class="is-display-inline-flex-align-item-161dd7"><span class="is-width-6px-height-6px-border-ee3f75"></span> Düşük Risk</span>
                <span class="is-display-inline-flex-align-item-161dd7"><span class="is-width-6px-height-6px-border-cedb1f"></span> Kabul Edilebilir Risk</span>
              </div>
            </div>
            <div class="is-height-200px-position-relative-fb1b0a">
              <canvas id="risk-trend-line-chart" class="is-width-100-height-200px-47475f"></canvas>
            </div>
          </div>

          <!-- Col 3: Upcoming Assessments -->
          <div class="card u-8f14f1d7 is-padding-20px-23a200">
            <div class="is-display-flex-justify-content-s-c45ac5">
              <h2 class="is-font-size-14px-font-weight-dd85ae">Yaklaşan Değerlendirmeler</h2>
            </div>
            <div id="upcoming-assessments-container">
              <!-- Dynamic cards -->
            </div>
            <div class="is-text-align-right-margin-top-9c1694">
              <span class="is-font-size-11px-font-weight-f16b51">Tüm Yaklaşan Değerlendirmeler →</span>
            </div>
          </div>
        </div>
      </div>
`;
