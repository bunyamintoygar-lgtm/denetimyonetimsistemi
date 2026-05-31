// ==========================================
// VIEW MODULE: view-denetim-detay
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-detay'] = `\
<div class="view-container u-7852820b" id="view-denetim-detay" style="display: none;">
        <!-- Breadcrumb / Title Bar -->
        <div class="u-964acaa1">
          <div>
            <h2 class="u-4f1dfaf3">Denetim Detayı</h2>
            <div class="u-ffd5aaeb">
              <span class="u-9116e43c" id="dt-breadcrumb-list">Ana Sayfa</span> &gt; <span class="u-9116e43c" id="dt-breadcrumb-audits">Denetimler</span> &gt; <span class="u-9116e43c" id="dt-breadcrumb-sublist">Denetim Listesi</span> &gt; <span class="u-e92eb0de">Denetim Detayı</span>
            </div>
          </div>
          <div class="u-2be0d8fd">
            <button class="btn u-27354683" id="dt-header-back-list">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-left" aria-hidden="true" class="lucide lucide-arrow-left u-f7ed2d8f"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
              Denetim Listesine Dön
            </button>
            <button class="btn u-36c2dd9e" id="dt-header-download">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-f7ed2d8f"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              Raporu İndir
            </button>
            <button class="btn u-36baaddd" id="dt-header-edit">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit" aria-hidden="true" class="lucide lucide-edit u-f7ed2d8f"><path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"></path></svg>
              Düzenle
            </button>
          </div>
        </div>

        <!-- Key Metrics Row Card -->
        <div class="u-ed47e93f">
          <div class="u-cd98ea78">
            <div class="u-2d613498">
              <span class="u-53102242">Denetim
                No</span>
              <div class="u-e5c61e34">
                <span id="dt-top-no" class="u-adac440a">DNM-2024-032</span>
                <button class="u-53393f96" title="Kopyala"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="copy" aria-hidden="true" class="lucide lucide-copy u-9e595149"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg></button>
              </div>
            </div>
            <div class="u-2d613498">
              <span class="u-53102242">Tedarikçi</span>
              <div class="u-6b551596">
                <span id="dt-top-logo" class="u-6fbcebca">ABC</span>
                <span id="dt-top-supplier" class="u-7eb9cb66">ABC
                  Makine Ltd.</span>
              </div>
            </div>
            <div class="u-2d613498">
              <span class="u-53102242">Denetim
                Türü</span>
              <span id="dt-top-type" class="u-f9c9414f">Süreç
                Denetimi</span>
            </div>
            <div class="u-2d613498">
              <span class="u-53102242">Durum</span>
              <span id="dt-top-status" class="u-6b822a55">Tamamlandı</span>
            </div>
            <div class="u-2d613498">
              <span class="u-53102242">Denetim
                Tarihi</span>
              <span id="dt-top-date" class="u-4be91b02">02.05.2024</span>
            </div>
            <div>
              <span class="u-53102242">Genel
                Skor</span>
              <span id="dt-top-score" class="u-34cce5e8">92,0</span>
            </div>
          </div>
        </div>

        <!-- Middle Info Grid -->
        <div class="u-9255e347">
          <!-- 1. Genel Bilgiler Card -->
          <div class="u-8898895f">
            <h3 class="u-315b54b5">
              <span class="u-1bc3f636"></span>
              Genel Bilgiler
            </h3>
            <div class="u-66589c74">
              <div class="u-38d71a4f"><span class="u-005a06c4">Denetim Türü</span><span id="dt-info-type" class="u-2ee657ef">Süreç Denetimi</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Planlanan Tarih</span><span id="dt-info-plan-date" class="u-2ee657ef">02.05.2024</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Gerçekleşen Tarih</span><span id="dt-info-act-date" class="u-2ee657ef">03.05.2024</span></div>
              <div class="u-86c88aee"><span class="u-005a06c4">Denetçi</span>
                <div class="u-e5c61e34">
                  <div id="dt-info-auditor-avatar" class="u-0090d6e7">
                    MK</div><span id="dt-info-auditor" class="u-2ee657ef">Mehmet Kaya</span>
                </div>
              </div>
              <div class="u-86c88aee"><span class="u-005a06c4">Tedarikçi Yetkilisi</span>
                <div class="u-e5c61e34">
                  <div id="dt-info-supplier-avatar" class="u-03975164">
                    AD</div><span id="dt-info-supplier-auth" class="u-2ee657ef">Ayşe Demir</span>
                </div>
              </div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Denetim Yeri</span><span id="dt-info-location" class="u-2ee657ef">ABC Makine Ltd. - Üretim Tesisi</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Uygunsuzluk Oranı</span><span id="dt-info-nc-rate" class="u-8ec19ef4">6,4%</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Genel Skor</span><span id="dt-info-score" class="u-4893870f">92,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Oluşturulma Tarihi</span><span id="dt-info-created-at" class="u-2ee657ef">25.04.2024 10:30</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Son Güncelleme</span><span id="dt-info-updated-at" class="u-2ee657ef">03.05.2024 16:45</span></div>
            </div>
          </div>

          <!-- 2. Kriter Bazlı Skorlar Card -->
          <div class="u-8898895f">
            <h3 class="u-315b54b5">
              <span class="u-1bc3f636"></span>
              Kriter Bazlı Skorlar
            </h3>
            <div class="u-daa21a97">
              <div class="u-38d71a4f"><span class="u-005a06c4">Kalite Yönetim Sistemi</span><span class="u-31f48229">95,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Üretim Süreçleri</span><span class="u-31f48229">90,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">İş Sağlığı ve Güvenliği</span><span class="u-31f48229">90,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Çevre Yönetimi</span><span class="u-31f48229">95,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Tedarik Zinciri ve Lojistik</span><span class="u-7ff88ad6">88,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Dokümantasyon &amp; Kayıtlar</span><span class="u-31f48229">92,0</span></div>
              <div class="u-38d71a4f"><span class="u-005a06c4">Sürekli İyileştirme</span><span class="u-31f48229">95,0</span></div>
            </div>
          </div>

          <!-- 3. Zaman Çizelgesi Card -->
          <div class="u-8898895f">
            <h3 class="u-315b54b5">
              <span class="u-1bc3f636"></span>
              Zaman Çizelgesi
            </h3>
            <div class="u-6e0c3e25">
              <!-- Timeline Line -->
              <div class="u-6e35032d">
              </div>

              <div class="u-c22bf073">
                <div class="u-9933c019">
                </div>
                <div>
                  <div class="u-9be8e022">Denetim Planlandı</div>
                  <div class="u-9ca99277">25.04.2024 10:30</div>
                </div>
              </div>

              <div class="u-c22bf073">
                <div class="u-9933c019">
                </div>
                <div>
                  <div class="u-9be8e022">Denetim Başladı</div>
                  <div class="u-9ca99277">02.05.2024 09:00</div>
                </div>
              </div>

              <div class="u-c22bf073">
                <div class="u-9933c019">
                </div>
                <div>
                  <div class="u-9be8e022">Denetim Tamamlandı</div>
                  <div class="u-9ca99277">03.05.2024 16:30</div>
                </div>
              </div>

              <div class="u-c22bf073">
                <div class="u-9933c019">
                </div>
                <div>
                  <div class="u-9be8e022">Rapor Hazırlandı</div>
                  <div class="u-9ca99277">03.05.2024 17:15</div>
                </div>
              </div>

              <div class="u-c22bf073">
                <div class="u-b0e15a9f">
                </div>
                <div>
                  <div class="u-9be8e022">Yönetici Onayı</div>
                  <div class="u-9ca99277">04.05.2024 11:20</div>
                </div>
              </div>

              <div class="u-c22bf073">
                <div class="u-b0e15a9f">
                </div>
                <div>
                  <div class="u-9be8e022">Denetim Kapatıldı</div>
                  <div class="u-9ca99277">04.05.2024 11:20</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Grid Section (Bulgular left, Ekler/Notlar right) -->
        <div class="u-2c0cda49">
          <!-- Left Column: Denetim Bulguları -->
          <div class="u-8898895f">
            <h3 class="u-315b54b5">
              <span class="u-1bc3f636"></span>
              Denetim Bulguları
            </h3>

            <!-- Summary Boxes Row -->
            <div class="u-5afeeeec">
              <!-- Card 1: Toplam Soru -->
              <div class="u-9abc8851">
                <span class="u-4df6af6f">Toplam Soru</span>
                <span class="u-c03baeb6">50</span>
              </div>
              <!-- Card 2: Uygun -->
              <div class="u-022763c1">
                <div class="u-b7f07b1f">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="check" aria-hidden="true" class="lucide lucide-check u-9e595149"><path d="M20 6 9 17l-5-5"></path></svg>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-39ec21cf">Uygun</span>
                  <span class="u-680d5b3d">46 (%92,0)</span>
                </div>
              </div>
              <!-- Card 3: Kısmen Uygun -->
              <div class="u-ba0e3e32">
                <div class="u-21acb95d">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clock" aria-hidden="true" class="lucide lucide-clock u-9e595149"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-c9e7ae21">Kısmen Uygun</span>
                  <span class="u-abd25fea">1 (%2,0)</span>
                </div>
              </div>
              <!-- Card 4: Uygun Değil -->
              <div class="u-dfa5c7b5">
                <div class="u-a336bf22">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x u-9e595149"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </div>
                <div class="u-ad67f16e">
                  <span class="u-88628021">Uygun Değil</span>
                  <span class="u-8ba89667">3 (%6,0)</span>
                </div>
              </div>
            </div>

            <!-- Findings Table -->
            <div class="u-dba6f19e">
              <table class="u-22fcebc8">
                <thead>
                  <tr class="u-e78f8a48">
                    <th class="u-4317ea9d">Soru No</th>
                    <th class="u-e0fea62d">Soru / Kriter</th>
                    <th class="u-e0fea62d">Kriter</th>
                    <th class="u-1d1555b9">Cevap</th>
                    <th class="u-e0fea62d">Açıklama</th>
                    <th class="u-7708f671">Skor</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="u-8699dafe">
                    <td class="u-e4fb1692">1.1.1</td>
                    <td class="u-d717a438">Kalite politikası dokümante edilmiş
                      mi?</td>
                    <td class="u-542466c9">Kalite Yönetim Sistemi</td>
                    <td class="u-e0fea62d"><span class="u-a09c59ab">Uygun</span>
                    </td>
                    <td class="u-44d891d7">Kalite politikası dokümante
                      edilmiş ve paydaşlarla paylaşılmış.</td>
                    <td class="u-938a9094"><span class="u-1b7360e1">100</span>
                    </td>
                  </tr>
                  <tr class="u-8699dafe">
                    <td class="u-e4fb1692">1.1.2</td>
                    <td class="u-d717a438">Kalite hedefleri belirlenmiş ve
                      takip ediliyor mu?</td>
                    <td class="u-542466c9">Kalite Yönetim Sistemi</td>
                    <td class="u-e0fea62d"><span class="u-a09c59ab">Uygun</span>
                    </td>
                    <td class="u-44d891d7">Hedefler belirlenmiş ve düzenli
                      olarak gözden geçiriliyor.</td>
                    <td class="u-938a9094"><span class="u-1b7360e1">100</span>
                    </td>
                  </tr>
                  <tr class="u-8699dafe">
                    <td class="u-e4fb1692">1.1.3</td>
                    <td class="u-d717a438">İç tetkik faaliyetleri düzenli
                      olarak gerçekleştiriliyor mu?</td>
                    <td class="u-542466c9">Kalite Yönetim Sistemi</td>
                    <td class="u-e0fea62d"><span class="u-975edac3">Kısmen
                        Uygun</span></td>
                    <td class="u-44d891d7">İç tetkikler yapılıyor ancak
                      kayıtların bazıları eksik.</td>
                    <td class="u-938a9094"><span class="u-7bb5925f">50</span>
                    </td>
                  </tr>
                  <tr class="u-8699dafe">
                    <td class="u-e4fb1692">1.1.4</td>
                    <td class="u-d717a438">Düzeltici faaliyetler etkin bir
                      şekilde yürütülüyor mu?</td>
                    <td class="u-542466c9">Kalite Yönetim Sistemi</td>
                    <td class="u-e0fea62d"><span class="u-984137ea">Uygun
                        Değil</span></td>
                    <td class="u-44d891d7">Düzeltici faaliyetlerin takibi
                      yetersiz.</td>
                    <td class="u-938a9094"><span class="u-b40f1c76">0</span>
                    </td>
                  </tr>
                  <tr class="u-8699dafe">
                    <td class="u-e4fb1692">1.2.1</td>
                    <td class="u-d717a438">Üretim süreçleri tanımlanmış ve
                      dokümante edilmiş mi?</td>
                    <td class="u-542466c9">Üretim Süreçleri</td>
                    <td class="u-e0fea62d"><span class="u-a09c59ab">Uygun</span>
                    </td>
                    <td class="u-44d891d7">Tüm üretim süreçleri dokümante
                      edilmiş.</td>
                    <td class="u-938a9094"><span class="u-1b7360e1">100</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- View All Findings Button -->
            <button class="btn btn-secondary u-da8ed0d8" onclick="navigateToView('denetim-raporlari')">
              Tüm Bulguları Görüntüle
            </button>
          </div>

          <!-- Right Column: Ekler & Notlar -->
          <div class="u-35800ffb">
            <!-- Ekler Card -->
            <div class="u-8898895f">
              <h3 class="u-315b54b5">
                <span class="u-1bc3f636"></span>
                Ekler
              </h3>
              <div class="u-20487c5a">
                <!-- File 1: PDF -->
                <div class="u-4a2e03b4">
                  <div class="u-535013e8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text u-e6838a0f"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                    <div class="u-ad67f16e">
                      <span class="u-20df9970">denetim_raporu.pdf</span>
                      <span class="u-13152744">PDF • 1.2 MB</span>
                    </div>
                  </div>
                  <button class="u-9f30b13b"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-9e595149"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                </div>
                <!-- File 2: Excel -->
                <div class="u-4a2e03b4">
                  <div class="u-535013e8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-spreadsheet" aria-hidden="true" class="lucide lucide-file-spreadsheet u-3d2bc7be"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M8 13h2"></path><path d="M14 13h2"></path><path d="M8 17h2"></path><path d="M14 17h2"></path></svg>
                    <div class="u-ad67f16e">
                      <span class="u-20df9970">bulgular_listesi.xlsx</span>
                      <span class="u-13152744">XLSX • 450 KB</span>
                    </div>
                  </div>
                  <button class="u-9f30b13b"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-9e595149"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                </div>
                <!-- File 3: Photos ZIP -->
                <div class="u-4a2e03b4">
                  <div class="u-535013e8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="archive" aria-hidden="true" class="lucide lucide-archive u-9c8926ab"><rect width="20" height="5" x="2" y="3" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="M10 12h4"></path></svg>
                    <div class="u-ad67f16e">
                      <span class="u-20df9970">fotograflar.zip</span>
                      <span class="u-13152744">ZIP • 8.7 MB</span>
                    </div>
                  </div>
                  <button class="u-9f30b13b"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download u-9e595149"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                </div>
              </div>
            </div>

            <!-- Notlar Card -->
            <div class="u-8898895f">
              <h3 class="u-315b54b5">
                <span class="u-1bc3f636"></span>
                Notlar
              </h3>
              <div class="u-7d076c51">
                Genel olarak iyi bir performans sergilenmiştir. Tespit edilen uygunsuzlukların belirtilen tarihe kadar
                kapatılması beklenmektedir.
                <div class="u-21129544">
                  Mehmet Kaya - 03.05.2024 17:20</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="u-ae84ed7b">
          <button class="btn btn-secondary u-79059f54" id="dt-footer-back">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-left" aria-hidden="true" class="lucide lucide-arrow-left u-9e595149"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
            Geri
          </button>
          <button class="btn btn-primary u-c87dd2ac" id="dt-footer-list">
            Denetim Listesine Dön
          </button>
        </div>
      </div>
`;
