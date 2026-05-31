// ==========================================
// VIEW MODULE: view-denetim-raporu
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-denetim-raporu'] = `\
<div class="view-container u-077af8cd is-padding-24px-32px-overflow-y-077af8" id="view-denetim-raporu">
        <!-- Local Styles for Denetim Raporu Tabs -->


        <!-- Breadcrumb & Top Action Buttons -->
        <div class="u-86c8e523">
          <div class="breadcrumb u-55c2fe0d">
            <span>Ana Sayfa</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span data-i18n="menu_audits">Denetimler</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span>Denetim Raporları</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc"><path d="m9 18 6-6-6-6"></path></svg>
            <span>DNM-2024-032</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right u-7ae11ffc is-display-none-9c7663" id="rapor-breadcrumb-sep"><path d="m9 18 6-6-6-6"></path></svg>
            <span class="u-a9d0da98 is-display-none-9c7663" id="rapor-breadcrumb-active-tab"></span>
          </div>
          <div class="u-598951f6" id="rapor-top-actions-wrapper">
            <!-- Populated dynamically via JS -->
            <button class="btn u-a29c4475" onclick="alert('Rapor düzenleme paneli açılıyor...')">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-3" aria-hidden="true" class="lucide lucide-edit-3 u-e7495836"><path d="M13 21h8"></path><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg>
              <span class="u-93d1d394">Düzenle</span>
            </button>
            <button class="btn u-a29c4475" onclick="alert('PDF Raporu hazırlanıyor...')">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text u-9b853301"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
              <span class="u-93d1d394">PDF İndir</span>
            </button>
            <button class="btn u-a29c4475" onclick="alert('Excel Raporu hazırlanıyor...')">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-spreadsheet" aria-hidden="true" class="lucide lucide-file-spreadsheet u-b047725b"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M8 13h2"></path><path d="M14 13h2"></path><path d="M8 17h2"></path><path d="M14 17h2"></path></svg>
              <span class="u-93d1d394">Excel İndir</span>
            </button>
            <button class="btn u-6b00d57f">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-horizontal" aria-hidden="true" class="lucide lucide-more-horizontal u-bac15954"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
            </button>
          </div>
        </div>

        <!-- Top Info Block: Rapor Bilgileri, Detaylar, Genel Sonuç -->
        <div class="card u-36eaa3c8">
          <!-- Column 1: Rapor Bilgileri -->
          <div class="u-b8091fd5">
            <h3 class="u-d0e1b19c">Rapor Bilgileri</h3>
            <div class="u-bb54950c">
              <div class="u-8633717e">
                <span class="u-16a73ae7">Rapor No</span>
                <span class="u-f0b55ead">DNM-2024-032</span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Denetçi</span>
                <span class="u-bb2dbd58">
                  <div class="u-c2bc0010"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="user" aria-hidden="true" class="lucide lucide-user u-7ae11ffc"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
                  Mehmet Kaya
                </span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Tedarikçi</span>
                <span class="u-bb2dbd58">
                  <div class="u-55f26c0e">
                    <img class="u-231c1e5f" src="data:image/svg+xml;utf8,&lt;svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'&gt;&lt;circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/&gt;&lt;circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/&gt;&lt;text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'&gt;ABC&lt;/text&gt;&lt;/svg&gt;">
                  </div>
                  ABC Makine Ltd.
                </span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Denetim Türü</span>
                <span class="u-d3a64c9d">Süreç Denetimi</span>
              </div>
            </div>
          </div>
          <!-- Column 2: Rapor Detayları -->
          <div class="u-4c977277">
            <div class="u-bb54950c">
              <div class="u-8633717e">
                <span class="u-16a73ae7">Denetim Tarihi</span>
                <span class="u-fed06023">02.05.2024 - 03.05.2024</span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Rapor Tarihi</span>
                <span class="u-fed06023">05.05.2024</span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Plan No</span>
                <span class="u-6d42a258">PLN-2024-024</span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Plan Adı</span>
                <span class="u-fed06023">2024 Yıllık Süreç Denetim Planı</span>
              </div>
              <div class="u-8633717e">
                <span class="u-16a73ae7">Kapsam</span>
                <span class="u-fed06023">Üretim süreçleri, kalite kontrol, sevkiyat</span>
              </div>
            </div>
          </div>
          <!-- Column 3: Genel Sonuç -->
          <div class="u-20487c5a">
            <h3 class="u-66d1acb3">Genel Sonuç</h3>
            <div class="u-1ff84cf3">
              <!-- Circle Chart -->
              <div class="u-085c4866">
                <canvas class="u-88a4a29d" id="rapor-gauge-canvas"></canvas>
                <div class="u-6bc7c87c">
                  <span class="u-635fd628">92,0</span>
                  <span class="u-55d9ada8">Puan</span>
                </div>
                <div class="u-270dde86">Başarılı</div>
              </div>
              <!-- Legends -->
              <div class="u-31cb91ff">
                <div class="u-6659e213">
                  <span class="u-3a53e61d"><span class="u-cedb1f30"></span>Mükemmel (90-100)</span>
                  <span class="u-8f4eeb8b">92,0</span>
                </div>
                <div class="u-6659e213">
                  <span class="u-3a53e61d"><span class="u-ee3f75ba"></span>İyi (70-89)</span>
                  <span class="u-b264f32c">-</span>
                </div>
                <div class="u-6659e213">
                  <span class="u-3a53e61d"><span class="u-8bfece81"></span>Orta (50-69)</span>
                  <span class="u-b264f32c">-</span>
                </div>
                <div class="u-6659e213">
                  <span class="u-3a53e61d"><span class="u-2cfc3541"></span>Zayıf (0-49)</span>
                  <span class="u-b264f32c">-</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Sub-Tabs -->
        <div class="u-f0c96043" id="rapor-navigation-tabs">
          <a class="tab-link active u-4cf56396" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('ozet', this)">Genel Özet</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('kriter', this)">Kriter Performansları</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('uygunsuzluk', this)">Uygunsuzluklar</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('gozlem', this)">Gözlemler</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('iyi-uygulama', this)">İyi Uygulamalar</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('duzeltici-faaliyet', this)">Düzeltici
            Faaliyetler</a>
          <a class="tab-link u-59f7ad88" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('ekler', this)">Ekler</a>
        </div>

        <!-- TAB CONTENT PANELS -->
        <div class="rapor-tab-content-wrapper">

          <!-- 1. GENEL ÖZET PANEL -->
          <div id="rapor-tab-pane-ozet" class="rapor-tab-pane active-pane">
            <!-- Middle Grid Section (3 Columns: Criteria table, Non-conformance donut, Status & result) -->
            <div class="u-39770860">
              <!-- Column 1: Kriter Performans Özeti -->
              <div class="card u-424c17bb">
                <h3 class="u-ed60b3b3">Kriter Performans Özeti</h3>
                <div class="u-89a1df4b">
                  <table class="u-fdf2fb9e">
                    <thead>
                      <tr class="u-4618540a">
                        <th class="u-3e9b1be8">Kriter</th>
                        <th class="u-3e3a70f2">Ağırlık (%)</th>
                        <th class="u-9771b5a8">Başarı Dağılımı</th>
                        <th class="u-3e3a70f2">Puan</th>
                        <th class="u-8c41411b">Ağırlıklı Puan</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-2dc3e2de"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="shield" aria-hidden="true" class="lucide lucide-shield u-559ebdf7"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg></div>
                          Kalite
                        </td>
                        <td class="u-59f69268">25</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-ad83ad29"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">96,0</td>
                        <td class="u-fe7efb29">24,0</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-c4c0b63b"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="truck" aria-hidden="true" class="lucide lucide-truck u-559ebdf7"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle></svg></div>
                          Teslimat
                        </td>
                        <td class="u-59f69268">20</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-be548d5e"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">94,0</td>
                        <td class="u-fe7efb29">18,8</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-98322d58"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="dollar-sign" aria-hidden="true" class="lucide lucide-dollar-sign u-559ebdf7"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg></div>
                          Fiyat
                        </td>
                        <td class="u-59f69268">15</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-34029531"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">92,0</td>
                        <td class="u-fe7efb29">13,8</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-4b05c9cd"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="handshake" aria-hidden="true" class="lucide lucide-handshake u-559ebdf7"><path d="m11 17 2 2a1 1 0 1 0 3-3"></path><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path><path d="m21 3 1 11h-2"></path><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path><path d="M3 4h8"></path></svg></div>
                          Hizmet
                        </td>
                        <td class="u-59f69268">15</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-1f0790a6"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">95,0</td>
                        <td class="u-fe7efb29">14,3</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-e8dba42d"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="folder" aria-hidden="true" class="lucide lucide-folder u-559ebdf7"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"></path></svg></div>
                          Dokümantasyon
                        </td>
                        <td class="u-59f69268">10</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-339d8bdc"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">90,0</td>
                        <td class="u-fe7efb29">9,0</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-c3c546d7"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="wrench" aria-hidden="true" class="lucide lucide-wrench u-559ebdf7"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg></div>
                          Teknik Yeterlilik
                        </td>
                        <td class="u-59f69268">5</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-0ee57bf8"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">92,0</td>
                        <td class="u-fe7efb29">4,6</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-accd7084"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="message-circle" aria-hidden="true" class="lucide lucide-message-circle u-559ebdf7"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"></path></svg></div>
                          İletişim
                        </td>
                        <td class="u-59f69268">5</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-a73f7ee2"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">94,0</td>
                        <td class="u-fe7efb29">4,7</td>
                      </tr>
                      <tr class="u-d13a2b2b">
                        <td class="u-f24ab367">
                          <div class="u-8cc51481"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="leaf" aria-hidden="true" class="lucide lucide-leaf u-559ebdf7"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg></div>
                          Sürdürülebilirlik
                        </td>
                        <td class="u-59f69268">5</td>
                        <td>
                          <div class="u-6330e63f">
                            <div class="u-32980d1a"></div>
                          </div>
                        </td>
                        <td class="u-935aa74d">88,0</td>
                        <td class="u-fe7efb29">4,4</td>
                      </tr>
                      <!-- Total row -->
                      <tr class="u-c2b323ff">
                        <td class="u-9109fd29">Toplam</td>
                        <td class="u-7023da70">100</td>
                        <td></td>
                        <td></td>
                        <td class="u-d3a37451">93,6</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <!-- Column 2: Uygunsuzluk Dağılımı -->
              <div class="card u-92fd9a0e">
                <h3 class="u-07f2a86a">Uygunsuzluk Dağılımı</h3>
                <div class="u-7299cbfb">
                  <!-- Circle Chart on the Left -->
                  <div class="u-cd981c54">
                    <canvas class="u-88a4a29d" id="rapor-nc-doughnut"></canvas>
                    <div class="u-93cac262">
                      <span class="u-157539a1">6</span>
                      <span class="u-6a35d083">Toplam</span>
                    </div>
                  </div>
                  <!-- Legends on the Right -->
                  <div class="u-153d93e1">
                    <div class="u-7da9cd8e">
                      <span class="u-67840430"><span class="u-7b281dff"></span>Majör</span>
                      <span class="u-f0b55ead">1 <span class="u-61ba7763">(%16,7)</span></span>
                    </div>
                    <div class="u-7da9cd8e">
                      <span class="u-67840430"><span class="u-94657023"></span>Minör</span>
                      <span class="u-f0b55ead">3 <span class="u-61ba7763">(%50,0)</span></span>
                    </div>
                    <div class="u-7da9cd8e">
                      <span class="u-67840430"><span class="u-6ea9e4dc"></span>Gözlem</span>
                      <span class="u-f0b55ead">2 <span class="u-61ba7763">(%33,3)</span></span>
                    </div>
                  </div>
                </div>
              </div>
              <!-- Column 3: Sonuç ve Durum -->
              <div class="card u-92fd9a0e">
                <h3 class="u-07f2a86a">Sonuç ve Durum</h3>
                <div class="u-f9e19baf">
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Genel Sonuç</span>
                    <span class="u-9ddfd221">Başarılı</span>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Rapor Durumu</span>
                    <span class="u-9ddfd221">Onaylandı</span>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Onaylayan</span>
                    <span class="u-f0b55ead">Ahmet Yılmaz</span>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Onay Tarihi</span>
                    <span class="u-fed06023">05.05.2024</span>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Sonraki Denetim Tarihi</span>
                    <span class="u-fed06023">02.11.2024</span>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Takip Gereken Uygunsuzluk</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle u-139f23f4"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                  </div>
                  <div class="u-88878960">
                    <span class="u-16a73ae7">Tamamlanan Düzeltici Faaliyet</span>
                    <span class="u-0594cd2c">2/4</span>
                  </div>
                </div>
              </div>
            </div> <!-- End of Middle Grid (Criteria table & NC Donut & Status) -->

            <!-- Bottom Row 1: 3-column Layout (Uygunsuzluk Özeti, Denetim Fotoğrafları, Genel Değerlendirme) -->
            <div class="u-7f9d72e2">
              <!-- Card 1: Uygunsuzluk Özeti -->
              <div class="card u-37200321">
                <h3 class="u-8fb28088">Uygunsuzluk Özeti</h3>
                <table class="u-6c076241">
                  <thead>
                    <tr class="u-56a0fcff">
                      <th class="u-4259f35a">Tip</th>
                      <th class="u-a63ddc18">Adet</th>
                      <th class="u-025b3385">Açıklama</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="u-b83f4dad">
                      <td class="u-b999543c">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle u-9c48c175"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                        <span>Majör</span>
                      </td>
                      <td class="u-3da05c86">1</td>
                      <td class="u-07ec6aaf">Kalite kayıtlarının eksik tutulması</td>
                    </tr>
                    <tr class="u-c8cf31ad">
                      <td class="u-030f9fe8">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="help-circle" aria-hidden="true" class="lucide lucide-help-circle u-f9131cdb"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
                        <span>Minör</span>
                      </td>
                      <td class="u-3da05c86">3</td>
                      <td class="u-197f4725">İş güvenliği işaretlemelerinin yetersiz olması, ekipman bakım kayıtlarının
                        güncel olmaması, eğitim kayıtlarının eksikliği</td>
                    </tr>
                    <tr class="u-c8cf31ad">
                      <td class="u-720fd984">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info u-37bb3ca1"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                        <span>Gözlem</span>
                      </td>
                      <td class="u-3da05c86">2</td>
                      <td class="u-197f4725">Depo düzeninin iyileştirilebileceği, iletişim kanallarının daha etkin
                        kullanılabileceği</td>
                    </tr>
                    <tr class="u-6828c1ab">
                      <td class="u-39d2c267">Toplam</td>
                      <td class="u-89b7beb8">6</td>
                      <td class="u-3be1c5a3"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <!-- Card 2: Denetim Fotoğrafları -->
              <div class="card u-be5eb213">
                <div>
                  <h3 class="u-dab1e91c">Denetim Fotoğrafları</h3>
                  <div class="u-ca9d2016">
                    <!-- Photo 1 -->
                    <div class="u-4b953fdd">
                      <img class="u-c3795dcc" src="data:image/webp;base64,UklGRiQAAABXRUJQVlA4TBAAAAAvAAAAECcQERGIiPj/AQA=">
                    </div>
                    <!-- Photo 2 -->
                    <div class="u-4b953fdd">
                      <img class="u-aabb8b32" src="data:image/webp;base64,UklGRiQAAABXRUJQVlA4TBAAAAAvAAAAECcQERGIiPj/AQA=">
                    </div>
                    <!-- Photo 3 -->
                    <div class="u-4b953fdd">
                      <img class="u-48754a61" src="data:image/webp;base64,UklGRiQAAABXRUJQVlA4TBAAAAAvAAAAECcQERGIiPj/AQA=">
                    </div>
                    <!-- Photo 4 +Overlay -->
                    <div class="u-f63da6c6" onclick="alert('Denetim resim galerisi açılıyor (Toplam 12 görsel)...')">
                      <img class="u-4631191a" src="data:image/webp;base64,UklGRiQAAABXRUJQVlA4TBAAAAAvAAAAECcQERGIiPj/AQA=">
                      <div class="u-3feb3e51">+8 Daha fazla</div>
                    </div>
                  </div>
                </div>
                <p class="u-f493e0f2">* Görseller saha denetim tarihi (02.05.2024) esnasında proses denetçisi tarafından
                  kayıt altına alınmıştır.</p>
              </div>
              <!-- Card 3: Genel Değerlendirme -->
              <div class="card u-37200321">
                <h3 class="u-8fb28088">Genel Değerlendirme</h3>
                <div class="u-013916b3">
                  <p class="u-1c244e6b">ABC Makine Ltd. yapılan denetim sonucunda genel olarak başarılı bir performans
                    göstermiştir. Kalite, teslimat ve hizmet kriterlerinde güçlü bir yapı mevcuttur.</p>
                  <p class="u-1c244e6b">Tespit edilen uygunsuzlukların belirtilen sürelerde giderilmesi ve düzeltici
                    faaliyetlerin etkinliği takip edilmelidir.</p>
                </div>
              </div>
            </div>
            <!-- Bottom Row 2: Full Width Düzeltici Faaliyet Takibi (CAPA) -->
            <div class="card u-772460dc">
              <div class="u-eacd6f8b">
                <h3 class="u-8e549294">Düzeltici Faaliyet Takibi</h3>
                <a class="btn-capa-redirect u-6ab36055" href="#" onclick="event.preventDefault(); switchDenetimRaporuTab('duzeltici-faaliyet', document.querySelector('#rapor-navigation-tabs a:nth-child(6)'))">
                  <span>Tüm Düzeltici Faaliyetler</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right u-dea3b8f5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
              <div class="u-89a1df4b">
                <table class="u-e8bea533">
                  <thead>
                    <tr class="u-c259f1a7">
                      <th class="u-4f199f56">Uygunsuzluk</th>
                      <th class="u-2e4a6af8">Düzeltici Faaliyet</th>
                      <th class="u-42300418">Sorumlu</th>
                      <th class="u-0c54e4e7">Hedef Tarih</th>
                      <th class="u-8dfab9ca">Durum</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="u-8699dafe">
                      <td class="u-42667b5b">Kalite kayıtlarının eksik tutulması</td>
                      <td class="u-d9333768">Tüm süreçlere ait kalite kayıtlarının dijital ortamda arşivlenmesi</td>
                      <td class="u-5af0befc">İlker Demir</td>
                      <td class="u-1579419a">20.05.2024</td>
                      <td class="u-21bab01b"><span class="badge completed u-4f82e1ca">Tamamlandı</span></td>
                    </tr>
                    <tr class="u-8699dafe">
                      <td class="u-42667b5b">İş güvenliği işaretlemelerinin yetersiz olması</td>
                      <td class="u-d9333768">Tüm alanlarda iş güvenliği işaretlemeleri tamamlanacak</td>
                      <td class="u-5af0befc">Elif Aksoy</td>
                      <td class="u-1579419a">25.05.2024</td>
                      <td class="u-21bab01b"><span class="badge low u-4f82e1ca">Devam Ediyor</span></td>
                    </tr>
                    <tr class="u-8699dafe">
                      <td class="u-42667b5b">Ekipman bakım kayıtlarının güncel olmaması</td>
                      <td class="u-d9333768">Periyodik bakım planı oluşturulacak ve kayıt sistemi güncellenecek</td>
                      <td class="u-5af0befc">Can Yılmaz</td>
                      <td class="u-1579419a">30.05.2024</td>
                      <td class="u-21bab01b"><span class="badge passive u-4f82e1ca">Gecikti</span></td>
                    </tr>
                    <tr class="u-0e3f2067">
                      <td class="u-42667b5b">Eğitim kayıtlarının eksikliği</td>
                      <td class="u-d9333768">Çalışan eğitim kayıtları tamamlanacak</td>
                      <td class="u-5af0befc">Fatma Şahin</td>
                      <td class="u-1579419a">30.05.2024</td>
                      <td class="u-21bab01b"><span class="badge low u-4f82e1ca">Devam Ediyor</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div> <!-- END OF GENEL ÖZET PANEL -->

          <!-- 2. KRİTER PERFORMANSLARI PANEL -->
          <div id="rapor-tab-pane-kriter" class="rapor-tab-pane">
            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">Kriter Performansları</div>
            </div>
            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Kriter</th>
                    <th>Ağırlık (%)</th>
                    <th>Açıklama</th>
                    <th>Puan</th>
                    <th>Ağırlıklı Puan</th>
                    <th>Performans Seviyesi</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td class="is-font-weight-600-93d1d3">Kalite</td>
                    <td>25%</td>
                    <td>Kalite kayıtlarının eksik tutulması</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-96-cc1923"></div>
                        </div>
                        <span class="rapor-progress-val">96,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">24,0</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-10b981-font-weight-700-5f7b3e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-14px-height-14px-dea3b8"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> ↑</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td class="is-font-weight-600-93d1d3">Teslimat</td>
                    <td>20%</td>
                    <td>İş güvenliği işaretlemelerinin yetersiz olması</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-94-58e51a"></div>
                        </div>
                        <span class="rapor-progress-val">94,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">18,8</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-10b981-font-weight-700-5f7b3e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-14px-height-14px-dea3b8"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> ↑</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td class="is-font-weight-600-93d1d3">Fiyat</td>
                    <td>15%</td>
                    <td>Ekipman bakım kayıtlarının güncel olmaması</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-92-16c35f"></div>
                        </div>
                        <span class="rapor-progress-val">92,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">13,8</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-64748b-font-weight-700-9bb3c0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="minus" aria-hidden="true" class="lucide lucide-minus is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path></svg> -</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td class="is-font-weight-600-93d1d3">Hizmet</td>
                    <td>15%</td>
                    <td>Proje teslimlerinin belirtilen süre içinde yapılması</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-95-e6c7d2"></div>
                        </div>
                        <span class="rapor-progress-val">95,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">14,3</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-10b981-font-weight-700-5f7b3e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-14px-height-14px-dea3b8"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> ↑</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td class="is-font-weight-600-93d1d3">Dokümantasyon</td>
                    <td>10%</td>
                    <td>Dokümanların güncel ve erişilebilir tutulması</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-90-387740"></div>
                        </div>
                        <span class="rapor-progress-val">90,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">9,0</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-64748b-font-weight-700-9bb3c0"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="minus" aria-hidden="true" class="lucide lucide-minus is-width-14px-height-14px-dea3b8"><path d="M5 12h14"></path></svg> -</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">6</td>
                    <td class="is-font-weight-600-93d1d3">Teknik Yeterlilik</td>
                    <td>5%</td>
                    <td>Ekip personelinin teknik yeterliliği</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-92-16c35f"></div>
                        </div>
                        <span class="rapor-progress-val">92,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">4,6</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-10b981-font-weight-700-5f7b3e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-14px-height-14px-dea3b8"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> ↑</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">7</td>
                    <td class="is-font-weight-600-93d1d3">İletişim</td>
                    <td>5%</td>
                    <td>İletişim süreçlerinin etkin yürütülmesi</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill green is-width-94-58e51a"></div>
                        </div>
                        <span class="rapor-progress-val">94,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">4,7</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td><span class="is-color-10b981-font-weight-700-5f7b3e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-14px-height-14px-dea3b8"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg> ↑</span></td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">8</td>
                    <td class="is-font-weight-600-93d1d3">Sürdürülebilirlik</td>
                    <td>5%</td>
                    <td>Çevresel etkilerin yönetimi ve sürdürülebilirlik</td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill blue is-width-88-432a4d"></div>
                        </div>
                        <span class="rapor-progress-val">88,0</span>
                      </div>
                    </td>
                    <td class="is-font-weight-700-47e5cc">4,4</td>
                    <td><span class="rapor-badge bg-blue">İyi</span></td>
                    <td><span class="is-color-ef4444-font-weight-700-4ae386"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down is-width-14px-height-14px-dea3b8"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg> ↓</span></td>
                  </tr>
                  <!-- Total row -->
                  <tr class="is-background-bg-hover-font-weigh-c94a56">
                    <td></td>
                    <td>Toplam</td>
                    <td>100%</td>
                    <td>-</td>
                    <td>-</td>
                    <td>92,0</td>
                    <td><span class="rapor-badge bg-green">Mükemmel</span></td>
                    <td>-</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Charts Block -->
            <div class="rapor-charts-row">
              <!-- Chart 1: Kriter Performans Dağılımı -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Kriter Performans Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="kriter-perf-dist-canvas"></canvas>
                  <div class="rapor-chart-center-overlay">
                    <span class="rapor-chart-center-val">8</span>
                    <span class="rapor-chart-center-lbl">Kriter</span>
                  </div>
                </div>
              </div>
              <!-- Chart 2: Kriterlere Göre Ağırlıklı Puan -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Kriterlere Göre Ağırlıklı Puan</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="kriter-weighted-score-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 3: En Düşük Puanlı Kriterler -->
              <div class="rapor-chart-card is-height-280px-justify-content-f-81c008">
                <div class="rapor-chart-title">En Düşük Puanlı Kriterler</div>
                <div class="rapor-flex-bottom-list is-margin-top-10px-8ced3a">
                  <div class="rapor-bottom-list-item">
                    <div class="rapor-bottom-list-header">
                      <span>1. Sürdürülebilirlik</span>
                      <span class="rapor-bottom-list-num is-color-ef4444-827453">88,0</span>
                    </div>
                    <div class="rapor-progress-bar-container">
                      <div class="rapor-progress-fill orange is-width-88-432a4d"></div>
                    </div>
                  </div>
                  <div class="rapor-bottom-list-item">
                    <div class="rapor-bottom-list-header">
                      <span>2. Dokümantasyon</span>
                      <span class="rapor-bottom-list-num is-color-f59e0b-47aaf4">90,0</span>
                    </div>
                    <div class="rapor-progress-bar-container">
                      <div class="rapor-progress-fill orange is-width-90-387740"></div>
                    </div>
                  </div>
                  <div class="rapor-bottom-list-item">
                    <div class="rapor-bottom-list-header">
                      <span>3. Fiyat</span>
                      <span class="rapor-bottom-list-num is-color-f59e0b-47aaf4">92,0</span>
                    </div>
                    <div class="rapor-progress-bar-container">
                      <div class="rapor-progress-fill green is-width-92-16c35f"></div>
                    </div>
                  </div>
                </div>
                <a class="rapor-bottom-list-link" onclick="alert('Tüm kriter puan kartı analizi yükleniyor...')">
                  Tüm Kriterleri Görüntüle <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right is-width-14px-height-14px-display-fb58fe"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
            </div>

            <!-- Footer Note -->
            <div class="rapor-footer-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info is-width-16px-height-16px-color-5f3b7d"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <span class="rapor-footer-note-text">Ağırlıklı Puan: Kriter puanı, ilgili kriterin ağırlık yüzdesi ile
                çarpılarak hesaplanmıştır. Performans Seviyesi: Mükemmel (90-100), İyi (70-89), Orta (50-69), Zayıf
                (0-49)</span>
            </div>
          </div> <!-- END OF KRİTER PANEL -->

          <!-- 3. UYGUNSUZLUKLAR PANEL -->
          <div id="rapor-tab-pane-uygunsuzluk" class="rapor-tab-pane">
            <!-- Stat Bar -->
            <div class="rapor-stats-bar">
              <div class="rapor-stat-card sc-total">
                <span class="rapor-stat-label">Toplam Uygunsuzluk</span>
                <span class="rapor-stat-value">6</span>
              </div>
              <div class="rapor-stat-card sc-red">
                <span class="rapor-stat-label">Açık</span>
                <span class="rapor-stat-value is-color-ef4444-827453">3</span>
              </div>
              <div class="rapor-stat-card sc-orange">
                <span class="rapor-stat-label">Düzeltici Faaliyette</span>
                <span class="rapor-stat-value is-color-f59e0b-47aaf4">2</span>
              </div>
              <div class="rapor-stat-card sc-green">
                <span class="rapor-stat-label">Kapatıldı</span>
                <span class="rapor-stat-value is-color-10b981-106581">1</span>
              </div>
              <div class="rapor-stat-card sc-blue">
                <span class="rapor-stat-label">Doğrulandı</span>
                <span class="rapor-stat-value is-color-3b82f6-e09ae6">0</span>
              </div>
            </div>

            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">Uygunsuzluklar</div>
              <div class="is-display-flex-align-items-cente-598951">
                <label class="is-font-size-12px-font-weight-e5a5a2">Durum:</label>
                <select class="form-control is-font-size-12px-padding-4px-cf1c1d">
                  <option>Tümü</option>
                  <option>Açık</option>
                  <option>Düzeltici Faaliyette</option>
                  <option>Kapatıldı</option>
                </select>
              </div>
            </div>

            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Uygunsuzluk No</th>
                    <th>Uygunsuzluk Tanımı</th>
                    <th>Kriter</th>
                    <th>Ciddiyet Seviyesi</th>
                    <th>Durum</th>
                    <th>Sorumlu Kişi</th>
                    <th>Tespit Tarihi</th>
                    <th>Hedef Kapanış Tarihi</th>
                    <th class="is-text-align-right-28bbfa">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-024</td>
                    <td>Kalite kayıtlarının eksik tutulması</td>
                    <td>Kalite</td>
                    <td><span class="rapor-badge bg-red">Yüksek</span></td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">İD</div>
                        <span>İlker Demir</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td>16.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Detaylar açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Düzenle açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-023</td>
                    <td>İş güvenliği işaretlemelerinin yetersiz olması</td>
                    <td>Teslimat</td>
                    <td><span class="rapor-badge bg-orange">Orta</span></td>
                    <td><span class="rapor-badge-outline border-orange">Düzeltici Faaliyette</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td>20.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-022</td>
                    <td>Ekipman bakım kayıtlarının güncel olmaması</td>
                    <td>Fiyat</td>
                    <td><span class="rapor-badge bg-red">Yüksek</span></td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td>18.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-021</td>
                    <td>Dokümanların güncel ve erişilebilir tutulması</td>
                    <td>Dokümantasyon</td>
                    <td><span class="rapor-badge bg-orange">Orta</span></td>
                    <td><span class="rapor-badge-outline border-orange">Düzeltici Faaliyette</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td>24.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-020</td>
                    <td>Ekip personelinin teknik yeterliliği</td>
                    <td>Teknik Yeterlilik</td>
                    <td><span class="rapor-badge bg-green">Düşük</span></td>
                    <td><span class="rapor-badge-outline border-green">Kapatıldı</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td>10.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">6</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">UYG-2024-019</td>
                    <td>İletişim süreçlerinin etkin yürütülmesi</td>
                    <td>İletişim</td>
                    <td><span class="rapor-badge bg-orange">Orta</span></td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">AD</div>
                        <span>Ayşe Demir</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td>22.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-2" aria-hidden="true" class="lucide lucide-edit-2 is-width-14px-height-14px-dea3b8"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Bottom Charts Row -->
            <div class="rapor-charts-row">
              <!-- Chart 1: Kriterlere Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Kriterlere Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="uyg-kriter-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 2: Ciddiyet Seviyesine Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Ciddiyet Seviyesine Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="uyg-severity-dist-canvas"></canvas>
                  <div class="rapor-chart-center-overlay">
                    <span class="rapor-chart-center-val">6</span>
                    <span class="rapor-chart-center-lbl">Toplam</span>
                  </div>
                </div>
              </div>
              <!-- Chart 3: Duruma Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Durumuna Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="uyg-status-dist-canvas"></canvas>
                </div>
              </div>
            </div>

            <!-- Footer Note -->
            <div class="rapor-footer-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info is-width-16px-height-16px-color-5f3b7d"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <span class="rapor-footer-note-text">Not: Uygunsuzlukların durumları düzenli olarak güncellenmelidir.
                Hedef kapanış tarihi yaklaşan uygunsuzluklar için düzeltici faaliyetlerin takibi sağlanmalıdır.</span>
            </div>
          </div> <!-- END OF UYGUNSUZLUKLAR PANEL -->

          <!-- 4. GÖZLEMLER PANEL -->
          <div id="rapor-tab-pane-gozlem" class="rapor-tab-pane">
            <!-- Stat Bar -->
            <div class="rapor-stats-bar">
              <div class="rapor-stat-card sc-total">
                <span class="rapor-stat-label">Toplam Gözlem</span>
                <span class="rapor-stat-value">12</span>
              </div>
              <div class="rapor-stat-card sc-green">
                <span class="rapor-stat-label">İyi Uygulama</span>
                <span class="rapor-stat-value is-color-10b981-106581">5</span>
              </div>
              <div class="rapor-stat-card sc-blue">
                <span class="rapor-stat-label">İyileştirme Önerisi</span>
                <span class="rapor-stat-value is-color-3b82f6-e09ae6">6</span>
              </div>
              <div class="rapor-stat-card sc-gray">
                <span class="rapor-stat-label">Bilgi / Not</span>
                <span class="rapor-stat-value is-color-64748b-9cc138">1</span>
              </div>
              <div class="rapor-stat-card sc-red">
                <span class="rapor-stat-label">Aksiyon Gerektirmeyen</span>
                <span class="rapor-stat-value is-color-ef4444-827453">0</span>
              </div>
            </div>

            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">Gözlemler</div>
              <div class="is-display-flex-align-items-cente-598951">
                <label class="is-font-size-12px-font-weight-e5a5a2">Durum:</label>
                <select class="form-control is-font-size-12px-padding-4px-cf1c1d">
                  <option>Tümü</option>
                  <option>İyi Uygulama</option>
                  <option>İyileştirme Önerisi</option>
                  <option>Bilgi / Not</option>
                </select>
              </div>
            </div>

            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Gözlem No</th>
                    <th>Gözlem Türü</th>
                    <th>Gözlem Başlığı</th>
                    <th>Alan / Proses</th>
                    <th>Gözlem Tespiti</th>
                    <th>Sorumlu Kişi</th>
                    <th>Tespit Tarihi</th>
                    <th class="is-text-align-right-28bbfa">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-012</td>
                    <td><span class="rapor-badge bg-green">İyi Uygulama</span></td>
                    <td class="is-font-weight-600-93d1d3">5S uygulamalarının etkin yürütülmesi</td>
                    <td>Üretim Alanı</td>
                    <td>Çalışma alanları düzenli ve temiz. 5S standartları büyük ölçüde uygulanıyor.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Detaylar açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-011</td>
                    <td><span class="rapor-badge bg-blue">İyileştirme Önerisi</span></td>
                    <td class="is-font-weight-600-93d1d3">İş güvenliği işaretlemelerinin artırılması</td>
                    <td>İş Güvenliği</td>
                    <td>Bazı bölgelerde uyarı ve yönlendirme işaretleri eksik.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-010</td>
                    <td><span class="rapor-badge bg-green">İyi Uygulama</span></td>
                    <td class="is-font-weight-600-93d1d3">Makine bakım kayıtlarının düzenli tutulması</td>
                    <td>Bakım</td>
                    <td>Tüm makinelerin bakım kayıtları güncel ve eksiksiz.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-009</td>
                    <td><span class="rapor-badge bg-blue">İyileştirme Önerisi</span></td>
                    <td class="is-font-weight-600-93d1d3">Hammadde stok alanının iyileştirilmesi</td>
                    <td>Depo</td>
                    <td>Stok alanında malzeme yerleşimi optimize edilebilir.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-008</td>
                    <td><span class="rapor-badge bg-blue">İyileştirme Önerisi</span></td>
                    <td class="is-font-weight-600-93d1d3">Proses talimatlarının görünür yerlere asılması</td>
                    <td>Üretim</td>
                    <td>Bazı proses talimatları operatörlerin kolay görebileceği yerde değil.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">6</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-007</td>
                    <td><span class="rapor-badge bg-green">İyi Uygulama</span></td>
                    <td class="is-font-weight-600-93d1d3">Kalite kontrol formlarının dijital ortama taşınması</td>
                    <td>Kalite Kontrol</td>
                    <td>Kontrol süreçleri dijital sistemle takip ediliyor, kayıtlar güvenli.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">AD</div>
                        <span>Ayşe Demir</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">7</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-006</td>
                    <td><span class="rapor-badge bg-gray">Bilgi / Not</span></td>
                    <td class="is-font-weight-600-93d1d3">Yeni üretim hattı devreye alınmış</td>
                    <td>Üretim</td>
                    <td>15.04.2024 tarihinde yeni üretim hattı devreye alınmıştır.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">8</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-005</td>
                    <td><span class="rapor-badge bg-blue">İyileştirme Önerisi</span></td>
                    <td class="is-font-weight-600-93d1d3">Atık ayrıştırma alanlarının genişletilmesi</td>
                    <td>Çevre</td>
                    <td>Atık ayrıştırma alanının mevcut kapasitesi karşılamıyor.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">9</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-004</td>
                    <td><span class="rapor-badge bg-green">İyi Uygulama</span></td>
                    <td class="is-font-weight-600-93d1d3">Çalışan eğitim kayıtlarının düzenli saklanması</td>
                    <td>İnsan Kaynakları</td>
                    <td>Eğitim kayıtları düzenli ve erişilebilir durumda.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">10</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">GZM-2024-003</td>
                    <td><span class="rapor-badge bg-blue">İyileştirme Önerisi</span></td>
                    <td class="is-font-weight-600-93d1d3">Acil durum çıkışlarının daha belirgin hale getirilmesi</td>
                    <td>İş Güvenliği</td>
                    <td>Bazı acil çıkış yönlendirmeleri daha belirgin olmalı.</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Bottom Charts Row -->
            <div class="rapor-charts-row">
              <!-- Chart 1: Gözlem Türlerine Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Gözlem Türlerine Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="gozlem-type-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 2: Alanlara Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Alanlara Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="gozlem-area-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 3: Aylara Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Aylara Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="gozlem-monthly-dist-canvas"></canvas>
                </div>
              </div>
            </div>
          </div> <!-- END OF GÖZLEMLER PANEL -->

          <!-- 5. İYİ UYGULAMALAR PANEL -->
          <div id="rapor-tab-pane-iyi-uygulama" class="rapor-tab-pane">
            <!-- Stat Bar -->
            <div class="rapor-stats-bar">
              <div class="rapor-stat-card sc-total">
                <span class="rapor-stat-label">Toplam İyi Uygulama</span>
                <span class="rapor-stat-value">5</span>
              </div>
              <div class="rapor-stat-card sc-blue">
                <span class="rapor-stat-label">Yüksek Etkili</span>
                <span class="rapor-stat-value is-color-3b82f6-e09ae6">3</span>
              </div>
              <div class="rapor-stat-card sc-orange">
                <span class="rapor-stat-label">Orta Etkili</span>
                <span class="rapor-stat-value is-color-f59e0b-47aaf4">2</span>
              </div>
              <div class="rapor-stat-card sc-purple">
                <span class="rapor-stat-label">Uygulama Alanı</span>
                <span class="rapor-stat-value is-color-8b5cf6-583d52">5</span>
              </div>
              <div class="rapor-stat-card sc-green">
                <span class="rapor-stat-label">Paylaşılan</span>
                <span class="rapor-stat-value is-color-10b981-106581">2</span>
              </div>
            </div>

            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">İyi Uygulamalar</div>
              <div class="is-display-flex-align-items-cente-598951">
                <label class="is-font-size-12px-font-weight-e5a5a2">Durum:</label>
                <select class="form-control is-font-size-12px-padding-4px-cf1c1d">
                  <option>Tümü</option>
                  <option>Yüksek</option>
                  <option>Orta</option>
                </select>
              </div>
            </div>

            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>İyi Uygulama No</th>
                    <th>Kriter</th>
                    <th>Açıklama</th>
                    <th>Etki Seviyesi</th>
                    <th>Uygulama Alanı / Süreç</th>
                    <th>Tespit Eden</th>
                    <th>Tespit Tarihi</th>
                    <th>Paylaşım Durumu</th>
                    <th class="is-text-align-right-28bbfa">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">İUYG-2024-005</td>
                    <td>Kalite</td>
                    <td>Hatalı ürünlerin kaynağında tespiti için istasyon bazlı kontrol uygulaması çok etkili.</td>
                    <td><span class="rapor-badge bg-blue">Yüksek</span></td>
                    <td>Kalite Kontrol</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td><span class="rapor-badge bg-green">Paylaşıldı</span></td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Detaylar açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">İUYG-2024-004</td>
                    <td>İş Güvenliği</td>
                    <td>İSG panolarının güncel ve görünür şekilde tutulması çalışan farkındalığını artırıyor.</td>
                    <td><span class="rapor-badge bg-blue">Yüksek</span></td>
                    <td>İş Güvenliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td><span class="rapor-badge bg-gray">Paylaşılmadı</span></td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">İUYG-2024-003</td>
                    <td>Bakım</td>
                    <td>Planlı bakım takviminin dijital sistem üzerinden yapılması arıza oranlarını düşürüyor.</td>
                    <td><span class="rapor-badge bg-orange">Orta</span></td>
                    <td>Bakım</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>02.05.2024</td>
                    <td><span class="rapor-badge bg-green">Paylaşıldı</span></td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">İUYG-2024-002</td>
                    <td>Depolama</td>
                    <td>Malzeme yerleşim planının 5S prensiplerine uygun düzenlenmiş olması alan verimliliğini
                      artırıyor.</td>
                    <td><span class="rapor-badge bg-orange">Orta</span></td>
                    <td>Depo</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td><span class="rapor-badge bg-gray">Paylaşılmadı</span></td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">İUYG-2024-001</td>
                    <td>Çevre</td>
                    <td>Atık ayrıştırma alanının net tanımlanmış ve etiketlenmiş olması çevre yönetimini destekliyor.
                    </td>
                    <td><span class="rapor-badge bg-blue">Yüksek</span></td>
                    <td>Çevre Yönetimi</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>03.05.2024</td>
                    <td><span class="rapor-badge bg-green">Paylaşıldı</span></td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Bottom Charts Row -->
            <div class="rapor-charts-row">
              <!-- Chart 1: Kriterlere Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">İyi Uygulamaların Kriterlere Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="iyi-uyg-kriter-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 2: Etki Seviyesine Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">İyi Uygulamaların Etki Seviyesine Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="iyi-uyg-impact-dist-canvas"></canvas>
                  <div class="rapor-chart-center-overlay">
                    <span class="rapor-chart-center-val">5</span>
                    <span class="rapor-chart-center-lbl">Toplam</span>
                  </div>
                </div>
              </div>
              <!-- Chart 3: Paylaşım Durumu -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">İyi Uygulama Paylaşım Durumu</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="iyi-uyg-share-dist-canvas"></canvas>
                </div>
              </div>
            </div>

            <!-- Footer Note -->
            <div class="rapor-footer-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info is-width-16px-height-16px-color-5f3b7d"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <span class="rapor-footer-note-text">Not: İyi uygulamalar, tedarikçinin güçlü yönlerinin belirlenmesi ve
                diğer tedarikçilerle paylaşılması amacıyla kayıt altına alınmaktadır.</span>
            </div>
          </div> <!-- END OF İYİ UYGULAMALAR PANEL -->

          <!-- 6. DÜZELTİCİ FAALİYETLER PANEL -->
          <div id="rapor-tab-pane-duzeltici-faaliyet" class="rapor-tab-pane">
            <!-- Stat Bar -->
            <div class="rapor-stats-bar">
              <div class="rapor-stat-card sc-total">
                <span class="rapor-stat-label">Toplam Düzeltici Faaliyet</span>
                <span class="rapor-stat-value">8</span>
              </div>
              <div class="rapor-stat-card sc-red">
                <span class="rapor-stat-label">Açık</span>
                <span class="rapor-stat-value is-color-ef4444-827453">5</span>
              </div>
              <div class="rapor-stat-card sc-orange">
                <span class="rapor-stat-label">Planlanan</span>
                <span class="rapor-stat-value is-color-f59e0b-47aaf4">1</span>
              </div>
              <div class="rapor-stat-card sc-blue">
                <span class="rapor-stat-label">Uygulamada</span>
                <span class="rapor-stat-value is-color-3b82f6-e09ae6">1</span>
              </div>
              <div class="rapor-stat-card sc-purple">
                <span class="rapor-stat-label">Doğrulama Bekliyor</span>
                <span class="rapor-stat-value is-color-8b5cf6-583d52">1</span>
              </div>
              <div class="rapor-stat-card sc-green">
                <span class="rapor-stat-label">Tamamlandı</span>
                <span class="rapor-stat-value is-color-10b981-106581">0</span>
              </div>
            </div>

            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">Düzeltici Faaliyetler</div>
              <div class="is-display-flex-align-items-cente-598951">
                <label class="is-font-size-12px-font-weight-e5a5a2">Durum:</label>
                <select class="form-control is-font-size-12px-padding-4px-cf1c1d">
                  <option>Tümü</option>
                  <option>Açık</option>
                  <option>Planlanan</option>
                  <option>Uygulamada</option>
                  <option>Doğrulama Bekliyor</option>
                  <option>Tamamlandı</option>
                </select>
              </div>
            </div>

            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Düzeltici Faaliyet No</th>
                    <th>Uygunsuzluk No</th>
                    <th>Uygunsuzluk Tanımı</th>
                    <th>Kök Neden</th>
                    <th>Sorumlu Kişi</th>
                    <th>Hedef Tamamlama Tarihi</th>
                    <th>Durum</th>
                    <th>İlerleme</th>
                    <th class="is-text-align-right-28bbfa">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-008</td>
                    <td>UYG-2024-024</td>
                    <td>Kalite kayıtlarının eksik tutulması</td>
                    <td>Personel farkındalığı eksikliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>16.05.2024</td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-0-759002"></div>
                        </div>
                        <span class="rapor-progress-val">0%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Detaylar açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-007</td>
                    <td>UYG-2024-023</td>
                    <td>İş güvenliği işaretlemelerinin yetersiz olması</td>
                    <td>Uygun işaretlemelerin yapılmaması</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>20.05.2024</td>
                    <td><span class="rapor-badge-outline border-blue">Uygulamada</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill blue is-width-45-c01d85"></div>
                        </div>
                        <span class="rapor-progress-val">45%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-006</td>
                    <td>UYG-2024-022</td>
                    <td>Ekipman bakım kayıtlarının güncel olmaması</td>
                    <td>Bakım kayıt sisteminin standart olmaması</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>18.05.2024</td>
                    <td><span class="rapor-badge-outline border-orange">Planlanan</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-0-759002"></div>
                        </div>
                        <span class="rapor-progress-val">0%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-005</td>
                    <td>UYG-2024-021</td>
                    <td>Dokümanların güncel ve erişilebilir tutulmaması</td>
                    <td>Doküman yönetim sisteminin eksikliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>24.05.2024</td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-10-828e8e"></div>
                        </div>
                        <span class="rapor-progress-val">10%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-004</td>
                    <td>UYG-2024-020</td>
                    <td>Ekip personelinin teknik yeterliliği</td>
                    <td>Eğitim planlarının yetersizliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>10.05.2024</td>
                    <td><span class="rapor-badge-outline border-purple">Doğrulama Bekliyor</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill purple is-width-90-387740"></div>
                        </div>
                        <span class="rapor-progress-val">90%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">6</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-003</td>
                    <td>UYG-2024-019</td>
                    <td>İletişim süreçlerinin etkin yürütülmemesi</td>
                    <td>İletişim kanallarının açık olmaması</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">EA</div>
                        <span>Elif Aksoy</span>
                      </div>
                    </td>
                    <td>22.05.2024</td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-5-06d6f9"></div>
                        </div>
                        <span class="rapor-progress-val">5%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">7</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-002</td>
                    <td>UYG-2024-018</td>
                    <td>Atık ayrıştırma alanlarının net tanımlanmaması</td>
                    <td>Alan işaretlemelerinin eksikliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">CY</div>
                        <span>Can Yılmaz</span>
                      </div>
                    </td>
                    <td>25.05.2024</td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-0-759002"></div>
                        </div>
                        <span class="rapor-progress-val">0%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">8</td>
                    <td class="is-font-weight-600-color-primary-6d42a2">DFA-2024-001</td>
                    <td>UYG-2024-017</td>
                    <td>Acil durum çıkışlarının daha belirgin hale getirilmesi</td>
                    <td>Tabelaların yetersizliği</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">FŞ</div>
                        <span>Fatma Şahin</span>
                      </div>
                    </td>
                    <td>30.05.2024</td>
                    <td><span class="rapor-badge-outline border-red">Açık</span></td>
                    <td>
                      <div class="rapor-progress-wrapper">
                        <div class="rapor-progress-bar-container">
                          <div class="rapor-progress-fill orange is-width-0-759002"></div>
                        </div>
                        <span class="rapor-progress-val">0%</span>
                      </div>
                    </td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Bottom Charts Row -->
            <div class="rapor-charts-row">
              <!-- Chart 1: Duruma Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Duruma Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="dfa-status-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 2: Hedef Tamamlama Tarihine Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">Hedef Tamamlama Tarihine Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="dfa-target-dist-canvas"></canvas>
                </div>
              </div>
              <!-- Chart 3: İlerleme Durumuna Göre Dağılım -->
              <div class="rapor-chart-card">
                <div class="rapor-chart-title">İlerleme Durumuna Göre Dağılımı</div>
                <div class="rapor-chart-body-wrapper">
                  <canvas id="dfa-progress-dist-canvas"></canvas>
                </div>
              </div>
            </div>

            <!-- Footer Note -->
            <div class="rapor-footer-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info is-width-16px-height-16px-color-5f3b7d"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <span class="rapor-footer-note-text">Not: Düzeltici faaliyetlerin etkinliği, belirlenen hedef tamamlama
                tarihi sonrasında gerçekleştirilecek doğrulama ile değerlendirilecektir.</span>
            </div>
          </div> <!-- END OF DÜZELTİCİ FAALİYETLER PANEL -->

          <!-- 7. EKLER PANEL -->
          <div id="rapor-tab-pane-ekler" class="rapor-tab-pane">
            <!-- Stat Bar -->
            <div class="rapor-stats-bar">
              <div class="rapor-stat-card sc-total">
                <span class="rapor-stat-label">Toplam Ek</span>
                <span class="rapor-stat-value">14</span>
              </div>
              <div class="rapor-stat-card sc-green">
                <span class="rapor-stat-label">Doküman</span>
                <span class="rapor-stat-value is-color-10b981-106581">6</span>
              </div>
              <div class="rapor-stat-card sc-orange">
                <span class="rapor-stat-label">Fotoğraf</span>
                <span class="rapor-stat-value is-color-f59e0b-47aaf4">7</span>
              </div>
              <div class="rapor-stat-card sc-purple">
                <span class="rapor-stat-label">Diğer</span>
                <span class="rapor-stat-value is-color-8b5cf6-583d52">1</span>
              </div>
            </div>

            <div class="rapor-action-header-row">
              <div class="rapor-pane-title">Ekler</div>
              <div class="is-display-flex-align-items-cente-598951">
                <label class="is-font-size-12px-font-weight-e5a5a2">Görünüm:</label>
                <select class="form-control is-font-size-12px-padding-4px-cf1c1d" onchange="if(this.value==='Galeri') alert('Galeri görünümü gelecek fazda aktif edilecektir.');">
                  <option>Liste</option>
                  <option>Galeri</option>
                </select>
              </div>
            </div>

            <div class="rapor-table-container">
              <table class="rapor-custom-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Dosya Adı</th>
                    <th>Açıklama</th>
                    <th>Kategori</th>
                    <th>Yüklendiği Tarih</th>
                    <th>Yükleyen</th>
                    <th>Boyut</th>
                    <th class="is-text-align-right-width-120px-3534d5">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">1</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-16px-height-16px-color-5a7fbb"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                        <span onclick="alert('Denetim_Takim_Listesi.pdf dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Denetim_Takim_Listesi.pdf</span>
                      </div>
                    </td>
                    <td>Denetimde görev alan kişilerin listesi</td>
                    <td><span class="rapor-badge bg-green">Doküman</span></td>
                    <td>05.05.2024 14:30</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>342 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Detaylar açılıyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Dosya indiriliyor...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e" onclick="alert('Diğer işlemler...')"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">2</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-spreadsheet" aria-hidden="true" class="lucide lucide-file-spreadsheet is-width-16px-height-16px-color-58ed0d"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M8 13h2"></path><path d="M14 13h2"></path><path d="M8 17h2"></path><path d="M14 17h2"></path></svg>
                        <span onclick="alert('Açılış_Toplantısı_Katılım_Listesi.xlsx dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Açılış_Toplantısı_Katılım_Listesi.xlsx</span>
                      </div>
                    </td>
                    <td>Açılış toplantısı katılımcı listesi</td>
                    <td><span class="rapor-badge bg-green">Doküman</span></td>
                    <td>05.05.2024 14:31</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>128 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">3</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image is-width-16px-height-16px-color-ce1b0e"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                        <span onclick="alert('Üretim_Alanı_1.jpg dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Üretim_Alanı_1.jpg</span>
                      </div>
                    </td>
                    <td>Üretim alanı genel görünüm</td>
                    <td><span class="rapor-badge bg-orange">Fotoğraf</span></td>
                    <td>05.05.2024 14:33</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>1,2 MB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">4</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image is-width-16px-height-16px-color-ce1b0e"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                        <span onclick="alert('Kalite_Kontrol_Noktası.jpg dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Kalite_Kontrol_Noktası.jpg</span>
                      </div>
                    </td>
                    <td>Kalite kontrol noktası</td>
                    <td><span class="rapor-badge bg-orange">Fotoğraf</span></td>
                    <td>05.05.2024 14:34</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>875 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">5</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-16px-height-16px-color-5a7fbb"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                        <span onclick="alert('Uygunsuzluk_Detay_Listesi.pdf dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Uygunsuzluk_Detay_Listesi.pdf</span>
                      </div>
                    </td>
                    <td>Tespit edilen uygunsuzlukların detay listesi</td>
                    <td><span class="rapor-badge bg-green">Doküman</span></td>
                    <td>05.05.2024 14:36</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>256 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">6</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image is-width-16px-height-16px-color-ce1b0e"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                        <span onclick="alert('Depo_Alanı.jpg dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Depo_Alanı.jpg</span>
                      </div>
                    </td>
                    <td>Hammadde depo alanı</td>
                    <td><span class="rapor-badge bg-orange">Fotoğraf</span></td>
                    <td>05.05.2024 14:38</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>1,1 MB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">7</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image is-width-16px-height-16px-color-ce1b0e"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                        <span onclick="alert('Ekipman_Bakım_Tablosu.jpg dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Ekipman_Bakım_Tablosu.jpg</span>
                      </div>
                    </td>
                    <td>Ekipman bakım planı panosu</td>
                    <td><span class="rapor-badge bg-orange">Fotoğraf</span></td>
                    <td>05.05.2024 14:39</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>921 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">8</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-16px-height-16px-color-5a7fbb"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                        <span onclick="alert('Kapanış_Toplantısı_Sunum.pdf dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Kapanış_Toplantısı_Sunum.pdf</span>
                      </div>
                    </td>
                    <td>Kapanış toplantısında sunulan rapor</td>
                    <td><span class="rapor-badge bg-green">Doküman</span></td>
                    <td>05.05.2024 14:41</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>512 KB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">9</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image is-width-16px-height-16px-color-ce1b0e"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
                        <span onclick="alert('Sevkiyat_Alanı.jpg dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Sevkiyat_Alanı.jpg</span>
                      </div>
                    </td>
                    <td>Sevkiyat alanı genel görünüm</td>
                    <td><span class="rapor-badge bg-orange">Fotoğraf</span></td>
                    <td>05.05.2024 14:42</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>1,0 MB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                  <tr>
                    <td class="is-font-weight-700-47e5cc">10</td>
                    <td>
                      <div class="is-display-flex-align-items-cente-598951">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text is-width-16px-height-16px-color-318ab4"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                        <span onclick="alert('Denetim_Ek_Dokümanlar.zip dosyası açılıyor...')" class="is-font-weight-600-color-primary-da4966">Denetim_Ek_Dokümanlar.zip</span>
                      </div>
                    </td>
                    <td>Diğer ek dokümanlar (prosedürler, talimatlar vb.)</td>
                    <td><span class="rapor-badge bg-purple">Diğer</span></td>
                    <td>05.05.2024 14:45</td>
                    <td>
                      <div class="rapor-user-cell">
                        <div class="rapor-user-avatar">MK</div>
                        <span>Mehmet Kaya</span>
                      </div>
                    </td>
                    <td>3,4 MB</td>
                    <td class="is-text-align-right-28bbfa">
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye is-width-14px-height-14px-dea3b8"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download is-width-14px-height-14px-dea3b8"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg></button>
                      <button class="btn is-padding-4px-8px-background-non-d8790e"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-vertical" aria-hidden="true" class="lucide lucide-more-vertical is-width-14px-height-14px-dea3b8"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Footer Note -->
            <div class="rapor-footer-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info is-width-16px-height-16px-color-5f3b7d"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <span class="rapor-footer-note-text">Not: Ek dosyalar denetim kanıtı niteliğindedir. Dosyaların
                güncelliğinden ve doğruluğundan denetim ekibi sorumludur.</span>
            </div>
          </div> <!-- END OF EKLER PANEL -->

        </div> <!-- END OF TAB CONTENT PANELS -->

      </div>
`;
