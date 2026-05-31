// ==========================================
// VIEW MODULE: view-surec-editoru2 (AntV X6)
// ==========================================
window.AppViews = window.AppViews || {};
window.AppViews['view-surec-editoru2'] = `\
<div class="view-container" id="view-surec-editoru2">
        <style>
          /* CSS overrides to hide the extra selection/transform dashed borders and style corner handles */
          #view-surec-editoru2 .x6-widget-transform {
            border: none !important;
            outline: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          #view-surec-editoru2 .x6-widget-selection,
          #view-surec-editoru2 .x6-widget-selection-box {
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
          }
          #view-surec-editoru2 .x6-widget-transform > div {
            border: 2px solid #3b82f6 !important;
            background-color: #ffffff !important;
            width: 10px !important;
            height: 10px !important;
            border-radius: 50% !important;
            box-shadow: 0 2px 4px rgba(0,0,0,0.15) !important;
          }
          #view-surec-editoru2 .x6-widget-transform > div:hover {
            background-color: #3b82f6 !important;
          }
        </style>
        <!-- Editor Header Bar -->
        <div class="editor-header">
          <div class="editor-header-left">
            <button class="btn btn-secondary btn-back-to-ayarlar" id="editor-btn-back2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="arrow-left" aria-hidden="true" class="lucide lucide-arrow-left"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg>
              <span>Geri Dön</span>
            </button>
            <div class="editor-header-divider"></div>
            <div>
              <h2 class="editor-title">Süreç Çizim Editörü v2 (X6)</h2>
              <p class="editor-subtitle">Düzeltici Faaliyet İş Akış Şablonu (AntV X6 Motoru)</p>
            </div>
          </div>

          <div class="editor-header-actions">
            <!-- Undo/Redo & Utility Actions -->
            <div class="editor-toolbar-group">
              <button class="editor-tool-btn" id="editor-btn-undo2" title="Geri Al">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="undo-2" aria-hidden="true" class="lucide lucide-undo-2"><path d="M9 14 4 9l5-5"></path><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"></path></svg>
              </button>
              <button class="editor-tool-btn" id="editor-btn-redo2" title="Yinele">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="redo-2" aria-hidden="true" class="lucide lucide-redo-2"><path d="m15 14 5-5-5-5"></path><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"></path></svg>
              </button>
            </div>

            <div class="editor-header-divider"></div>

            <button class="btn btn-secondary" id="editor-btn-clear2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span>Temizle</span>
            </button>
            <button class="btn btn-secondary" id="editor-btn-preview2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="eye" aria-hidden="true" class="lucide lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path><circle cx="12" cy="12" r="3"></circle></svg>
              <span>Önizleme</span>
            </button>
            <button class="btn btn-secondary" id="editor-btn-export-pdf2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="download" aria-hidden="true" class="lucide lucide-download"><path d="M12 15V3"></path><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m7 10 5 5 5-5"></path></svg>
              <span>PDF İndir</span>
            </button>
            <button class="btn btn-secondary" id="editor-btn-export-png2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="image" aria-hidden="true" class="lucide lucide-image"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
              <span>PNG İndir</span>
            </button>
            <button class="btn btn-primary" id="editor-btn-save2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="save" aria-hidden="true" class="lucide lucide-save"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"></path><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"></path><path d="M7 3v4a1 1 0 0 0 1 1h7"></path></svg>
              <span>Kaydet</span>
            </button>
          </div>
        </div>

        <div class="editor-main-layout">
          <!-- Left Sidebar: Tools & Shapes -->
          <div class="editor-sidebar-left">
            <!-- Shapes Section -->
            <div class="editor-panel-section">
              <h3 class="editor-section-title">Şekiller</h3>
              <div class="editor-shapes-grid">
                <div class="editor-palette-item shape-start" data-shape-type="start" draggable="true">
                  <div class="palette-shape shape-preview-start"></div>
                  <span>Başlangıç / Bitiş</span>
                </div>
                <div class="editor-palette-item shape-process" data-shape-type="process" draggable="true">
                  <div class="palette-shape shape-preview-process"></div>
                  <span>Süreç (Faaliyet)</span>
                </div>
                <div class="editor-palette-item shape-decision" data-shape-type="decision" draggable="true">
                  <div class="palette-shape shape-preview-decision"></div>
                  <span>Karar</span>
                </div>
                <div class="editor-palette-item shape-subprocess" data-shape-type="subprocess" draggable="true">
                  <div class="palette-shape shape-preview-subprocess"></div>
                  <span>Alt Süreç</span>
                </div>
                <div class="editor-palette-item shape-document" data-shape-type="document" draggable="true">
                  <div class="palette-shape shape-preview-document"></div>
                  <span>Doküman</span>
                </div>
                <div class="editor-palette-item shape-data" data-shape-type="data" draggable="true">
                  <div class="palette-shape shape-preview-data"></div>
                  <span>Veri (Veritabanı)</span>
                </div>
              </div>
            </div>

            <!-- Swimlanes Section -->
            <div class="editor-panel-section">
              <div class="editor-section-header-row">
                <h3 class="editor-section-title">Kulvar Yönetimi</h3>
                <button class="btn btn-primary btn-xs" id="editor-btn-add-lane2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="plus" aria-hidden="true" class="lucide lucide-plus"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
                  <span>Ekle</span>
                </button>
              </div>
              <div class="editor-lanes-list" id="editor-sidebar-lanes-list2">
                <!-- Dynamically populated from JS -->
              </div>
            </div>

            <!-- Minimap & View Controls (Reused UI layout, but bound to X6 graph zoom) -->
            <div class="editor-panel-section editor-section-minimap">
              <h3 class="editor-section-title">Genel Bakış</h3>
              <div class="editor-minimap-container">
                <div class="editor-minimap" id="editor-minimap2"></div>
              </div>
              <div class="editor-view-controls">
                <button class="editor-view-btn" id="editor-zoom-out2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="zoom-out" aria-hidden="true" class="lucide lucide-zoom-out"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="8" x2="14" y1="11" y2="11"></line></svg></button>
                <span class="editor-zoom-level" id="editor-zoom-text2">100%</span>
                <button class="editor-view-btn" id="editor-zoom-in2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="zoom-in" aria-hidden="true" class="lucide lucide-zoom-in"><circle cx="11" cy="11" r="8"></circle><line x1="21" x2="16.65" y1="21" y2="16.65"></line><line x1="11" x2="11" y1="8" y2="14"></line><line x1="8" x2="14" y1="11" y2="11"></line></svg></button>
                <button class="editor-view-btn" id="editor-zoom-fit2" title="Ekrana Sığdır"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="maximize" aria-hidden="true" class="lucide lucide-maximize"><path d="M8 3H5a2 2 0 0 0-2 2v3"></path><path d="M21 8V5a2 2 0 0 0-2-2h-3"></path><path d="M3 16v3a2 2 0 0 0 2 2h3"></path><path d="M16 21h3a2 2 0 0 0 2-2v-3"></path></svg></button>
              </div>
            </div>
          </div>

          <!-- Main Canvas Area -->
          <div class="editor-canvas-wrapper" id="editor-canvas-wrapper2">
            <div class="editor-canvas" id="editor-canvas2" style="position: relative; overflow: visible;">
              <!-- Swimlanes Grid Rendered in Background -->
              <div class="editor-lanes-bg" id="editor-lanes-bg2">
                <!-- Lanes are rendered here dynamically -->
              </div>
              <!-- AntV X6 Canvas Container overlay -->
              <div id="x6-graph-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 10; background: transparent;">
                <!-- Dnd Drop zone indicator -->
                <div class="editor-drop-zone-indicator" id="editor-drop-zone2">Öğeyi buraya sürükleyin</div>
              </div>
            </div>
          </div>

          <!-- Right Sidebar: Properties Panel -->
          <div class="editor-sidebar-right" id="editor-properties-panel2">
            <div class="editor-properties-empty" id="editor-properties-empty2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="info" aria-hidden="true" class="lucide lucide-info"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
              <p>Özelliklerini düzenlemek için tuvalden bir şekil veya bağlantı seçin.</p>
            </div>
            <div class="editor-properties-content hidden" id="editor-properties-content2">
              <div class="editor-properties-header">
                <h3 class="editor-properties-title">Şekil Özellikleri</h3>
                <button class="editor-prop-close" id="editor-prop-close-btn2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
              </div>
              <div class="editor-properties-body">
                <input type="hidden" id="prop-node-id2">
                <div class="editor-prop-group">
                  <label class="editor-prop-label">Şekil Tipi</label>
                  <div class="editor-prop-static-type" id="prop-node-type-badge2">-</div>
                </div>
                <div class="editor-prop-group">
                  <label class="editor-prop-label" for="prop-node-label2">Adı / Tanım</label>
                  <input type="text" id="prop-node-label2" class="editor-prop-input">
                </div>
                <div class="editor-prop-group">
                  <label class="editor-prop-label" for="prop-node-code2">Kod</label>
                  <input type="text" id="prop-node-code2" class="editor-prop-input" placeholder="Örn: S-1">
                </div>
                <div class="editor-prop-group">
                  <label class="editor-prop-label" for="prop-node-desc2">Açıklama</label>
                  <textarea id="prop-node-desc2" class="editor-prop-textarea" rows="3"></textarea>
                </div>
                <div class="editor-prop-group" style="display:none;"> <!-- Hidden for X6, we calculate lane automatically by Y position -->
                  <label class="editor-prop-label" for="prop-node-lane2">Bulunduğu Kulvar</label>
                  <select id="prop-node-lane2" class="editor-prop-select"></select>
                </div>
                <div class="editor-prop-group">
                  <label class="editor-prop-label" for="prop-node-responsible2">Sorumlu Rol / Departman</label>
                  <select id="prop-node-responsible2" class="editor-prop-select">
                    <option value="">Seçiniz...</option>
                  </select>
                </div>
                <div class="editor-prop-group">
                  <label class="editor-prop-label">Renk Teması</label>
                  <div class="editor-color-picker">
                    <button class="color-dot default active" data-color="default" title="Varsayılan"></button>
                    <button class="color-dot blue" data-color="blue" title="Mavi"></button>
                    <button class="color-dot green" data-color="green" title="Yeşil"></button>
                    <button class="color-dot orange" data-color="orange" title="Turuncu"></button>
                    <button class="color-dot red" data-color="red" title="Kırmızı"></button>
                    <button class="color-dot purple" data-color="purple" title="Mor"></button>
                  </div>
                </div>

                <div class="editor-properties-divider"></div>

                <div class="editor-prop-actions">
                  <button class="btn btn-secondary btn-full-width" id="prop-btn-delete-node2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    <span>Sil</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Add/Edit Swimlane Modal is now handled inline in the sidebar -->

        <!-- Delete Confirmation Modal -->
        <div class="modal-backdrop editor-delete-confirm-modal" id="editor-delete-confirm-modal2">
          <div class="modal-box editor-delete-confirm-box">
            <div class="editor-delete-confirm-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </div>
            <h3 id="editor-delete-confirm-title2">Öğeyi sil?</h3>
            <p id="editor-delete-confirm-desc2">Seçili öğe çizimden kaldırılacak.</p>
            <div class="editor-delete-confirm-actions">
              <button type="button" class="btn btn-secondary" id="editor-delete-confirm-cancel2">Vazgeç</button>
              <button type="button" class="btn btn-danger" id="editor-delete-confirm-ok2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                <span>Sil</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Clear Editor Confirmation Modal -->
        <div class="modal-backdrop editor-delete-confirm-modal" id="editor-clear-confirm-modal2">
          <div class="modal-box editor-delete-confirm-box">
            <div class="editor-delete-confirm-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="rotate-ccw" aria-hidden="true" class="lucide lucide-rotate-ccw"><path d="M3 2v6h6"></path><path d="M3 13a9 9 0 1 0 3-6.7L3 8"></path></svg>
            </div>
            <h3>Çizimi temizle?</h3>
            <p>Editor üzerindeki tüm semboller ve bağlantılar kaldırılacak. Kulvarlar korunacak.</p>
            <div class="editor-delete-confirm-actions">
              <button type="button" class="btn btn-secondary" id="editor-clear-confirm-cancel2">Vazgeç</button>
              <button type="button" class="btn btn-danger" id="editor-clear-confirm-ok2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="trash-2" aria-hidden="true" class="lucide lucide-trash-2"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                <span>Temizle</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Flowchart Preview Modal -->
        <div class="modal-backdrop" id="editor-preview-modal2">
          <div class="modal-box editor-preview-modal-box">
            <div class="modal-header">
              <h3>İş Akış Şablonu Önizleme v2</h3>
              <button class="modal-close-btn" id="editor-preview-modal-close2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="x" aria-hidden="true" class="lucide lucide-x"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
            </div>
            <div class="editor-preview-body">
              <div class="editor-preview-info-cards">
                <div class="preview-info-card">
                  <span class="preview-info-title">Toplam Kulvar</span>
                  <span class="preview-info-value" id="preview-total-lanes2">0</span>
                </div>
                <div class="preview-info-card">
                  <span class="preview-info-title">Toplam Süreç Adımı</span>
                  <span class="preview-info-value" id="preview-total-nodes2">0</span>
                </div>
                <div class="preview-info-card">
                  <span class="preview-info-title">Bağlantı Sayısı</span>
                  <span class="preview-info-value" id="preview-total-connections2">0</span>
                </div>
              </div>

              <div class="editor-preview-json-container">
                <div class="editor-preview-json-header">
                  <span>İş Akışı Şema Verisi (JSON)</span>
                  <button class="btn btn-secondary btn-xs" id="editor-btn-copy-json2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-lucide="copy" aria-hidden="true" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>
                    <span>Kopyala</span>
                  </button>
                </div>
                <pre class="editor-preview-json" id="editor-preview-json-data2"></pre>
              </div>
            </div>
            <div class="kullanici-modal-footer">
              <button type="button" class="btn btn-secondary" id="editor-preview-modal-ok2">Kapat</button>
            </div>
          </div>
        </div>
      </div>
`;
