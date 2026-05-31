// ==========================================
// VIEW MODULE: view-iletisim
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-iletisim'] = `\
<div class="view-container is-padding-24px-32px-overflow-y-077af8" id="view-iletisim">
        <div class="iletisim-layout">

          <!-- Top Action Bar (New Message) -->
          <div class="is-display-flex-justify-content-s-7bb305">
            <div class="is-display-flex-align-items-cente-abe7b6">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="home" aria-hidden="true" class="lucide lucide-home is-width-12px-height-12px-559ebd"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
              <span>Merkez</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-10px-height-10px-ca2b55"><path d="m9 18 6-6-6-6"></path></svg>
              <span class="is-color-primary-font-weight-600-29bf7b">İletişim &amp; Bildirimler</span>
            </div>
            <button class="btn btn-primary is-padding-8px-16px-font-weight-1509da" id="iletisim-btn-compose">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus is-width-16px-height-16px-bac159"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
              <span>Yeni İleti Oluştur</span>
            </button>
          </div>

          <!-- KPI Row -->
          <div class="iletisim-kpis">
            <div class="iletisim-kpi-card">
              <div class="iletisim-kpi-info">
                <span class="iletisim-kpi-title">Tüm İletiler</span>
                <span class="iletisim-kpi-value" id="kpi-total-messages">128</span>
                <span class="iletisim-kpi-trend up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>%18.3</span>
                  <span class="iletisim-kpi-trend-sub">Bu Dönem</span>
                </span>
              </div>
              <div class="iletisim-kpi-icon blue">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="mail" aria-hidden="true" class="lucide lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
              </div>
            </div>
            <div class="iletisim-kpi-card">
              <div class="iletisim-kpi-info">
                <span class="iletisim-kpi-title">Okunmamış</span>
                <span class="iletisim-kpi-value" id="kpi-unread-messages">16</span>
                <span class="iletisim-kpi-trend up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>%14.3</span>
                  <span class="iletisim-kpi-trend-sub">Toplam</span>
                </span>
              </div>
              <div class="iletisim-kpi-icon green">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="inbox" aria-hidden="true" class="lucide lucide-inbox"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>
              </div>
            </div>
            <div class="iletisim-kpi-card">
              <div class="iletisim-kpi-info">
                <span class="iletisim-kpi-title">Bekleyen Yanıtlar</span>
                <span class="iletisim-kpi-value" id="kpi-pending-replies">8</span>
                <span class="iletisim-kpi-trend down is-color-danger-52b1c0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>%33.3</span>
                  <span class="iletisim-kpi-trend-sub">Toplam</span>
                </span>
              </div>
              <div class="iletisim-kpi-icon red">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
              </div>
            </div>
            <div class="iletisim-kpi-card">
              <div class="iletisim-kpi-info">
                <span class="iletisim-kpi-title">Gönderilen</span>
                <span class="iletisim-kpi-value" id="kpi-sent-messages">72</span>
                <span class="iletisim-kpi-trend up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up is-width-12px-height-12px-559ebd"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>%12.5</span>
                  <span class="iletisim-kpi-trend-sub">Toplam</span>
                </span>
              </div>
              <div class="iletisim-kpi-icon purple">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="send" aria-hidden="true" class="lucide lucide-send"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>
              </div>
            </div>
            <div class="iletisim-kpi-card">
              <div class="iletisim-kpi-info">
                <span class="iletisim-kpi-title">Bildirimler</span>
                <span class="iletisim-kpi-value" id="kpi-total-notifications">54</span>
                <span class="iletisim-kpi-trend down">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-down" aria-hidden="true" class="lucide lucide-trending-down is-width-12px-height-12px-559ebd"><path d="M16 17h6v-6"></path><path d="m22 17-8.5-8.5-5 5L2 7"></path></svg>
                  <span>%8.7</span>
                  <span class="iletisim-kpi-trend-sub">Bu Dönem</span>
                </span>
              </div>
              <div class="iletisim-kpi-icon orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="bell" aria-hidden="true" class="lucide lucide-bell"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
              </div>
            </div>
          </div>

          <!-- Main Grid Layout -->
          <div class="iletisim-main-layout">
            <!-- 1. Column: Folders & Labels -->
            <div class="iletisim-folders-pane">
              <div>
                <div class="iletisim-pane-title">Klasörler</div>
                <div class="iletisim-folder-list" id="iletisim-folders-list">
                  <div class="iletisim-folder-item active" data-folder="gelen">
                    <div class="iletisim-folder-label-group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="inbox" aria-hidden="true" class="lucide lucide-inbox"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path></svg>
                      <span>Gelen Kutusu</span>
                    </div>
                    <span class="iletisim-folder-count" id="count-gelen">16</span>
                  </div>
                  <div class="iletisim-folder-item" data-folder="gonderilen">
                    <div class="iletisim-folder-label-group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="send" aria-hidden="true" class="lucide lucide-send"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>
                      <span>Gönderilen</span>
                    </div>
                    <span class="iletisim-folder-count" id="count-gonderilen">72</span>
                  </div>
                  <div class="iletisim-folder-item" data-folder="taslaklar">
                    <div class="iletisim-folder-label-group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="file-text" aria-hidden="true" class="lucide lucide-file-text"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path><path d="M14 2v5a1 1 0 0 0 1 1h5"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
                      <span>Taslaklar</span>
                    </div>
                    <span class="iletisim-folder-count" id="count-taslaklar">5</span>
                  </div>
                  <div class="iletisim-folder-item" data-folder="arsiv">
                    <div class="iletisim-folder-label-group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="archive" aria-hidden="true" class="lucide lucide-archive"><rect width="20" height="5" x="2" y="3" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="M10 12h4"></path></svg>
                      <span>Arşiv</span>
                    </div>
                    <span class="iletisim-folder-count" id="count-arsiv">35</span>
                  </div>
                  <div class="iletisim-folder-item" data-folder="cop">
                    <div class="iletisim-folder-label-group">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      <span>Çöp Kutusu</span>
                    </div>
                    <span class="iletisim-folder-count" id="count-cop">2</span>
                  </div>
                </div>
              </div>

              <div>
                <div class="iletisim-pane-title">Etiketler</div>
                <div class="iletisim-label-list" id="iletisim-labels-list">
                  <div class="iletisim-label-item" data-label="denetim">
                    <div class="iletisim-folder-label-group">
                      <span class="iletisim-label-color denetim"></span>
                      <span>Denetim</span>
                    </div>
                    <span class="iletisim-folder-count" id="label-count-denetim">28</span>
                  </div>
                  <div class="iletisim-label-item" data-label="uygunsuzluk">
                    <div class="iletisim-folder-label-group">
                      <span class="iletisim-label-color uygunsuzluk"></span>
                      <span>Uygunsuzluk</span>
                    </div>
                    <span class="iletisim-folder-count" id="label-count-uygunsuzluk">24</span>
                  </div>
                  <div class="iletisim-label-item" data-label="düzeltici-faaliyet">
                    <div class="iletisim-folder-label-group">
                      <span class="iletisim-label-color düzeltici-faaliyet"></span>
                      <span>Düzeltici Faaliyet</span>
                    </div>
                    <span class="iletisim-folder-count" id="label-count-capa">18</span>
                  </div>
                  <div class="iletisim-label-item" data-label="genel">
                    <div class="iletisim-folder-label-group">
                      <span class="iletisim-label-color genel"></span>
                      <span>Genel</span>
                    </div>
                    <span class="iletisim-folder-count" id="label-count-genel">31</span>
                  </div>
                  <div class="iletisim-label-item" data-label="diğer">
                    <div class="iletisim-folder-label-group">
                      <span class="iletisim-label-color diğer"></span>
                      <span>Diğer</span>
                    </div>
                    <span class="iletisim-folder-count" id="label-count-diger">27</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 2. Column: Messages List -->
            <div class="iletisim-messages-pane">
              <div class="iletisim-messages-header">
                <div class="iletisim-search-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="search" aria-hidden="true" class="lucide lucide-search"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>
                  <input type="text" class="iletisim-search-input" id="iletisim-search-input" placeholder="İleti ara...">
                </div>
                <div class="iletisim-filter-row">
                  <select class="iletisim-filter-select" id="iletisim-filter-status">
                    <option value="all">Tüm İletiler</option>
                    <option value="unread">Okunmamışlar</option>
                    <option value="read">Okunmuşlar</option>
                  </select>
                  <select class="iletisim-filter-select" id="iletisim-filter-sort">
                    <option value="newest">En Yeni</option>
                    <option value="oldest">En Eski</option>
                  </select>
                </div>
              </div>

              <div class="iletisim-message-list-container" id="iletisim-message-list">
                <!-- Populated dynamically via JS -->
              </div>

              <div class="iletisim-messages-footer">
                <span class="iletisim-pagination-text" id="iletisim-pagination-text">1-8 / 16 ileti</span>
                <div class="iletisim-pagination-buttons">
                  <button class="table-action-btn" id="iletisim-prev-page">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-left" aria-hidden="true" class="lucide lucide-chevron-left is-width-14px-height-14px-dea3b8"><path d="m15 18-6-6 6-6"></path></svg>
                  </button>
                  <button class="table-action-btn" id="iletisim-next-page">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="chevron-right" aria-hidden="true" class="lucide lucide-chevron-right is-width-14px-height-14px-dea3b8"><path d="m9 18 6-6-6-6"></path></svg>
                  </button>
                  <select class="iletisim-filter-select is-padding-2px-4px-font-size-d85dfb" id="iletisim-page-size">
                    <option value="8">8 / sf</option>
                    <option value="12">12 / sf</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- 3. Column: Message Details -->
            <div class="iletisim-details-pane" id="iletisim-message-details">
              <!-- Rendered dynamically or displays empty state -->
              <div class="iletisim-details-empty">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="mail" aria-hidden="true" class="lucide lucide-mail"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg>
                <h3 class="is-font-size-14px-font-weight-7e93ee">İleti Seçilmedi</h3>
                <p class="is-font-size-12px-max-width-3f27cd">Detayları ve yazışma geçmişini görüntülemek için listeden
                  bir ileti seçin.</p>
              </div>
            </div>
          </div>

          <!-- Bottom Notifications Panel -->
          <div class="iletisim-notifications-pane">
            <div class="iletisim-notif-header">
              <h3 class="iletisim-notif-title">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="bell" aria-hidden="true" class="lucide lucide-bell is-width-16px-height-16px-bac159"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
                <span>Son Sistem Bildirimleri</span>
              </h3>
              <a href="#" class="iletisim-notif-link" id="iletisim-notif-all">Tüm Bildirimleri Görüntüle</a>
            </div>
            <div class="iletisim-notif-grid" id="iletisim-notifications-grid">
              <!-- Rendered dynamically -->
            </div>
          </div>

        </div>
      </div>
`;
