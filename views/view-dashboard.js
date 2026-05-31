// ==========================================
// VIEW MODULE: view-dashboard
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-dashboard'] = `\
<div class="view-container active-view" id="view-dashboard">
        <div class="dashboard-grid">
          <!-- Metric KPI Row -->
          <div class="kpi-row">
            <!-- Card 1: Toplam Tedarikçi -->
            <div class="kpi-card">
              <div class="kpi-card-header">
                <span class="kpi-title">Toplam Tedarikçi</span>
                <div class="kpi-icon-container blue">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="users" aria-hidden="true" class="lucide lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
                </div>
              </div>
              <div class="kpi-value" id="kpi-total-suppliers">128</div>
              <div class="kpi-subtext">
                <div class="kpi-detail-pills">
                  <div class="kpi-pill">Aktif: <span class="u-69125006" id="kpi-active-suppliers">112</span>
                  </div>
                  <div class="kpi-pill">Pasif: <span class="u-24d1223a" id="kpi-passive-suppliers">16</span></div>
                </div>
              </div>
            </div>
            <!-- Card 2: Ortalama Performans Puanı -->
            <div class="kpi-card">
              <div class="kpi-card-header">
                <span class="kpi-title">Ortalama Performans Puanı</span>
                <div class="kpi-icon-container green">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="award" aria-hidden="true" class="lucide lucide-award"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>
                </div>
              </div>
              <div class="kpi-value" id="kpi-avg-score">84,7</div>
              <div class="kpi-subtext">
                <span class="trend-indicator up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up u-dea3b8f5"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>5,6 puan</span>
                </span>
                <span class="u-eb76047b">(önceki döneme göre)</span>
              </div>
            </div>
            <!-- Card 3: Denetim Sayısı -->
            <div class="kpi-card">
              <div class="kpi-card-header">
                <span class="kpi-title">Denetim Sayısı</span>
                <div class="kpi-icon-container purple">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clipboard-list" aria-hidden="true" class="lucide lucide-clipboard-list"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>
                </div>
              </div>
              <div class="kpi-value" id="kpi-total-audits">24</div>
              <div class="kpi-subtext">
                <div class="kpi-detail-pills">
                  <div class="kpi-pill">Planlanan: <span id="kpi-planned-audits">10</span></div>
                  <div class="kpi-pill">Tamamlanan: <span id="kpi-completed-audits">14</span></div>
                </div>
              </div>
            </div>
            <!-- Card 4: Uygunsuzluk Sayısı -->
            <div class="kpi-card u-26590802" data-target-view="uygunsuzluklar">
              <div class="kpi-card-header">
                <span class="kpi-title">Uygunsuzluk Sayısı</span>
                <div class="kpi-icon-container red">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-triangle" aria-hidden="true" class="lucide lucide-alert-triangle"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
                </div>
              </div>
              <div class="kpi-value" id="kpi-total-ncs">36</div>
              <div class="kpi-subtext">
                <div class="kpi-detail-pills">
                  <div class="kpi-pill">Açık: <span class="u-52b1c06a" id="kpi-open-ncs">18</span></div>
                  <div class="kpi-pill">Kapalı: <span class="u-69125006" id="kpi-closed-ncs">18</span></div>
                </div>
              </div>
            </div>
            <!-- Card 5: Zamanında Teslimat Oranı -->
            <div class="kpi-card">
              <div class="kpi-card-header">
                <span class="kpi-title">Zamanında Teslimat Oranı</span>
                <div class="kpi-icon-container orange">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="clock" aria-hidden="true" class="lucide lucide-clock"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg>
                </div>
              </div>
              <div class="kpi-value" id="kpi-delivery-rate">92,4%</div>
              <div class="kpi-subtext">
                <span class="trend-indicator up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trending-up" aria-hidden="true" class="lucide lucide-trending-up u-dea3b8f5"><path d="M16 7h6v6"></path><path d="m22 7-8.5 8.5-5-5L2 17"></path></svg>
                  <span>3,2%</span>
                </span>
                <span class="u-eb76047b">(önceki döneme göre)</span>
              </div>
            </div>
          </div>
          <!-- Charts Layout Row -->
          <div class="charts-row">
            <!-- Chart 1: Performans Puanı Dağılımı -->
            <div class="chart-card">
              <div class="chart-header">
                <h3 class="chart-title">Performans Puanı Dağılımı</h3>
              </div>
              <div class="doughnut-wrapper">
                <div class="doughnut-container">
                  <canvas id="doughnut-distribution" width="440" height="180" style="display: block; box-sizing: border-box; height: 180px; width: 440.4px;"></canvas>
                </div>
                <div class="doughnut-legend" id="doughnut-legend-container"><div class="doughnut-legend-item">
          <div class="legend-label-group">
            <div class="legend-color-dot" style="background-color: #10b981;"></div>
            <span class="legend-label">90 - 100 (Mükemmel)</span>
          </div>
          <div class="legend-values">
            <span>45</span>
            <span class="legend-percentage">(35%)</span>
          </div>
        </div><div class="doughnut-legend-item">
          <div class="legend-label-group">
            <div class="legend-color-dot" style="background-color: #1e6ffd;"></div>
            <span class="legend-label">75 - 89 (İyi)</span>
          </div>
          <div class="legend-values">
            <span>50</span>
            <span class="legend-percentage">(39%)</span>
          </div>
        </div><div class="doughnut-legend-item">
          <div class="legend-label-group">
            <div class="legend-color-dot" style="background-color: #f59e0b;"></div>
            <span class="legend-label">60 - 74 (Orta)</span>
          </div>
          <div class="legend-values">
            <span>20</span>
            <span class="legend-percentage">(16%)</span>
          </div>
        </div><div class="doughnut-legend-item">
          <div class="legend-label-group">
            <div class="legend-color-dot" style="background-color: #ef4444;"></div>
            <span class="legend-label">0 - 59 (Zayıf)</span>
          </div>
          <div class="legend-values">
            <span>13</span>
            <span class="legend-percentage">(10%)</span>
          </div>
        </div></div>
              </div>
              <a class="chart-link" data-target-view="analiz" href="#">
                <span>Detaylı Analiz</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right u-dea3b8f5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
            <!-- Chart 2: Performans Puanı Trendi -->
            <div class="chart-card">
              <div class="chart-header">
                <h3 class="chart-title">Performans Puanı Trendi</h3>
                <div class="chart-header-actions">
                  <select class="chart-select" id="trend-period-select">
                    <option value="aylik">Aylık</option>
                    <option value="haftalik">Haftalık</option>
                    <option value="yillik">Yıllık</option>
                  </select>
                </div>
              </div>
              <div class="trend-wrapper">
                <canvas id="line-trend-chart" width="484" height="319" style="display: block; box-sizing: border-box; height: 319px; width: 484.9px;"></canvas>
              </div>
            </div>
            <!-- Chart 3: Performans Kriterlerine Göre Dağılım -->
            <div class="chart-card">
              <div class="chart-header">
                <h3 class="chart-title">Performans Kriterlerine Göre Dağılım</h3>
              </div>
              <div class="criteria-list" id="criteria-list-container"><div class="criteria-item">
          <div class="criteria-info">
            <span class="criteria-name">Zamanında Teslimat</span>
            <span class="criteria-value">92,4%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 92.4%; background-color: rgb(16, 185, 129);"></div>
          </div>
        </div><div class="criteria-item">
          <div class="criteria-info">
            <span class="criteria-name">Kalite</span>
            <span class="criteria-value">88,7%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 88.7%; background-color: rgb(30, 111, 253);"></div>
          </div>
        </div><div class="criteria-item">
          <div class="criteria-info">
            <span class="criteria-name">Fiyat</span>
            <span class="criteria-value">81,3%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 81.3%; background-color: rgb(245, 158, 11);"></div>
          </div>
        </div><div class="criteria-item">
          <div class="criteria-info">
            <span class="criteria-name">Hizmet</span>
            <span class="criteria-value">85,6%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 85.6%; background-color: rgb(139, 92, 246);"></div>
          </div>
        </div><div class="criteria-item">
          <div class="criteria-info">
            <span class="criteria-name">Dokümantasyon</span>
            <span class="criteria-value">78,9%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 78.9%; background-color: rgb(20, 184, 166);"></div>
          </div>
        </div></div>
              <a class="chart-link" data-target-view="analiz" href="#">
                <span>Tüm Kriterler</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right u-dea3b8f5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
          </div>
          <!-- Bottom Details Tables Grid -->
          <div class="details-row">
            <!-- Left Card: En İyi Performans Gösteren Tedarikçiler -->
            <div class="details-card">
              <div class="details-card-header">
                <h3 class="details-card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="star" aria-hidden="true" class="lucide lucide-star u-ce012031"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></svg>
                  <span>En İyi Performans Gösteren Tedarikçiler</span>
                </h3>
              </div>
              <div class="premium-table-wrapper">
                <table class="premium-table">
                  <thead>
                    <tr>
                      <th class="u-5dd1ebf9">Tedarikçi</th>
                      <th></th>
                      <th>Kategori</th>
                      <th class="u-672b5a65">Puan</th>
                      <th class="u-41414d8d">Trend</th>
                    </tr>
                  </thead>
                  <tbody id="top-suppliers-tbody"><tr>
          <td class="td-rank">1</td>
          <td class="td-supplier">ABC Makine Ltd.</td>
          <td class="td-category">Makine &amp; Ekipman</td>
          <td class="td-score">96,5</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 14,17.294117647058822 28,12.588235294117647 42,14.941176470588236 56,7.882352941176469 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">2</td>
          <td class="td-supplier">XYZ Elektronik A.Ş.</td>
          <td class="td-category">Elektronik</td>
          <td class="td-score">94,1</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 14,17.604395604395602 28,19.8021978021978 42,13.208791208791203 56,6.615384615384606 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">3</td>
          <td class="td-supplier">Kalite Parça San. ve Tic. Ltd.</td>
          <td class="td-category">Otomotiv</td>
          <td class="td-score">92,3</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,17.348837209302324 14,22 28,12.697674418604645 42,17.348837209302324 56,8.046511627906968 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">4</td>
          <td class="td-supplier">Tekno Endüstri A.Ş.</td>
          <td class="td-category">Endüstriyel</td>
          <td class="td-score">90,4</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 14,14.857142857142861 28,17.23809523809524 42,7.714285714285722 56,5.333333333333343 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">5</td>
          <td class="td-supplier">Mekanik Sistemler Ltd.</td>
          <td class="td-category">Makine &amp; Ekipman</td>
          <td class="td-score">89,7</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 14,17.876288659793815 28,11.690721649484539 42,13.752577319587632 56,7.567010309278356 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">6</td>
          <td class="td-supplier">Global Metal San. A.Ş.</td>
          <td class="td-category">Otomotiv</td>
          <td class="td-score">58,2</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,2 14,8.666666666666668 28,15.333333333333336 42,18.666666666666668 56,22 70,21.333333333333325"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="21.333333333333325" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">7</td>
          <td class="td-supplier">Precision Tools Ltd.</td>
          <td class="td-category">Endüstriyel</td>
          <td class="td-score">72,6</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,2 14,7 28,17 42,12 56,22 70,19.00000000000003"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="19.00000000000003" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">8</td>
          <td class="td-supplier">Lojistik Partner A.Ş.</td>
          <td class="td-category">Hizmet</td>
          <td class="td-score">82,1</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 14,12.243902439024378 28,17.12195121951219 42,7.365853658536565 56,2.487804878048756 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">9</td>
          <td class="td-supplier">Tekstil Dünyası Ltd.</td>
          <td class="td-category">Tekstil</td>
          <td class="td-score">65,4</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,2 14,7 28,17 42,12 56,22 70,14.999999999999972"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="14.999999999999972" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">10</td>
          <td class="td-supplier">Gıda Lojistik A.Ş.</td>
          <td class="td-category">Hizmet</td>
          <td class="td-score">44,8</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,2 14,9.692307692307686 28,13.538461538461531 42,17.384615384615376 56,21.23076923076922 70,22"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="22" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr><tr>
          <td class="td-rank">11</td>
          <td class="td-supplier">ljljşlj</td>
          <td class="td-category">Hammadde</td>
          <td class="td-score">85</td>
          <td class="u-36c2cc87">
            
        <svg class="sparkline-svg" viewBox="0 0 70 24">
          <polyline points="0,22 35,10 70,2"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="70" cy="2" r="2" fill="var(--success)"></circle>
        </svg>
      
          </td>
        </tr></tbody>
                </table>
              </div>
              <a class="chart-link u-a0db7fe1" data-target-view="tedarikciler" href="#">
                <span>Tüm Tedarikçiler</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-right" aria-hidden="true" class="lucide lucide-arrow-right u-dea3b8f5"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </a>
            </div>
            <!-- Middle Card: Yaklaşan Denetimler -->
            <div class="details-card">
              <div class="details-card-header">
                <h3 class="details-card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="calendar" aria-hidden="true" class="lucide lucide-calendar u-9ce2553b"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                  <span>Yaklaşan Denetimler</span>
                </h3>
                <a class="details-card-link" data-target-view="denetim-takvimi" href="#">Tümünü Gör →</a>
              </div>
              <div class="audit-list" id="upcoming-audits-list"><div class="audit-item">
          <div class="audit-date-box">
            <span class="audit-day">05</span>
            <span class="audit-month">Haz</span>
          </div>
          <div class="audit-info">
            <span class="audit-supplier">ABC Makine Ltd.</span>
            <div class="audit-meta">
              <span>Düzenli Denetim</span>
              <span class="audit-bullet"></span>
              <span>Denetçi: Mehmet Demir</span>
            </div>
          </div>
          <span class="badge planned">Planlandı</span>
        </div><div class="audit-item">
          <div class="audit-date-box">
            <span class="audit-day">07</span>
            <span class="audit-month">Haz</span>
          </div>
          <div class="audit-info">
            <span class="audit-supplier">XYZ Elektronik A.Ş.</span>
            <div class="audit-meta">
              <span>Süreç Denetimi</span>
              <span class="audit-bullet"></span>
              <span>Denetçi: Ayşe Kara</span>
            </div>
          </div>
          <span class="badge planned">Planlandı</span>
        </div><div class="audit-item">
          <div class="audit-date-box">
            <span class="audit-day">12</span>
            <span class="audit-month">Haz</span>
          </div>
          <div class="audit-info">
            <span class="audit-supplier">Kalite Parça San. ve Tic. Ltd.</span>
            <div class="audit-meta">
              <span>Sistem Denetimi</span>
              <span class="audit-bullet"></span>
              <span>Denetçi: Ali Yılmaz</span>
            </div>
          </div>
          <span class="badge planned">Planlandı</span>
        </div></div>
            </div>
            <!-- Right Card: Son Uygunsuzluklar -->
            <div class="details-card">
              <div class="details-card-header">
                <h3 class="details-card-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="alert-circle" aria-hidden="true" class="lucide lucide-alert-circle u-cb20f2f4"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>
                  <span>Son Uygunsuzluklar</span>
                </h3>
                <a class="details-card-link" data-target-view="duzeltici-faaliyetler" href="#">Tümünü Gör →</a>
              </div>
              <div class="nc-list" id="recent-ncs-list"><div class="nc-item">
          <div class="nc-content">
            <span class="nc-title">ABC Makine Ltd. - Kaynak İzlenebilirliği Eksikliği</span>
            <div class="nc-meta">
              <span>Kalite</span>
              <span class="audit-bullet"></span>
              <span>29.05.2024</span>
            </div>
          </div>
          <span class="badge high">Yüksek</span>
        </div><div class="nc-item">
          <div class="nc-content">
            <span class="nc-title">Tekno Endüstri A.Ş. - İş Güvenliği Talimatı Eksik</span>
            <div class="nc-meta">
              <span>İSG</span>
              <span class="audit-bullet"></span>
              <span>27.05.2024</span>
            </div>
          </div>
          <span class="badge medium">Orta</span>
        </div><div class="nc-item">
          <div class="nc-content">
            <span class="nc-title">XYZ Elektronik A.Ş. - Sertifika Geçerlilik Süresi Doldu</span>
            <div class="nc-meta">
              <span>Dokümantasyon</span>
              <span class="audit-bullet"></span>
              <span>25.05.2024</span>
            </div>
          </div>
          <span class="badge medium">Orta</span>
        </div><div class="nc-item">
          <div class="nc-content">
            <span class="nc-title">Mekanik Sistemler Ltd. - Teslimat Gecikmesi</span>
            <div class="nc-meta">
              <span>Teslimat</span>
              <span class="audit-bullet"></span>
              <span>24.05.2024</span>
            </div>
          </div>
          <span class="badge low">Düşük</span>
        </div></div>
            </div>
          </div>
        </div>
      </div>
`;
