// ==========================================
// VIEW MODULE: view-performans-ozeti
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-performans-ozeti'] = `\
<div class="view-container" id="view-performans-ozeti">
        <!-- Page Header & Actions -->
        <div class="page-actions-row u-57e800c6">
          <div class="breadcrumb u-48e5fcc1">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_performance">Performans</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98">Performans Özeti</span>
          </div>
          <div class="u-958509ec">
            <!-- Dates Selector Header -->
            <button class="btn btn-secondary u-3c8153c2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar u-f4a566a2"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
              01.05.2024 - 31.05.2024
            </button>
            <button class="btn btn-secondary u-b2df92ec">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="filter" aria-hidden="true" class="lucide lucide-filter u-f4a566a2"><path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"></path></svg>
              Filtrele
            </button>
            <button class="btn btn-secondary u-3c8153c2" id="ozet-export-btn" type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-f4a566a2"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              Raporu İndir
            </button>
          </div>
        </div>
        <!-- 6 KPI Cards Grid -->
        <div class="metrics-grid u-95fb9aad">
          <!-- Card 1 -->
          <div class="metric-card u-015d5ed7">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">Ortalama
                Performans Skoru</span>
              <div class="metric-icon u-c9a38871">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up u-bac15954"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-b502d7ca">87,6</span>
              <span class="u-1140eb84">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up u-559ebdf7"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                4,5
              </span>
            </div>
            <div class="metric-subtitle u-4baa8439">Önceki
              Dönem: 83,1</div>
            <!-- Dynamic sparkline visualization -->
            <div class="u-433113f8">
              <canvas class="u-88a4a29d" id="ozet-spark-score"></canvas>
            </div>
          </div>
          <!-- Card 2 -->
          <div class="metric-card u-23a20082">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">Değerlendirilen Tedarikçi</span>
              <div class="metric-icon u-a0e242fe">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="users" aria-hidden="true" class="lucide lucide-users u-bac15954"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-f355bce1">128 /
                135</span>
            </div>
            <div class="u-bccd11ea">
              <div class="u-39cd585b">
                <span>Tamamlanma Oranı</span>
                <span>%94,8</span>
              </div>
              <div class="u-bae8ae00">
                <div class="u-6ad1c88b"></div>
              </div>
            </div>
          </div>
          <!-- Card 3 -->
          <div class="metric-card u-23a20082">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">90 ve
                Üzeri Tedarikçi</span>
              <div class="metric-icon u-c9a38871">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="award" aria-hidden="true" class="lucide lucide-award u-bac15954"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-b502d7ca">48</span>
              <span class="metric-trend success u-15b680d3">%37,5</span>
            </div>
            <div class="metric-subtitle u-4baa8439">A Sınıfı
              Tedarikçiler</div>
            <div class="u-bae8ae00">
              <div class="u-f5f311ff"></div>
            </div>
          </div>
          <!-- Card 4 -->
          <div class="metric-card u-23a20082">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">70 - 89
                Arası Tedarikçi</span>
              <div class="metric-icon u-bfe0f97f">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="thumbs-up" aria-hidden="true" class="lucide lucide-thumbs-up u-bac15954"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"></path><path d="M7 10v12"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-b502d7ca">62</span>
              <span class="metric-trend warning u-15b680d3">%48,4</span>
            </div>
            <div class="metric-subtitle u-4baa8439">B Sınıfı
              Tedarikçiler</div>
            <div class="u-bae8ae00">
              <div class="u-89068cd1"></div>
            </div>
          </div>
          <!-- Card 5 -->
          <div class="metric-card u-23a20082">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">70 Altı
                Tedarikçi</span>
              <div class="metric-icon u-ed181e25">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle u-bac15954"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-b502d7ca">18</span>
              <span class="metric-trend danger u-15b680d3">%14,1</span>
            </div>
            <div class="metric-subtitle u-4baa8439">Takip
              Gereken Tedarikçiler</div>
            <div class="u-bae8ae00">
              <div class="u-140d7a3d"></div>
            </div>
          </div>
          <!-- Card 6 -->
          <div class="metric-card u-23a20082">
            <div class="metric-card-header u-a0fcf227">
              <span class="metric-title u-2dcbcacd">Kritik
                Kriter Ort. Skoru</span>
              <div class="metric-icon u-a0e242fe">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="bar-chart-2" aria-hidden="true" class="lucide lucide-bar-chart-2 u-bac15954"><path d="M5 21v-6"></path><path d="M12 21V3"></path><path d="M19 21V9"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-293a4514">
              <span class="metric-value u-b502d7ca">86,3</span>
              <span class="u-1140eb84">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up u-559ebdf7"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                3,8
              </span>
            </div>
            <div class="metric-subtitle u-4baa8439">Önceki
              Dönem: 82,5</div>
            <div class="u-bae8ae00">
              <div class="u-82673c4e"></div>
            </div>
          </div>
        </div>
        <!-- Middle Row: Charts -->
        <div class="grid-layout u-ad86dcd7">
          <!-- 1. Doughnut chart: Performans Skoru Dağılımı -->
          <div class="chart-card">
            <div class="chart-card-header u-f98fef1b">
              <div class="chart-title-group">
                <span class="chart-card-title u-ba163a66">Performans Skoru
                  Dağılımı</span>
              </div>
              <a class="u-055da1e3" href="#">
                Detaylı Analiz
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
              </a>
            </div>
            <div class="chart-container u-cc72cbe5">
              <canvas class="u-aa9f9caf" id="ozet-doughnut-chart"></canvas>
            </div>
          </div>
          <!-- 2. Line Chart: Trend -->
          <div class="chart-card">
            <div class="chart-card-header u-f98fef1b">
              <div class="chart-title-group">
                <span class="chart-card-title u-ba163a66">Ortalama Performans Skoru
                  Trendi</span>
              </div>
              <select class="filter-select u-cc548c97">
                <option value="Aylık">Aylık</option>
                <option value="Haftalık">Haftalık</option>
              </select>
            </div>
            <div class="chart-container u-eb0be450">
              <canvas id="ozet-line-chart"></canvas>
            </div>
          </div>
          <!-- 3. Progress bars: Kriter Bazlı Dağılım -->
          <div class="chart-card">
            <div class="chart-card-header u-f98fef1b">
              <div class="chart-title-group">
                <span class="chart-card-title u-ba163a66">Kriter Bazlı Ortalama
                  Performans</span>
              </div>
              <a class="u-055da1e3" href="#">
                Tüm Kriterler
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
              </a>
            </div>
            <div class="criteria-progress-list u-0a122bf7" id="ozet-criteria-list">
              <!-- Handled Dynamically -->
            </div>
          </div>
        </div>
        <!-- Bottom Row: Multi-column Lists -->
        <div class="grid-layout u-a0e93d16">
          <!-- 1. Table: Kategoriye Göre Ortalama Performans -->
          <div class="card u-6930b616">
            <div class="u-b4137ab2">
              <h3 class="u-cbbe838e">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="tag" aria-hidden="true" class="lucide lucide-tag u-5f2e1edf"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>
                Kategoriye Göre Ortalama Performans
              </h3>
              <a class="u-fca2fbeb" href="#">
                Tüm Kategoriler
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
              </a>
            </div>
            <div class="table-container u-79129e1c">
              <table class="data-table u-cea31ec8">
                <thead>
                  <tr class="u-56c12470">
                    <th class="u-c94c265e">
                      Kategori</th>
                    <th class="u-24d3bab5">
                      Tedarikçi Sayısı</th>
                    <th class="u-3d6d1cd6">
                      Ortalama Skor</th>
                    <th class="u-3d6d1cd6">
                      Değişim</th>
                  </tr>
                </thead>
                <tbody id="ozet-category-tbody">
                  <!-- Handled dynamically -->
                </tbody>
              </table>
            </div>
          </div>
          <!-- 2. List: En İyi 5 Tedarikçi -->
          <div class="card u-6930b616">
            <div class="u-b4137ab2">
              <h3 class="u-cbbe838e">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trophy" aria-hidden="true" class="lucide lucide-trophy u-e65606f7"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path><path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path><path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path></svg>
                En İyi 5 Tedarikçi
              </h3>
              <a class="u-fca2fbeb" href="#">
                Tüm Tedarikçiler
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
              </a>
            </div>
            <div class="u-20487c5a" id="ozet-top-suppliers">
              <!-- Handled dynamically -->
            </div>
          </div>
          <!-- 3. List: Dikkat Edilmesi Gereken Tedarikçiler -->
          <div class="card u-6930b616">
            <div class="u-b4137ab2">
              <h3 class="u-cbbe838e">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-octagon" aria-hidden="true" class="lucide lucide-alert-octagon u-1d78928d"><path d="M12 16h.01"></path><path d="M12 8v4"></path><path d="M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z"></path></svg>
                Dikkat Edilmesi Gereken Tedarikçiler
              </h3>
              <a class="u-fca2fbeb" href="#">
                Tüm Tedarikçiler
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
              </a>
            </div>
            <div class="u-20487c5a" id="ozet-critical-suppliers">
              <!-- Handled dynamically -->
            </div>
          </div>
        </div>
        <!-- Footer Info Row -->
        <div class="u-de163e54">
          <div class="u-67840430">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info u-dea3b8f5"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            <span>Performans skorları, seçili tarih aralığında tamamlanan değerlendirme verilerine göre
              hesaplanmaktadır.</span>
          </div>
          <div>Son güncelleme: 31.05.2024 17:30</div>
        </div>
      </div>
`;
