// ==========================================
// VIEW MODULE: view-tedarikci-detay
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-tedarikci-detay'] = `\
<div class="view-container detay-view-container" id="view-tedarikci-detay" style="display: none;">


        <!-- Breadcrumb & Top Action Buttons Row -->
        <div class="detay-header-row">
          <div>
            <div class="detay-breadcrumbs no-margin">
              <a href="#" id="detay-breadcrumb-back">Ana Sayfa</a> &gt; <a href="#" id="detay-breadcrumb-list">Tedarikçiler</a> &gt; <span class="detay-breadcrumb-active">Tedarikçi
                Detayı</span>
            </div>
          </div>
          <div class="detay-actions">
            <button class="btn btn-secondary btn-primary-close" id="detay-header-close-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-left" aria-hidden="true" class="lucide lucide-arrow-left detay-icon-15"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Kapat
            </button>
            <button class="btn btn-secondary detay-action-btn" id="detay-edit-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="edit-3" aria-hidden="true" class="lucide lucide-edit-3 detay-icon-15"><path d="M13 21h8"></path><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"></path></svg> Düzenle
            </button>
            <button class="btn btn-secondary detay-action-btn" id="detay-excel-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download detay-icon-15"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg> Excel'e Aktar
            </button>
            <button class="btn btn-secondary detay-icon-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="more-horizontal" aria-hidden="true" class="lucide lucide-more-horizontal detay-icon-16"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
            </button>
          </div>
        </div>

        <!-- Top Card Panel -->
        <div class="detay-top-card">
          <div class="detay-profile-section">
            <div class="detay-avatar" id="d-avatar-box">
              ABC<br><span>MAKİNE</span>
            </div>
            <div class="detay-profile-info">
              <div class="detay-company-name" id="d-company-name">
                ABC Makine Ltd.
                <span class="detay-status-badge aktif" id="d-status-badge">
                  <span class="status-dot active"></span> <span id="d-status-text">Aktif</span>
                </span>
              </div>
              <div class="detay-meta-grid">
                <div class="detay-meta-item">
                  <span class="detay-meta-label">Tedarikçi Kodu</span>
                  <span class="detay-meta-val" id="d-meta-code">TED-001</span>
                </div>
                <div class="detay-meta-item">
                  <span class="detay-meta-label">Tedarikçi Kategorisi</span>
                  <span class="detay-meta-val" id="d-meta-category">Makine &amp; Ekipman</span>
                </div>
              </div>
            </div>
          </div>

          <div class="detay-middle-info">
            <div class="detay-middle-item">
              <span class="detay-meta-label">Onay Durumu</span>
              <span id="d-meta-approval">
                <span class="badge badge-success detay-approval-badge">Onaylı</span>
              </span>
            </div>
            <div class="detay-middle-item">
              <span class="detay-meta-label">Onay Tarihi</span>
              <span class="detay-meta-val" id="d-meta-approval-date">15.02.2024</span>
            </div>
            <div class="detay-middle-item">
              <span class="detay-meta-label">Son Denetim</span>
              <span class="detay-meta-val" id="d-meta-last-audit">05.05.2024</span>
            </div>
          </div>

          <div class="detay-kpi-section">
            <div class="text-right">
              <span class="detay-meta-label detay-label-block">Performans Skoru</span>
              <span class="detay-score-text" id="d-score-text">Mükemmel</span>
            </div>
            <div class="detay-score-circle-wrapper">
              <div class="detay-score-circle"></div>
              <div class="detay-score-circle-fill" id="d-score-circle-fill"></div>
              <div class="detay-score-val" id="d-score-val">96,5</div>
            </div>
            <div class="detay-work-dur">
              <span class="detay-meta-label detay-label-block">Çalışılan Yıl</span>
              <span class="detay-meta-val detay-worked-year-val" id="d-meta-worked-year">2010</span>
            </div>
            <div class="detay-spend-wrapper">
              <span class="detay-meta-label">Durum</span>
              <div class="detay-flex-icon-title">
                <span class="status-dot active"></span> <span id="d-status-text-dot">Aktif</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="detay-tabs-container">
          <div class="detay-tab active" data-tab="genel">Genel Bilgiler</div>
          <div class="detay-tab" data-tab="iletisim">İletişim Bilgileri</div>
          <div class="detay-tab" data-tab="kategoriler">Kategoriler &amp; Ürünler</div>
          <div class="detay-tab" data-tab="performans">Performans Geçmişi</div>
          <div class="detay-tab" data-tab="denetimler">Denetimler</div>
          <div class="detay-tab" data-tab="duzeltici">Düzeltici Faaliyetler</div>
          <div class="detay-tab" data-tab="belgeler">Belgeler</div>
        </div>

        <!-- Tab Contents Grid -->
        <div class="detay-grid">
          <!-- Left Column (60%) -->
          <div>
            <!-- Firma Bilgileri Card -->
            <div class="detay-card">
              <div class="detay-card-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="briefcase" aria-hidden="true" class="lucide lucide-briefcase detay-icon-18"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg> Firma Bilgileri
              </div>
              <table class="detay-info-table">
                <tbody><tr>
                  <td class="detay-label-col">Ticari Ünvan</td>
                  <td class="detay-val-col" id="d-trade-title">ABC Makine İmalat Ltd. Şti.</td>
                  <td class="detay-label-col">Tedarikçi Kodu</td>
                  <td class="detay-val-col">
                    <div class="detay-flex-center">
                      <span id="d-info-code">TED-001</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="copy" class="lucide lucide-copy detay-copy-icon" title="Kopyala"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td class="detay-label-col">Vergi No</td>
                  <td class="detay-val-col" id="d-tax-no">123 456 7890</td>
                  <td class="detay-label-col detay-label-indent">Web Sitesi</td>
                  <td class="detay-val-col">
                    <a href="#" id="d-info-website" target="_blank" class="detay-primary-link">
                      www.abcmakine.com.tr <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="external-link" aria-hidden="true" class="lucide lucide-external-link detay-icon-12"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
                    </a>
                  </td>
                </tr>
                <tr>
                  <td class="detay-label-col">Vergi Dairesi</td>
                  <td class="detay-val-col" id="d-tax-office">Kocaeli VD.</td>
                  <td class="detay-label-col">Çalışan Sayısı</td>
                  <td class="detay-val-col" id="d-info-employees">250</td>
                </tr>
                <tr>
                  <td class="detay-label-col">Mersis No</td>
                  <td class="detay-val-col" id="d-mersis-no">0123456789012345</td>
                  <td class="detay-label-col">Sermaye</td>
                  <td class="detay-val-col" id="d-info-sermaye">10.000.000 TL</td>
                </tr>
                <tr>
                  <td class="detay-label-col">Kuruluş Yılı</td>
                  <td class="detay-val-col" id="d-info-year">2010</td>
                  <td class="detay-label-col">Firma Ölçeği</td>
                  <td class="detay-val-col" id="d-info-scale">Orta Ölçekli</td>
                </tr>
              </tbody></table>
            </div>

            <!-- Hizmet & Notlar Row -->
            <div class="detay-equal-grid">
              <!-- Hizmet & Ürün Kategorileri Card -->
              <div class="detay-card no-margin">
                <div class="detay-card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="package" aria-hidden="true" class="lucide lucide-package detay-icon-18"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg> Hizmet &amp; Ürün Kategorileri
                </div>
                <div class="detay-categories-wrap" id="d-categories-container">
                  <span class="detay-pill" id="d-info-category-badge">Makine &amp; Ekipman</span>
                </div>
              </div>

              <!-- Notlar Card -->
              <div class="detay-card no-margin">
                <div class="detay-card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text detay-icon-18"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg> Notlar
                </div>
                <div class="detay-notes-content" id="d-info-notes">
                  Özel bir not bulunmamaktadır.
                </div>
              </div>
            </div>

            <!-- Çalışma Bilgileri Card -->
            <div class="detay-card no-margin">
              <div class="detay-card-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar detay-icon-18"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg> Çalışma Bilgileri
              </div>
              <table class="detay-info-table">
                <tbody><tr>
                  <td class="detay-label-col">İlk Çalışma Tarihi</td>
                  <td class="detay-val-col" id="d-first-work-date">12.03.2010</td>
                  <td class="detay-label-col">Son Çalışma Tarihi</td>
                  <td class="detay-val-col" id="d-last-work-date">-</td>
                </tr>
                <tr>
                  <td class="detay-label-col">Toplam Sipariş Sayısı</td>
                  <td class="detay-val-col" id="d-total-orders">86</td>
                  <td class="detay-label-col">Toplam Sipariş Tutarı</td>
                  <td class="detay-val-col detay-spend-val" id="d-total-spend">12.600.000 TL</td>
                </tr>
              </tbody></table>
            </div>
          </div>

          <!-- Right Column (40%) -->
          <div>
            <!-- İletişim Bilgileri Card -->
            <div class="detay-card">
              <div class="detay-card-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="phone" aria-hidden="true" class="lucide lucide-phone detay-icon-18"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg> İletişim Bilgileri
              </div>
              <table class="detay-info-table">
                <tbody><tr>
                  <td class="detay-contact-label-cell">
                    <div class="detay-contact-icon-label">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="phone" aria-hidden="true" class="lucide lucide-phone detay-icon-14"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg> Telefon
                    </div>
                  </td>
                  <td class="detay-val-col detay-val-phone" id="d-contact-phone">+90 262 123 45 67</td>
                </tr>
                <tr>
                  <td class="detay-contact-val-cell">
                    <div class="detay-contact-icon-label">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="mail" aria-hidden="true" class="lucide lucide-mail detay-icon-14"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg> E-posta
                    </div>
                  </td>
                  <td class="detay-val-col">
                    <a href="#" id="d-contact-email" class="detay-primary-link">info@abcmakine.com.tr</a>
                  </td>
                </tr>
                <tr>
                  <td class="detay-contact-val-cell">
                    <div class="detay-contact-icon-label">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="map-pin" aria-hidden="true" class="lucide lucide-map-pin detay-icon-14"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> Adres
                    </div>
                  </td>
                  <td class="detay-val-col detay-val-address" id="d-contact-address">
                    Organize Sanayi Bölgesi, 2. Cad. No:15<br>41400 Gebze / Kocaeli / Türkiye
                  </td>
                </tr>
              </tbody></table>
            </div>

            <!-- Performans Özeti Card -->
            <div class="detay-card no-margin">
              <div class="detay-card-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="bar-chart-2" aria-hidden="true" class="lucide lucide-bar-chart-2 detay-icon-18"><path d="M5 21v-6"></path><path d="M12 21V3"></path><path d="M19 21V9"></path></svg> Performans Özeti
              </div>
              <div class="detay-flex-column">
                <div class="detay-score-row">
                  <span class="detay-text-main-500">Genel Performans Skoru</span>
                  <div class="detay-flex-gap-8">
                    <span class="detay-score-badge detay-score-badge-success" id="d-perf-score-badge">96,5</span>
                    <span class="detay-score-text-val" id="d-perf-score-text">Mükemmel</span>
                  </div>
                </div>
                <div class="detay-score-row">
                  <span class="detay-subscore-label">Zamanında Teslimat</span>
                  <div class="detay-flex-gap-8">
                    <span class="detay-score-badge detay-score-badge-success" id="d-perf-deliv-badge">98,0</span>
                    <span class="detay-subscore-val">Mükemmel</span>
                  </div>
                </div>
                <div class="detay-score-row">
                  <span class="detay-subscore-label">Kalite</span>
                  <div class="detay-flex-gap-8">
                    <span class="detay-score-badge detay-score-badge-success" id="d-perf-qual-badge">95,0</span>
                    <span class="detay-subscore-val">Mükemmel</span>
                  </div>
                </div>
                <div class="detay-score-row">
                  <span class="detay-subscore-label">Hizmet</span>
                  <div class="detay-flex-gap-8">
                    <span class="detay-score-badge detay-score-badge-success" id="d-perf-serv-badge">94,0</span>
                    <span class="detay-subscore-val">Mükemmel</span>
                  </div>
                </div>
                <div class="detay-score-row">
                  <span class="detay-subscore-label">Fiyat</span>
                  <div class="detay-flex-gap-8">
                    <span class="detay-score-badge detay-score-badge-success" id="d-perf-price-badge">99,0</span>
                    <span class="detay-subscore-val">Mükemmel</span>
                  </div>
                </div>
              </div>
              <button type="button" class="btn btn-secondary detay-all-audits-btn">
                Tüm Performans Geçmişini Gör <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right detay-icon-14"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Son 5 Denetim section -->
        <div class="detay-card">
          <div class="detay-card-title margin-20">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clipboard-list" aria-hidden="true" class="lucide lucide-clipboard-list detay-icon-18"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg> Son 5 Denetim
          </div>
          <div class="detay-table-responsive">
            <table class="audit-history-table">
              <thead>
                <tr>
                  <th>Denetim No</th>
                  <th>Denetim Türü</th>
                  <th>Denetim Tarihi</th>
                  <th>Denetçi</th>
                  <th>Sonuç</th>
                  <th>Performans Skoru</th>
                  <th>Durum</th>
                  <th class="detay-th-w40"></th>
                </tr>
              </thead>
              <tbody id="d-audit-history-body">
                <tr>
                  <td class="detay-td-bold-main">DNM-2024-032</td>
                  <td>Süreç Denetimi</td>
                  <td>05.05.2024</td>
                  <td>
                    <div class="detay-flex-gap-8">
                      <img class="audit-avatar" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&amp;fit=crop" alt="avatar">
                      <span class="detay-text-main-500">Mehmet Kaya</span>
                    </div>
                  </td>
                  <td>
                    <span class="badge badge-success">Başarılı</span>
                  </td>
                  <td>
                    <div class="detay-audit-score-circle">
                      96,5
                    </div>
                  </td>
                  <td>
                    <div class="detay-audit-status-completed">
                      <span class="status-dot active"></span> <span>Tamamlandı</span>
                    </div>
                  </td>
                  <td class="detay-audit-chevron-cell">&gt;</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Center Close Button -->
        <div class="detay-bottom-close-wrapper">
          <button class="btn btn-secondary detay-bottom-close-btn" id="detay-close-btn">
            Kapat
          </button>
        </div>
      </div>
`;
