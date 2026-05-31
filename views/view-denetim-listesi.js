// ==========================================
// VIEW MODULE: view-denetim-listesi
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-listesi'] = `\
<div class="view-container u-077af8cd" id="view-denetim-listesi">
        <!-- Page Header & Actions Row -->
        <div class="u-86c8e523">
          <div class="breadcrumb u-55c2fe0d">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_audits">Denetimler</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98">Denetim Listesi</span>
          </div>
          <div class="u-958509ec">
            <button class="btn btn-primary u-998cb57e" id="btn-yeni-denetim">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus u-bac15954"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
              <span>Yeni Denetim Planla</span>
            </button>
            <button class="btn u-fbbb2b33" id="btn-denetim-export">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-bac15954"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              <span>Raporu İndir</span>
            </button>
          </div>
        </div>
        <!-- KPI Metrics Row -->
        <div class="u-d92fe974">
          <!-- Card 1: Toplam Denetim -->
          <div class="card u-9e7c382f">
            <div class="u-d40e4d5c">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clipboard-list" aria-hidden="true" class="lucide lucide-clipboard-list u-bf2f20d3"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Toplam Denetim</span>
              <span class="u-11777f12">32</span>
              <span class="u-aa800615">
                Planlanan: <span class="u-fed06023">12</span> &nbsp; Tamamlanan: <span class="u-fed06023">20</span>
              </span>
            </div>
          </div>
          <!-- Card 2: Tamamlanan Denetim -->
          <div class="card u-9e7c382f">
            <div class="u-ccdafefa">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check-circle" aria-hidden="true" class="lucide lucide-check-circle u-bf2f20d3"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Tamamlanan Denetim</span>
              <span class="u-11777f12">20</span>
              <span class="u-a5117051">%62,5</span>
            </div>
          </div>
          <!-- Card 3: Devam Eden Denetim -->
          <div class="card u-9e7c382f">
            <div class="u-61935fa0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clock" aria-hidden="true" class="lucide lucide-clock u-bf2f20d3"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Devam Eden Denetim</span>
              <span class="u-11777f12">5</span>
              <span class="u-2c8ecc71">%15,6</span>
            </div>
          </div>
          <!-- Card 4: Planlanan Denetim -->
          <div class="card u-9e7c382f">
            <div class="u-59fbc2a1">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle u-bf2f20d3"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Planlanan Denetim</span>
              <span class="u-11777f12">12</span>
              <span class="u-c93d9b70">%37,5</span>
            </div>
          </div>
          <!-- Card 5: Uygunsuzluk Oranı -->
          <div class="card u-9e7c382f">
            <div class="u-53891198">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x-circle" aria-hidden="true" class="lucide lucide-x-circle u-bf2f20d3"><circle cx="12" cy="12" r="10"></circle><path d="m15 9-6 6"></path><path d="m9 9 6 6"></path></svg>
            </div>
            <div class="u-b8a53847">
              <span class="u-bc691f4c">Uygunsuzluk Oranı</span>
              <span class="u-11777f12">8,7%</span>
              <span class="u-3a0b63c2">
                Önceki Dönem: <span class="u-fed06023">10,3%</span>
                <span class="u-49604ae3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-down" aria-hidden="true" class="lucide lucide-arrow-down u-ca2b55e7"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg>
                </span>
              </span>
            </div>
          </div>
        </div>
        <!-- Filter Card -->
        <div class="card u-8bd614df">
          <div class="u-ed59580e">
            <!-- Search field -->
            <div class="u-849b96e8">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search u-86532d8d"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
              <input class="u-3101cc31" id="denetim-search-input" placeholder="Tedarikçi, denetim no, denetçi ara..." type="text">
              
            </div>
            <!-- Select 1: Durum -->
            <div>
              <select class="chart-select u-bff1a79b" id="denetim-filter-status"><option value="Tümü">Durum: Tümü</option><option value="Tamamlandı">Tamamlandı</option><option value="Devam Ediyor">Devam Ediyor</option><option value="Planlandı">Planlandı</option><option value="Gecikmiş">Gecikmiş</option></select>
            </div>
            <!-- Select 2: Denetim Türü -->
            <div>
              <select class="chart-select u-bff1a79b" id="denetim-filter-type"><option value="Tümü">Denetim Türü: Tümü</option><option value="İç Denetim">İç Denetim</option><option value="Tedarikçi Denetimi">Tedarikçi Denetimi</option><option value="Yasal Uygunluk">Yasal Uygunluk</option><option value="Bilgi Güvenliği">Bilgi Güvenliği</option><option value="Çevre">Çevre</option><option value="İş Sağlığı ve Güvenliği">İş Sağlığı ve Güvenliği</option><option value="Kalite Yönetimi">Kalite Yönetimi</option><option value="Proses">Proses</option><option value="Ürün">Ürün</option><option value="Sosyal Uygunluk">Sosyal Uygunluk</option></select>
            </div>
            <!-- Select 3: Denetçi -->
            <div>
              <select class="chart-select u-bff1a79b" id="denetim-filter-auditor">
                <option value="Tümü">Denetçi: Tümü</option>
                <option value="Mehmet Kaya">Mehmet Kaya</option>
                <option value="Ayşe Demir">Ayşe Demir</option>
                <option value="Can Yılmaz">Can Yılmaz</option>
                <option value="Elif Aksoy">Elif Aksoy</option>
              </select>
            </div>
            <!-- Select 4: Tarih Aralığı -->
            <div>
              <select class="chart-select u-bff1a79b" id="denetim-filter-date">
                <option value="Tümü">Tarih Aralığı: Tümü</option>
                <option value="05">Mayıs 2024</option>
                <option value="06">Haziran 2024</option>
              </select>
            </div>
            <!-- Clear filters button -->
            <button class="btn u-5014b6ef" id="denetim-clear-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="refresh-cw" aria-hidden="true" class="lucide lucide-refresh-cw u-dea3b8f5"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>
              <span>Temizle</span>
            </button>
          </div>
        </div>
        <!-- Audits Table Card -->
        <div class="card u-1c488e08">
          <div class="table-container u-0fdbfc3e">
            <table class="data-table u-a6dd3bbb">
              <thead>
                <tr class="u-56c12470">
                  <th class="u-90403264">
                    Denetim No</th>
                  <th class="u-e0a14ae8">Tedarikçi
                  </th>
                  <th class="u-14088fb3">Denetim Türü
                  </th>
                  <th class="u-14088fb3">Denetçi</th>
                  <th class="u-50210aef">Planlanan
                    Tarih</th>
                  <th class="u-50210aef">Gerçekleşen
                    Tarih</th>
                  <th class="u-50210aef">Durum</th>
                  <th class="u-c69f59ee">Uygunsuzluk
                    Oranı</th>
                  <th class="u-9402cdda">Genel Skor
                  </th>
                  <th class="u-c884c4c0">İşlemler
                  </th>
                </tr>
              </thead>
              <tbody id="denetim-tbody">
                <!-- Populated dynamically via JS -->
              </tbody>
            </table>
          </div>
          <!-- Pagination Footer -->
          <div class="u-c9b60ef8">
            <span class="u-d51e9502" id="denetim-pagination-info">1 - 10 / 32
              denetim</span>
            <div style="display: flex; align-items: center; gap: 16px;">
              <div class="u-598951f6">
                <div class="u-245375e5" id="denetim-pagination-buttons">
                  <!-- Generated dynamically -->
                </div>
              </div>
              <div class="u-cf8cbca6">
                <select class="chart-select u-4e1ea914" id="denetim-limit-select">
                  <option value="10">10 / sayfa</option>
                  <option value="20">20 / sayfa</option>
                  <option value="50">50 / sayfa</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <!-- Bottom Row: Son Gerçekleştirilen Denetimler -->
        <div class="u-62675448">
          <div class="u-b4137ab2">
            <h3 class="u-7e93ee3b">Son Gerçekleştirilen Denetimler</h3>
            <a class="u-fbe756ca" href="#" id="denetim-bottom-view-all">Tümünü Gör →</a>
          </div>
          <div class="u-f908e622">
            <!-- Bottom Card 1 -->
            <div class="card u-6862100b">
              <div class="u-bcc9bfa2">
                <div>
                  <div class="u-45c8e505">DNM-2024-026</div>
                  <div class="u-f1c9e7bd">Precision
                    Tools Ltd.</div>
                </div>
                <span class="badge completed u-23db277c">Tamamlandı</span>
              </div>
              <div class="u-fdf41a2a">
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Skor</span>
                  <span class="u-1c47b7e0">
                    <span class="u-c45f47ea">91,0</span>
                  </span>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Uygunsuzluk Oranı</span>
                  <span class="u-f1c9e7bd">7,6%</span>
                </div>
              </div>
              <div class="u-e5569658">
                <span>Gerçekleşen Tarih: 21.05.2024</span>
              </div>
            </div>
            <!-- Bottom Card 2 -->
            <div class="card u-6862100b">
              <div class="u-bcc9bfa2">
                <div>
                  <div class="u-45c8e505">DNM-2024-028</div>
                  <div class="u-f1c9e7bd">Mekanik
                    Sistemler Ltd.</div>
                </div>
                <span class="badge completed u-23db277c">Tamamlandı</span>
              </div>
              <div class="u-fdf41a2a">
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Skor</span>
                  <span class="u-1c47b7e0">
                    <span class="u-c45f47ea">93,0</span>
                  </span>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Uygunsuzluk Oranı</span>
                  <span class="u-f1c9e7bd">5,3%</span>
                </div>
              </div>
              <div class="u-e5569658">
                <span>Gerçekleşen Tarih: 16.05.2024</span>
              </div>
            </div>
            <!-- Bottom Card 3 -->
            <div class="card u-6862100b">
              <div class="u-bcc9bfa2">
                <div>
                  <div class="u-45c8e505">DNM-2024-029</div>
                  <div class="u-f1c9e7bd">Tekno
                    Endüstri A.Ş.</div>
                </div>
                <span class="badge completed u-23db277c">Tamamlandı</span>
              </div>
              <div class="u-fdf41a2a">
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Skor</span>
                  <span class="u-1c47b7e0">
                    <span class="u-c45f47ea">90,0</span>
                  </span>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-efd13c55">Uygunsuzluk Oranı</span>
                  <span class="u-f1c9e7bd">8,1%</span>
                </div>
              </div>
              <div class="u-e5569658">
                <span>Gerçekleşen Tarih: 10.05.2024</span>
                <button class="btn u-a2cf2568" onclick="navigateToView('denetim-raporlari')">Raporu Görüntüle</button>
              </div>
            </div>
          </div>
        </div>
      </div>
`;
