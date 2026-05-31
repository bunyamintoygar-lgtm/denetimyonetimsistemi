// ==========================================
// VIEW MODULE: view-kriter-performanslari
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-kriter-performanslari'] = `\
<div class="view-container" id="view-kriter-performanslari">
        <!-- Page Header & Actions -->
        <div class="page-actions-row u-57e800c6">
          <div class="breadcrumb u-48e5fcc1">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_performance">Performans</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-559ebdf7"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98">Kriter Performansları</span>
          </div>
          <div class="u-958509ec">
            <button class="btn btn-secondary u-3c8153c2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar u-f4a566a2"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
              01.05.2024 - 31.05.2024
            </button>
            <button class="btn btn-secondary u-3c8153c2" id="kriter-export-btn" type="button">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-f4a566a2"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              Raporu İndir
            </button>
          </div>
        </div>
        <!-- Filters Box Row -->
        <div class="filter-card u-57e800c6">
          <div class="filter-grid u-e4975e9e">
            <div class="filter-group">
              <label class="u-01174b5c" for="kriter-filter-supplier">Tedarikçi</label>
              <select class="filter-select" id="kriter-filter-supplier">
                <option value="Tümü">Tümü</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="kriter-filter-category">Kategori</label>
              <select class="filter-select" id="kriter-filter-category">
                <option value="Tümü">Tümü</option>
                <option value="Makine &amp; Ekipman">Makine &amp; Ekipman</option>
                <option value="Elektronik">Elektronik</option>
                <option value="Otomotiv">Otomotiv</option>
                <option value="Endüstriyel">Endüstriyel</option>
                <option value="Hizmet">Hizmet</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="kriter-filter-criteria">Kriter</label>
              <select class="filter-select" id="kriter-filter-criteria">
                <option value="Tümü">Tümü</option>
                <option value="Kalite">Kalite</option>
                <option value="Teslimat">Teslimat</option>
                <option value="Fiyat">Fiyat</option>
                <option value="Hizmet">Hizmet</option>
                <option value="Dokümantasyon">Dokümantasyon</option>
              </select>
            </div>
            <div class="filter-group">
              <label class="u-01174b5c" for="kriter-filter-group">Kriter
                Grubu</label>
              <select class="filter-select" id="kriter-filter-group">
                <option value="Tümü">Tümü</option>
                <option value="Kalite Yönetimi">Kalite Yönetimi</option>
                <option value="Tedarik">Tedarik</option>
                <option value="Maliyet">Maliyet</option>
                <option value="Hizmet Yönetimi">Hizmet Yönetimi</option>
                <option value="Süreç &amp; Uyum">Süreç &amp; Uyum</option>
              </select>
            </div>
            <div class="filter-group u-280ea3ca">
              <button class="btn btn-secondary u-b58e6535" id="kriter-clear-btn" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="filter-x" aria-hidden="true" class="lucide lucide-filter-x u-dea3b8f5"><path d="M12.531 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l.427-.473"></path><path d="m16.5 3.5 5 5"></path><path d="m21.5 3.5-5 5"></path></svg>
                Temizle
              </button>
            </div>
          </div>
        </div>
        <!-- 5 KPI Cards Grid -->
        <div class="metrics-grid u-95fb9aad">
          <!-- KPI 1 -->
          <div class="metric-card u-6fd47a1c">
            <div class="metric-card-header u-8f7ac299">
              <span class="metric-title u-a484541f">Genel Ortalama</span>
              <div class="metric-icon u-7a122d42">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up u-dea3b8f5"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-8339ac60">
              <span class="metric-value u-ea678ccb">87,6</span>
              <span class="u-6cd2b74c">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-up" aria-hidden="true" class="lucide lucide-arrow-up u-ca2b55e7"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></svg>
                4,5
              </span>
            </div>
            <div class="metric-subtitle u-fb29d5be">Önceki Dönem: 83,1</div>
          </div>
          <!-- KPI 2 -->
          <div class="metric-card u-6fd47a1c">
            <div class="metric-card-header u-8f7ac299">
              <span class="metric-title u-a484541f">Mükemmel (90-100)</span>
              <div class="metric-icon u-7a122d42">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="award" aria-hidden="true" class="lucide lucide-award u-dea3b8f5"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
              </div>
            </div>
            <div class="metric-value-container u-8339ac60">
              <span class="metric-value u-ea678ccb">12</span>
              <span class="metric-trend success u-94633a6d">%40,0</span>
            </div>
            <div class="u-2a15f869">
              <div class="u-452ca4ad"></div>
            </div>
          </div>
          <!-- KPI 3 -->
          <div class="metric-card u-6fd47a1c">
            <div class="metric-card-header u-8f7ac299">
              <span class="metric-title u-a484541f">İyi (70-89)</span>
              <div class="metric-icon u-513330a2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="thumbs-up" aria-hidden="true" class="lucide lucide-thumbs-up u-dea3b8f5"><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"></path><path d="M7 10v12"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-8339ac60">
              <span class="metric-value u-ea678ccb">13</span>
              <span class="metric-trend primary u-94633a6d">%43,3</span>
            </div>
            <div class="u-2a15f869">
              <div class="u-feee4387"></div>
            </div>
          </div>
          <!-- KPI 4 -->
          <div class="metric-card u-6fd47a1c">
            <div class="metric-card-header u-8f7ac299">
              <span class="metric-title u-a484541f">Orta (50-69)</span>
              <div class="metric-icon u-fd5cf0b2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="minus" aria-hidden="true" class="lucide lucide-minus u-dea3b8f5"><path d="M5 12h14"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-8339ac60">
              <span class="metric-value u-ea678ccb">4</span>
              <span class="metric-trend warning u-94633a6d">%13,3</span>
            </div>
            <div class="u-2a15f869">
              <div class="u-11156bcc"></div>
            </div>
          </div>
          <!-- KPI 5 -->
          <div class="metric-card u-6fd47a1c">
            <div class="metric-card-header u-8f7ac299">
              <span class="metric-title u-a484541f">Zayıf (0-49)</span>
              <div class="metric-icon u-b8fe242d">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle u-dea3b8f5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
              </div>
            </div>
            <div class="metric-value-container u-8339ac60">
              <span class="metric-value u-ea678ccb">2</span>
              <span class="metric-trend danger u-94633a6d">%6,7</span>
            </div>
            <div class="u-2a15f869">
              <div class="u-abb6c26d"></div>
            </div>
          </div>
        </div>
        <!-- Middle Panels: Left table and Right Bar chart -->
        <div class="grid-layout u-12dc0e56">
          <!-- 1. Left panel: Kriter Performans Skorları -->
          <div class="card u-7f925fea">
            <h3 class="u-a8446b9a">Kriter
              Performans Skorları</h3>
            <div class="table-container u-79129e1c">
              <table class="data-table u-05b18997">
                <thead>
                  <tr class="u-56c12470">
                    <th class="u-ecb6b87c">
                      Kriter</th>
                    <th class="u-ecb6b87c">
                      Kriter Grubu</th>
                    <th class="u-1d83363f">
                      Ağırlık (%)</th>
                    <th class="u-28a60858">
                      Ortalama Skor</th>
                    <th class="u-1d83363f">
                      Önceki Dönem</th>
                    <th class="u-1d83363f">
                      Değişim</th>
                  </tr>
                </thead>
                <tbody id="kriter-skorlari-tbody">
                  <!-- Handled dynamically -->
                </tbody>
              </table>
            </div>
            <div class="u-3d55dd5f">Ağırlıkların toplamı %100'e
              eşittir.</div>
          </div>
          <!-- 2. Right panel: Kriter Performans Dağılımı -->
          <div class="chart-card">
            <div class="chart-card-header u-f98fef1b">
              <div class="chart-title-group">
                <span class="chart-card-title u-ba163a66">Kriter Performans
                  Dağılımı</span>
              </div>
              <select class="filter-select u-cc548c97">
                <option value="Aylık">Aylık</option>
              </select>
            </div>
            <!-- Horizontal criteria progress distribution bar list -->
            <div class="u-0a122bf7" id="kriter-dagilimi-bar-list">
              <!-- Handled dynamically -->
            </div>
          </div>
        </div>
        <!-- Bottom Panel: Intensive Kriter Bazlı Tedarikçi Performansları Matrisi -->
        <div class="card u-65567765">
          <div class="u-b4137ab2">
            <h3 class="u-4ba693a9">Kriter Bazlı Tedarikçi
              Performansları</h3>
            <div class="u-958509ec">
              <div class="search-container u-fa486ad4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search search-icon u-dea3b8f5"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                <input class="search-input u-2e1de740" id="kriter-matrix-search" placeholder="Tedarikçi ara..." type="text">
              </div>
              <button class="btn btn-secondary u-d85b311a">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="layout-grid" aria-hidden="true" class="lucide lucide-layout-grid u-dea3b8f5"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></svg>
                Sütunlar
              </button>
              <button class="btn btn-secondary u-d85b311a">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-dea3b8f5"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
                Export
              </button>
            </div>
          </div>
          <!-- Matris Table Container -->
          <div class="table-container u-375c37dd">
            <table class="data-table u-96a1fb22">
              <thead>
                <tr class="u-6638a708">
                  <th class="u-306e382e">Tedarikçi</th>
                  <th class="u-c329f448">Kalite (25%)</th>
                  <th class="u-c329f448">Teslimat (20%)</th>
                  <th class="u-c329f448">Fiyat (15%)</th>
                  <th class="u-c329f448">Hizmet (15%)</th>
                  <th class="u-c329f448">Doküman. (10%)</th>
                  <th class="u-c329f448">Teknik Yet. (5%)</th>
                  <th class="u-c329f448">İletişim (5%)</th>
                  <th class="u-c329f448">Sürdürülebilirlik (5%)</th>
                  <th class="u-f0829a06">Genel Ortalama</th>
                </tr>
              </thead>
              <tbody id="kriter-matrix-tbody">
                <!-- Handled dynamically -->
              </tbody>
            </table>
          </div>
          <!-- Paginator Footer -->
          <div class="u-accfd8c8">
            <div id="kriter-matrix-pagination-info">1-5 / 128 tedarikçi</div>
            <div class="u-e589415a">
              <!-- Pagination Controls -->
              <div class="u-b29cf5e1" id="kriter-matrix-pagination-buttons">
                <!-- Buttons rendered dynamically -->
              </div>
              <!-- Rows per page -->
              <div class="u-cf8cbca6">
                <select class="filter-select u-d80f5d4a" id="kriter-matrix-limit-select">
                  <option value="5">5 / sayfa</option>
                  <option value="10">10 / sayfa</option>
                  <option value="25">25 / sayfa</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
`;
