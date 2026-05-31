// ==========================================
// VIEW MODULE: view-tedarikci-karneleri
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-tedarikci-karneleri'] = `\
<div class="view-container" id="view-tedarikci-karneleri">
        <!-- Page Header & Actions -->
        <div class="page-actions-row u-57e800c6">
          <div class="breadcrumb u-48e5fcc1">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_performance">Performans</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98">Tedarikçi Karneleri</span>
          </div>
        </div>
        <!-- Supplier Details Selection Bar Card -->
        <div class="filter-card u-ccd27160">
          <div class="u-7b8a8adf">
            <div class="u-958509ec">
              <div class="u-8ce42efc" id="karne-supplier-logo">
                <img class="u-231c1e5f" src="data:image/svg+xml;utf8,&lt;svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'&gt;&lt;circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/&gt;&lt;circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/&gt;&lt;text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'&gt;ABC&lt;/text&gt;&lt;/svg&gt;">
              </div>
              <div class="u-a5d011ef">
                <label class="u-01174b5c" for="karne-supplier-select">Tedarikçi</label>
                <select class="filter-select u-c87c44c0" id="karne-supplier-select">
                  <!-- Loaded dynamically -->
                </select>
              </div>
            </div>
            <div>
              <div class="u-a437f914">Kategori
              </div>
              <div class="u-4ba693a9" id="karne-info-category">Makine
                &amp; Ekipman</div>
            </div>
            <div>
              <div class="u-a437f914">Onay Durumu
              </div>
              <div class="u-93adc24f" id="karne-info-approval"><span class="badge active-status u-e1534cb9">Onaylı</span></div>
            </div>
            <div>
              <div class="u-a437f914">Son
                Güncelleme</div>
              <div class="u-4ba693a9" id="karne-info-date">05.05.2024
              </div>
            </div>
            <div class="u-98a93933">
              <button class="btn btn-secondary u-f623f91d" id="karne-export-btn" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-f4a566a2"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
                Karneyi İndir
              </button>
            </div>
          </div>
        </div>
        <!-- Main Body Grid Layout: Left Details and Right Lists -->
        <div class="grid-layout u-65e909bf">
          <!-- Left Column -->
          <div class="u-35800ffb">
            <!-- 1. Genel Performans Skoru meter and pie chart -->
            <div class="card u-47a5922d">
              <h3 class="u-a8446b9a">Genel
                Performans Skoru</h3>
              <div class="u-bc52bf70">
                <div class="u-2533fe56">
                  <!-- Semicircle gauge widget using premium SVG -->
                  <div class="u-f3b45b23">
                    <svg class="u-7d58ca6a" viewBox="0 0 100 62">
                      <!-- Background arc -->
                      <path d="M 15 52 A 35 35 0 0 1 85 52" fill="none" stroke="#f1f5f9" stroke-linecap="round" stroke-width="8"></path>
                      <!-- Foreground colored arc -->
                      <path class="u-e393c5b0" d="M 15 52 A 35 35 0 0 1 85 52" fill="none" id="karne-gauge-svg-path" stroke="var(--success)" stroke-dasharray="110" stroke-dashoffset="110" stroke-linecap="round" stroke-width="8"></path>
                    </svg>
                    <!-- Score overlay text -->
                    <div class="u-dede0e5c">
                      <span class="u-ece17732" id="karne-score-num">96,5</span>
                      <span class="u-e2124795" id="karne-score-class">Mükemmel</span>
                    </div>
                  </div>
                  <!-- Stars -->
                  <div class="stars-container u-f033abf7">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-863b3fb3"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-863b3fb3"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-863b3fb3"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-863b3fb3"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-863b3fb3"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  </div>
                  <!-- Prev comparison -->
                  <div class="u-691ae664">
                    <span>Önceki Dönem: 92,1</span>
                    <span class="u-b3d85364">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up u-ca2b55e7"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                      4,4
                    </span>
                  </div>
                </div>
                <!-- Mini score distribution doughnut chart -->
                <div class="u-5346b6f5">
                  <div class="u-e52f0226">
                    Skor Dağılımı</div>
                  <div class="u-d32d77d0">
                    <div class="u-cf8cbca6">
                      <div class="legend-color-dot u-ac047095">
                      </div>
                      <span class="u-24d1223a">90-100 (Mükemmel)</span>
                    </div>
                    <span class="u-fed06023">91,2%</span>
                  </div>
                  <div class="u-d32d77d0">
                    <div class="u-cf8cbca6">
                      <div class="legend-color-dot u-201c5069">
                      </div>
                      <span class="u-24d1223a">70-89 (İyi)</span>
                    </div>
                    <span class="u-fed06023">6,3%</span>
                  </div>
                  <div class="u-d32d77d0">
                    <div class="u-cf8cbca6">
                      <div class="legend-color-dot u-6e3f5e7e">
                      </div>
                      <span class="u-24d1223a">50-69 (Orta)</span>
                    </div>
                    <span class="u-fed06023">2,1%</span>
                  </div>
                  <div class="u-d32d77d0">
                    <div class="u-cf8cbca6">
                      <div class="legend-color-dot u-8ec17788">
                      </div>
                      <span class="u-24d1223a">0-49 (Zayıf)</span>
                    </div>
                    <span class="u-fed06023">0,4%</span>
                  </div>
                </div>
              </div>
            </div>
            <!-- 2. Bireysel Dönemsel Performans Trendi -->
            <div class="chart-card u-23a20082">
              <div class="chart-card-header u-f98fef1b">
                <span class="chart-card-title u-ba163a66">Dönemsel Performans
                  Trendi</span>
                <select class="filter-select u-cc548c97">
                  <option value="Aylık">Aylık</option>
                </select>
              </div>
              <div class="chart-container u-f8dd1d6a">
                <canvas id="karne-trend-canvas"></canvas>
              </div>
            </div>
          </div>
          <!-- Right Column -->
          <div class="u-35800ffb">
            <!-- 1. Kriter Bazlı Performans table with horizontal progress bars -->
            <div class="card u-7f925fea">
              <div class="u-c45ac5da">
                <h3 class="u-4ba693a9">Kriter Bazlı Performans</h3>
                <select class="filter-select u-cc548c97">
                  <option value="Aylık">Aylık</option>
                </select>
              </div>
              <div class="table-container u-79129e1c">
                <table class="data-table u-cea31ec8">
                  <thead>
                    <tr class="u-56c12470">
                      <th class="u-6e62b64d">Kriter</th>
                      <th class="u-eb1e6859">Ağırlık (%)</th>
                      <th class="u-a984ece7">Skor Dağılımı</th>
                      <th class="u-edcc8153">Skor</th>
                      <th class="u-edcc8153">Ağırlıklı Skor</th>
                      <th class="u-eb1e6859">Önceki Dönem</th>
                      <th class="u-edcc8153">Değişim</th>
                    </tr>
                  </thead>
                  <tbody id="karne-kriter-tbody">
                    <!-- Loaded dynamically -->
                  </tbody>
                </table>
              </div>
            </div>
            <!-- 2. Güçlü Yönler & Gelişim Alanları Grid card -->
            <div class="card u-7f925fea">
              <div class="u-202cba3f">
                <!-- Güçlü Yönler -->
                <div>
                  <h4 class="u-92d488eb">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle-2" aria-hidden="true" class="lucide lucide-check-circle-2 u-f4a566a2"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
                    Güçlü Yönler
                  </h4>
                  <ul class="u-e9856983" id="karne-list-strong">
                    <!-- Loaded dynamically -->
                  </ul>
                </div>
                <!-- Gelişim Alanları -->
                <div>
                  <h4 class="u-db5b8e8c">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle u-f4a566a2"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                    Gelişim Alanları
                  </h4>
                  <ul class="u-e9856983" id="karne-list-weak">
                    <!-- Loaded dynamically -->
                  </ul>
                </div>
              </div>
              <!-- Notes & Notes block -->
              <div class="u-92730a63">
                <div class="u-4af6287c">
                  Notlar</div>
                <div class="u-2e94b683" id="karne-text-notes">
                  Mayıs dönemi performansı genel olarak mükemmel seviyededir. Fiyat ve sürdürülebilirlik alanlarında
                  iyileştirme çalışmaları önerilmektedir.
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- Bottom Row Matrix Table: Kriter Detayları -->
        <div class="card u-65567765">
          <h3 class="u-a8446b9a">Kriter
            Detayları</h3>
          <div class="table-container u-69f1d4e1">
            <table class="data-table u-cea31ec8">
              <thead>
                <tr class="u-6638a708">
                  <th class="u-485f8160">Kriter</th>
                  <th class="u-eee8daca">Tanım</th>
                  <th class="u-4cfc95d9">Ölçüm Yöntemi</th>
                  <th class="u-586d552c">Hedef</th>
                  <th class="u-586d552c">Gerçekleşen</th>
                  <th class="u-586d552c">Skor</th>
                </tr>
              </thead>
              <tbody id="karne-detay-tbody">
                <!-- Loaded dynamically -->
              </tbody>
            </table>
          </div>
          <div class="u-78e9fc40">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info u-ec329903"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            Skorlar 0-100 aralığında hesaplanmaktadır.
          </div>
        </div>
      </div>
`;
