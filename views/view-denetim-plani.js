// ==========================================
// VIEW MODULE: view-denetim-plani
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-plani'] = `\
<div class="view-container u-077af8cd" id="view-denetim-plani">
        <!-- Page Header & Actions Row -->
        <div class="u-86c8e523">
          <div class="breadcrumb u-55c2fe0d">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_audits">Denetimler</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98">Denetim Planı</span>
          </div>
          <div class="u-958509ec">
            <button class="btn btn-primary u-998cb57e" id="btn-yeni-denetim-plani">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus u-bac15954"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
              <span>Yeni Denetim Planı</span>
            </button>
            <button class="btn u-fbbb2b33" id="btn-denetim-plani-export">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-bac15954"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              <span>Raporu İndir</span>
            </button>
          </div>
        </div>
        <!-- KPI Metrics Row -->
        <div class="u-d92fe974">
          <!-- Card 1: Toplam Plan -->
          <div class="card u-9e7c382f">
            <div class="u-d40e4d5c">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clipboard-list" aria-hidden="true" class="lucide lucide-clipboard-list u-bf2f20d3"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Toplam Plan</span>
              <span class="u-11777f12">24</span>
              <span class="u-aa800615">Bu Dönem</span>
            </div>
          </div>
          <!-- Card 2: Zamanında Planlanan -->
          <div class="card u-9e7c382f">
            <div class="u-ccdafefa">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check u-bf2f20d3"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Zamanında Planlanan</span>
              <span class="u-11777f12">18</span>
              <span class="u-a5117051">%75,0</span>
            </div>
          </div>
          <!-- Card 3: Devam Eden Plan -->
          <div class="card u-9e7c382f">
            <div class="u-61935fa0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clock" aria-hidden="true" class="lucide lucide-clock u-bf2f20d3"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Devam Eden Plan</span>
              <span class="u-11777f12">4</span>
              <span class="u-2c8ecc71">%16,7</span>
            </div>
          </div>
          <!-- Card 4: Tamamlanan Plan -->
          <div class="card u-9e7c382f">
            <div class="u-ccdafefa">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="flag" aria-hidden="true" class="lucide lucide-flag u-bf2f20d3"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Tamamlanan Plan</span>
              <span class="u-11777f12">16</span>
              <span class="u-a5117051">%66,7</span>
            </div>
          </div>
          <!-- Card 5: Gecikmiş Plan -->
          <div class="card u-9e7c382f">
            <div class="u-59fbc2a1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="hourglass" aria-hidden="true" class="lucide lucide-hourglass u-bf2f20d3"><path d="M5 22h14"></path><path d="M5 2h14"></path><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"></path><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Gecikmiş Plan</span>
              <span class="u-11777f12">2</span>
              <span class="u-c93d9b70">%8,3</span>
            </div>
          </div>
        </div>
        <!-- Filter Card -->
        <div class="card u-8bd614df">
          <div class="u-e1d20728">
            <!-- Search field -->
            <div class="u-849b96e8">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search u-86532d8d"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
              <input class="u-d9be3645" id="plan-search-input" placeholder="Plan adı, tedarikçi ara..." type="text">
              
            </div>
            <!-- Select 1: Durum -->
            <div>
              <select class="chart-select u-abc24b02" id="plan-filter-status"><option value="Tümü">Durum: Tümü</option><option value="Tamamlandı">Tamamlandı</option><option value="Devam Ediyor">Devam Ediyor</option><option value="Planlandı">Planlandı</option><option value="Gecikmiş">Gecikmiş</option></select>
            </div>
            <!-- Select 2: Yıl -->
            <div>
              <select class="chart-select u-abc24b02" id="plan-filter-year">
                <option value="2024">Yıl: 2024</option>
                <option value="2023">Yıl: 2023</option>
              </select>
            </div>
            <!-- Select 3: Periyot -->
            <div>
              <select class="chart-select u-abc24b02" id="plan-filter-period">
                <option value="Tümü">Periyot: Tümü</option>
                <option value="Mayıs 2024">Mayıs 2024</option>
                <option value="Haziran 2024">Haziran 2024</option>
                <option value="Temmuz 2024">Temmuz 2024</option>
                <option value="Ağustos 2024">Ağustos 2024</option>
                <option value="Eylül 2024">Eylül 2024</option>
                <option value="Sonraki">Sonraki Dönem</option>
              </select>
            </div>
            <!-- Select 4: Denetim Türü -->
            <div>
              <select class="chart-select u-abc24b02" id="plan-filter-type"><option value="Tümü">Denetim Türü: Tümü</option><option value="İç Denetim">İç Denetim</option><option value="Tedarikçi Denetimi">Tedarikçi Denetimi</option><option value="Yasal Uygunluk">Yasal Uygunluk</option><option value="Bilgi Güvenliği">Bilgi Güvenliği</option><option value="Çevre">Çevre</option><option value="İş Sağlığı ve Güvenliği">İş Sağlığı ve Güvenliği</option><option value="Kalite Yönetimi">Kalite Yönetimi</option><option value="Proses">Proses</option><option value="Ürün">Ürün</option><option value="Sosyal Uygunluk">Sosyal Uygunluk</option></select>
            </div>
            <!-- Select 5: Tedarikçi Kategorisi -->
            <div>
              <select class="chart-select u-abc24b02" id="plan-filter-category">
                <option value="Tümü">Kategori: Tümü</option>
                <option value="Makine &amp; Ekipman">Makine &amp; Ekipman</option>
                <option value="Elektronik">Elektronik</option>
                <option value="Metal">Metal</option>
                <option value="Lojistik">Lojistik</option>
              </select>
            </div>
            <!-- Clear filters button -->
            <button class="btn u-7a49e692" id="plan-clear-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="refresh-cw" aria-hidden="true" class="lucide lucide-refresh-cw u-dea3b8f5"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>
              <span>Temizle</span>
            </button>
          </div>
        </div>
        <!-- Main Layout Split -->
        <div class="u-dd837085">
          <!-- Left Column: Plans Table -->
          <div class="card u-df841b19">
            <div class="u-b4137ab2">
              <h2 class="u-7e93ee3b">Denetim Planları</h2>
            </div>
            <div class="table-container u-0fdbfc3e">
              <table class="data-table u-a6dd3bbb">
                <thead>
                  <tr class="u-56c12470">
                    <th class="u-bad55702">
                      Plan No</th>
                    <th class="u-e0a14ae8">Plan Adı
                    </th>
                    <th class="u-14088fb3">Tedarikçi
                    </th>
                    <th class="u-ea37b45a">Denetim Türü
                    </th>
                    <th class="u-50210aef">Planlanan
                      Dönem</th>
                    <th class="u-9402cdda">Durum</th>
                    <th class="u-979ad23b">İlerleme</th>
                    <th class="u-9402cdda">İşlemler
                    </th>
                  </tr>
                </thead>
                <tbody id="plan-tbody">
                  <!-- Populated dynamically via JS -->
                </tbody>
              </table>
            </div>
            <!-- Pagination Footer -->
            <div class="u-c9b60ef8">
              <span class="u-f2b9eca5" id="plan-pagination-info">1 - 8 / 24
                plan</span>
              <div style="display: flex; align-items: center; gap: 16px;">
                <div class="u-598951f6">
                  <div class="u-245375e5" id="plan-pagination-buttons">
                    <!-- Generated dynamically -->
                  </div>
                </div>
                <div class="u-cf8cbca6">
                  <select class="chart-select u-4e1ea914" id="plan-limit-select">
                    <option value="8">8 / sayfa</option>
                    <option value="15">15 / sayfa</option>
                    <option value="30">30 / sayfa</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <!-- Right Column: Sidebar Analysis -->
          <div class="u-9926c031">
            <!-- Chart Card 1: Plan Durumuna Göre Dağılım -->
            <div class="card u-2b0746b3">
              <h3 class="u-059f0175">Plan
                Durumuna Göre Dağılım</h3>
              <div class="u-1aee3452">
                <div class="u-0b13bfee">
                  <canvas class="u-88a4a29d" id="plan-distribution-doughnut"></canvas>
                  <div class="u-93cac262">
                    <span class="u-ecab8913">24</span>
                    <span class="u-7816fef9">Toplam</span>
                  </div>
                </div>
                <div class="u-4918a042" id="plan-distribution-legend">
                  <!-- Dynamically rendered legend list -->
                </div>
              </div>
            </div>
            <!-- Chart Card 2: Aylık Plan Dağılımı (Bar Chart) -->
            <div class="card u-2b0746b3">
              <h3 class="u-059f0175">Aylık Plan
                Dağılımı</h3>
              <div class="u-67c9a2b1">
                <canvas class="u-88a4a29d" id="plan-monthly-bar"></canvas>
              </div>
            </div>
            <!-- Chart Card 3: Planlanan Denetim Türü Dağılımı (Doughnut) -->
            <div class="card u-2b0746b3">
              <h3 class="u-059f0175">Planlanan
                Denetim Türü Dağılımı</h3>
              <div class="u-1aee3452">
                <div class="u-0b13bfee">
                  <canvas class="u-88a4a29d" id="plan-type-doughnut"></canvas>
                  <div class="u-93cac262">
                    <span class="u-ecab8913">24</span>
                    <span class="u-7816fef9">Toplam</span>
                  </div>
                </div>
                <div class="u-4918a042" id="plan-type-legend">
                  <!-- Dynamically rendered legend list -->
                </div>
              </div>
            </div> <!-- Close Chart Card 3 -->
          </div> <!-- Close Right Column Sidebar (u-9926c031) -->
        </div> <!-- Close Main Layout Split (u-dd837085) -->
        <!-- Planned Audits Calendar Bottom Section -->
        <div class="is-margin-bottom-32px-626754">
          <div class="is-margin-bottom-16px-efb699">
            <h3 class="is-font-size-14px-font-weight-7e93ee">Planlanan Denetimler Takvimi</h3>
          </div>
          <div id="plan-calendar-columns" class="is-display-grid-grid-template-col-7bc3f5">
            <!-- Dynamically populated monthly columns -->
          </div>
        </div>
      </div>
`;
