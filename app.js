

// ==========================================================================
// EXTRACTED JAVASCRIPT
// ========================================================================== 



// --- Script Block 1 --- 
window.addEventListener('error', function (e) {
      const errDiv = document.createElement('div');
      errDiv.id = 'js-global-error-banner';
      errDiv.style.position = 'fixed';
      errDiv.style.top = '0';
      errDiv.style.left = '0';
      errDiv.style.right = '0';
      errDiv.style.backgroundColor = '#ef4444';
      errDiv.style.color = '#ffffff';
      errDiv.style.padding = '14px 20px';
      errDiv.style.zIndex = '999999';
      errDiv.style.fontSize = '13.5px';
      errDiv.style.fontWeight = '700';
      errDiv.style.fontFamily = 'monospace';
      errDiv.style.boxShadow = '0 6px 12px rgba(0,0,0,0.15)';
      errDiv.style.display = 'flex';
      errDiv.style.justifyContent = 'space-between';
      errDiv.style.alignItems = 'center';
      errDiv.innerHTML = '<span>🚨 JavaScript Hatası: ' + e.message + ' (' + e.filename.split("/").pop() + ':' + e.lineno + ')</span><button onclick="this.parentElement.remove()" class="u-a94f89aa">✕</button>';
      document.body.appendChild(errDiv);
    });

// REDEFINE GLOBAL WINDOW.ALERT WITH PREMIUM ENTERPRISE MODAL POPUP
window.alert = function(message) {
  // Create modal container
  const overlay = document.createElement('div');
  overlay.className = 'premium-alert-overlay';
  
  // Detect warning / success / info from message content
  const msgLower = message.toLowerCase();
  let iconHtml = '';
  let title = 'Sistem Mesajı';
  let iconClass = '';
  
  if (msgLower.includes('doldurunuz') || msgLower.includes('hata') || msgLower.includes('zorunlu') || msgLower.includes('uyarı') || msgLower.includes('seçiniz') || msgLower.includes('eksik')) {
    iconClass = 'warning';
    title = 'Uyarı';
    iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-triangle"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12" y1="17" x2="12.01" y2="17"/></svg>`;
  } else if (msgLower.includes('başarıyla') || msgLower.includes('başarı') || msgLower.includes('aktarıldı') || msgLower.includes('kaydedildi') || msgLower.includes('indirildi') || msgLower.includes('tamamlandı')) {
    iconClass = 'success';
    title = 'Başarılı';
    iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
  } else {
    iconClass = 'info';
    title = 'Bilgi';
    iconHtml = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`;
  }
  
  overlay.innerHTML = `
    <div class="premium-alert-card">
      <div class="premium-alert-header">
        <div class="premium-alert-icon-container ${iconClass}">
          ${iconHtml}
        </div>
        <h3 class="premium-alert-title">${title}</h3>
      </div>
      <div class="premium-alert-body">
        <p class="premium-alert-message">${message}</p>
      </div>
      <div class="premium-alert-footer">
        <button class="btn premium-alert-btn">Tamam</button>
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  
  // Trigger animation after append
  setTimeout(() => {
    overlay.classList.add('active');
  }, 10);
  
  // Close action
  const closeAlert = () => {
    overlay.classList.remove('active');
    overlay.classList.add('closing');
    setTimeout(() => {
      overlay.remove();
    }, 250);
  };
  
  overlay.querySelector('.premium-alert-btn').addEventListener('click', closeAlert);
  
  // Support closing by clicking on outer backdrop
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeAlert();
    }
  });
};


// --- Script Block 2 --- 
    // MOCK_DATA has been moved to mockdata.js
(function() {
      let currentStep = 1;
      window.editingSupplierId = null;

      // Localized Unit dropdown and translations helpers
      function getLocalizedUnitName(unitKey) {
        const lang = getActiveLanguage();
        const translations = window.LOCALES && window.LOCALES[lang];
        if (!translations) return unitKey;
        
        const map = {
          "Adet": translations.def_unit_piece || "Adet",
          "Metre": translations.def_unit_meter || "Metre",
          "Litre": translations.def_unit_liter || "Litre",
          "Kilogram": translations.def_unit_kg || "Kilogram",
          "Kutu": translations.def_unit_box || "Kutu",
          "Paket": translations.def_unit_pack || "Paket",
          "Set": translations.def_unit_set || "Set"
        };
        return map[unitKey] || unitKey;
      }

      function getUnitDropdownOptionsHtml(selectedValue = "") {
        const lang = getActiveLanguage();
        const defUnits = {
          "Adet": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_piece) || "Adet",
          "Metre": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_meter) || "Metre",
          "Litre": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_liter) || "Litre",
          "Kilogram": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_kg) || "Kilogram",
          "Kutu": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_box) || "Kutu",
          "Paket": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_pack) || "Paket",
          "Set": (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].def_unit_set) || "Set"
        };
        
        let html = "";
        for (const [key, value] of Object.entries(defUnits)) {
          const isSelected = (key === selectedValue || value === selectedValue) ? "selected" : "";
          html += `<option value="${key}" ${isSelected}>${value}</option>`;
        }
        return html;
      }

      function translateProductTableUnits() {
        const rows = document.querySelectorAll('#s-product-table-body tr');
        rows.forEach(row => {
          const unitCell = row.querySelector('.s-product-unit-cell') || row.querySelector('td:nth-child(2)');
          if (unitCell && !row.classList.contains('editing') && row.id !== 'wz-product-inline-add-row') {
            const unitKey = row.getAttribute('data-unit-key') || unitCell.textContent.trim();
            if (!row.getAttribute('data-unit-key')) {
              row.setAttribute('data-unit-key', unitKey);
            }
            unitCell.textContent = getLocalizedUnitName(unitKey);
          }
        });
      }



      // Dynamic Category Tree Builder
      function renderCategoryTree() {
        const container = document.getElementById('s-category-tree');
        if (!container) return;
        
        const lang = getActiveLanguage();
        const categories = (getData().defCategories) || MOCK_DATA.defCategories || [];
        
        container.innerHTML = "";
        
        // Separate roots and children
        const roots = categories.filter(c => c.parentId === null || !c.parentId);
        
        roots.forEach(root => {
          const children = categories.filter(c => c.parentId == root.id);
          
          if (children.length > 0) {
            const nodeWrapper = document.createElement('div');
            nodeWrapper.className = 'supp-wz-tree-node';
            nodeWrapper.style.marginLeft = '0';
            nodeWrapper.setAttribute('data-id', root.id);
            
            const rootItem = createDynamicTreeItem(root, false, true);
            nodeWrapper.appendChild(rootItem);
            
            const childNodeContainer = document.createElement('div');
            childNodeContainer.className = 'supp-wz-tree-node';
            childNodeContainer.style.marginLeft = '20px';
            
            children.forEach(child => {
              const childItem = createDynamicTreeItem(child, true, false);
              childNodeContainer.appendChild(childItem);
            });
            
            nodeWrapper.appendChild(childNodeContainer);
            container.appendChild(nodeWrapper);
          } else {
            const rootItem = createDynamicTreeItem(root, false, false);
            container.appendChild(rootItem);
          }
        });
        
        updateCategoryPill();
        if (window.lucide) window.lucide.createIcons();
      }

      function createDynamicTreeItem(cat, isSub = false, hasChildren = false) {
        const lang = getActiveLanguage();
        const labelText = cat[lang] || cat.tr;
        
        const div = document.createElement('div');
        div.className = 'supp-wz-tree-item';
        div.setAttribute('data-id', cat.id);
        div.setAttribute('data-category', cat.tr);
        if (cat.parentId) div.setAttribute('data-parent-id', cat.parentId);
        
        let leftHtml = "";
        if (hasChildren) {
          leftHtml += `<i data-lucide="chevron-down" class="u-93436eb0"></i>`;
        }
        
        if (cat.icon) {
          leftHtml += `<i data-lucide="${cat.icon}" class="wz-tree-icon ${isSub ? 'wz-tree-icon-sub' : 'wz-tree-icon-root'}"></i>`;
        } else if (!isSub) {
          leftHtml += `<i data-lucide="folder" class="u-9b601260"></i>`;
        }
        
        leftHtml += `<input type="checkbox" class="supp-wz-tree-checkbox" ${cat.checked ? 'checked' : ''} />`;
        leftHtml += `<span class="supp-wz-tree-label">${labelText}</span>`;
        
        div.innerHTML = `
          <div class="u-e5c61e34">
            ${leftHtml}
          </div>
          <div class="wz-tree-actions u-922324bb">
            ${!isSub ? `<button type="button" class="wz-btn-add-subcat u-eff77ffe"><i data-lucide="plus" class="u-aab39b45"></i></button>` : ''}
            <button type="button" class="wz-btn-remove-cat u-1444b1f2"><i data-lucide="trash-2" class="u-aab39b45"></i></button>
          </div>
        `;
        return div;
      }

      // Dynamic inline subcategory input row helper (exactly below clicked row)
      function showInlineSubcategoryInput(item) {
        document.querySelectorAll('.wz-inline-subcat-row').forEach(el => el.remove());
        
        const clickedId = parseInt(item.getAttribute('data-id'));
        const inlineRow = document.createElement('div');
        inlineRow.className = 'wz-inline-subcat-row';
        inlineRow.style.display = 'flex';
        inlineRow.style.alignItems = 'center';
        inlineRow.style.gap = '6px';
        inlineRow.style.padding = '4px 12px';
        
        inlineRow.style.backgroundColor = 'var(--primary-light)';
        inlineRow.style.borderRadius = 'var(--radius-sm)';
        inlineRow.style.marginTop = '4px';
        inlineRow.innerHTML = `
          <input type="text" class="supp-wz-input wz-inline-subcat-input u-10ff71ff" placeholder="Yeni alt kategori adı..." />
          <button type="button" class="wz-btn-inline-subcat-save u-d0440a46"><i data-lucide="check" class="u-9e595149"></i></button>
          <button type="button" class="wz-btn-inline-subcat-cancel u-2a633bf2"><i data-lucide="x" class="u-9e595149"></i></button>
        `;
        
        // Insert inlineRow EXACTLY at the bottom of the clicked category's children list if it has children, or right below it
        const childContainer = item.nextElementSibling;
        if (childContainer && childContainer.classList.contains('supp-wz-tree-node')) {
          childContainer.appendChild(inlineRow);
          inlineRow.style.marginLeft = '20px';
        } else {
          item.insertAdjacentElement('afterend', inlineRow);
          inlineRow.style.marginLeft = '20px';
        }
        
        if (window.lucide) window.lucide.createIcons();
        
        const input = inlineRow.querySelector('.wz-inline-subcat-input');
        const saveBtn = inlineRow.querySelector('.wz-btn-inline-subcat-save');
        const cancelBtn = inlineRow.querySelector('.wz-btn-inline-subcat-cancel');
        
        if (input) {
          input.focus();
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
              saveBtn.click();
            } else if (e.key === 'Escape') {
              cancelBtn.click();
            }
          });
        }
        
        saveBtn.addEventListener('click', () => {
          const subName = input.value.trim();
          if (subName) {
            const allCategories = (getData().defCategories) || MOCK_DATA.defCategories || [];
            const newId = allCategories.length > 0 ? Math.max(...allCategories.map(c => c.id)) + 1 : 1;
            
            const newCat = {
              id: newId,
              parentId: clickedId,
              tr: subName,
              en: subName,
              de: subName
            };
            
            allCategories.push(newCat);
            const appData = getData();
            appData.defCategories = allCategories;
            saveData(appData);
            
            inlineRow.remove();
            renderCategoryTree();
          }
        });
        
        cancelBtn.addEventListener('click', () => {
          inlineRow.remove();
        });
      }

      window.getLocalizedUnitName = getLocalizedUnitName;
      window.getUnitDropdownOptionsHtml = getUnitDropdownOptionsHtml;
      window.translateProductTableUnits = translateProductTableUnits;
      
      // Wizard products memory store
      window.wizardProducts = [];

      // Dynamic products list renderer
      function renderDefaultProducts() {
        const tbody = document.getElementById('s-product-table-body');
        if (!tbody) return;
        
        // Remove all rows except the inline add row (#wz-product-inline-add-row)
        const rows = tbody.querySelectorAll('tr');
        rows.forEach(row => {
          if (row.id !== 'wz-product-inline-add-row') {
            row.remove();
          }
        });
        
        const lang = getActiveLanguage();
        const products = wizardProducts;
        
        products.forEach(p => {
          const label = p[lang] || p.tr;
          const tr = document.createElement('tr');
          tr.setAttribute('data-id', p.id);
          tr.setAttribute('data-unit-key', p.unit);
          tr.innerHTML = `
            <td class="s-product-name-cell u-4f853db7">${label}</td>
            <td class="s-product-unit-cell u-509bdf82">${getLocalizedUnitName(p.unit)}</td>
            <td class="u-fb577785">
              <div class="u-473fdb69">
                <button type="button" class="s-product-edit-btn u-5ba88840"><i data-lucide="edit" class="u-f7ed2d8f"></i></button>
                <button type="button" class="s-product-delete-btn u-29226d92"><i data-lucide="trash-2" class="u-f7ed2d8f"></i></button>
              </div>
            </td>
          `;
          tbody.appendChild(tr);
        });
        
        updateProductCount();
        if (window.lucide) window.lucide.createIcons();
      }

      window.showInlineSubcategoryInput = showInlineSubcategoryInput;
      window.renderCategoryTree = renderCategoryTree;
      window.renderDefaultProducts = renderDefaultProducts;


      const modal = document.getElementById('add-supplier-modal');
      const screens = [
        document.getElementById('supp-wz-screen-1'),
        document.getElementById('supp-wz-screen-2'),
        document.getElementById('supp-wz-screen-3'),
        document.getElementById('supp-wz-screen-4'),
        document.getElementById('supp-wz-screen-5')
      ];
      
      const stepItems = document.querySelectorAll('.supp-wizard-step-item');
      const progressFill = document.getElementById('supp-wizard-progress-fill');
      
      const btnBack = document.getElementById('supp-wz-btn-back');
      const btnNext = document.getElementById('supp-wz-btn-next');
      const btnSave = document.getElementById('supp-wz-btn-save');
      const btnDraft = document.getElementById('supp-wz-btn-draft');
      const btnNextSave = document.getElementById('supp-wz-btn-next-save');
      const addForm = document.getElementById('add-supplier-form');

      // Hook modal opening to reset wizard step
      const addSupplierBtn = document.getElementById('add-supplier-btn');
      if (addSupplierBtn) {
        addSupplierBtn.addEventListener('click', () => {
          currentStep = 1;
          // Generate a new code for s-code based on number of suppliers
          try {
            const dataStr = localStorage.getItem('supplier_audit_app_data');
            if (dataStr) {
              const data = JSON.parse(dataStr);
              if (data && data.suppliers) {
                const nextId = data.suppliers.length > 0 ? Math.max(...data.suppliers.map(s => s.id)) + 1 : 1;
                document.getElementById('s-code').value = 'TED-' + String(100 + nextId);
              }
            }
          } catch(e) {
            console.error(e);
          }
          updateWizard();
        });
      }

      function updateWizard() {
      if (currentStep === 3) { renderCategoryTree(); renderDefaultProducts(); }
      if (currentStep === 5) { renderRequiredDocuments(); }

      // Initial unit dropdown population
      const inlineProdUnitSelect = document.getElementById('wz-inline-product-unit');
      if (inlineProdUnitSelect) {
        inlineProdUnitSelect.innerHTML = getUnitDropdownOptionsHtml("Adet");
      }
      translateProductTableUnits(); renderDefaultProducts();

        // Hide all step screens
        screens.forEach(s => { if(s) s.style.display = 'none'; });
        // Show current screen
        if (screens[currentStep - 1]) {
          screens[currentStep - 1].style.display = 'block';
        }
        
        // Update progress items class
        stepItems.forEach((item, idx) => {
          item.classList.remove('active', 'completed');
          if (idx + 1 === currentStep) {
            item.classList.add('active');
          } else if (idx + 1 < currentStep) {
            item.classList.add('completed');
          }
        });
        
        // Update progress bar fill width
        if (progressFill) {
          const pct = ((currentStep - 1) / 4) * 100;
          progressFill.style.width = pct + '%';
        }
        
        // Update footer buttons visibility
        if (currentStep === 1) {
          btnBack.style.display = 'none';
          btnDraft.style.display = 'none';
          btnNextSave.style.display = 'none';
          btnNext.style.display = 'flex';
          btnSave.style.display = 'none';
        } else if (currentStep > 1 && currentStep < 3) {
          btnBack.style.display = 'flex';
          btnDraft.style.display = 'none';
          btnNextSave.style.display = 'flex';
          btnNext.style.display = 'flex';
          btnSave.style.display = 'none';
        } else if (currentStep === 3 || currentStep === 4) {
          btnBack.style.display = 'flex';
          btnDraft.style.display = 'flex';
          btnNextSave.style.display = 'none';
          btnNext.style.display = 'flex';
          btnSave.style.display = 'none';
        } else if (currentStep === 5) {
          btnBack.style.display = 'flex';
          btnDraft.style.display = 'none';
          btnNextSave.style.display = 'none';
          btnNext.style.display = 'none';
          btnSave.style.display = 'flex';
        }
        
        // Make sure Lucide icons are refreshed
        if (window.lucide) {
          window.lucide.createIcons();
        }
      }

      // Premium validation logic
      function validateStep(step) {
        const activeScreen = screens[step - 1];
        if (!activeScreen) return true;
        
        activeScreen.querySelectorAll('.supp-wz-input-wrapper').forEach(w => {
          w.classList.remove('wz-invalid');
        });
        activeScreen.querySelectorAll('.wz-validation-error').forEach(e => {
          e.remove();
        });
        
        const footerAlert = document.getElementById('wz-validation-alert');
        if (footerAlert) footerAlert.classList.remove('active');
        
        let isValid = true;
        let firstInvalidField = null;
        
        let fields = [];
        if (step === 1) {
          fields = [
            { id: 's-name', label: 'Tedarikçi Resmi Ünvanı' },
            { id: 's-trade-title', label: 'Ticari Ünvan' },
            { id: 's-city', label: 'Bulunduğu Şehir' },
            { id: 's-category', label: 'Hizmet/Ürün Kategorisi' }
          ];
        } else if (step === 2) {
          fields = [
            { id: 's-contact-name', label: 'Yetkili Kişi Adı Soyadı' },
            { id: 's-contact-title', label: 'Unvan' },
            { id: 's-contact-pref', label: 'İletişim Tercihi' }
          ];
        }
        
        fields.forEach(f => {
          const el = document.getElementById(f.id);
          if (el) {
            const val = el.value ? el.value.trim() : '';
            if (!val || val === '') {
              isValid = false;
              if (!firstInvalidField) firstInvalidField = el;
              
              const wrapper = el.closest('.supp-wz-input-wrapper');
              if (wrapper) {
                wrapper.classList.add('wz-invalid');
                
                let errMsg = wrapper.nextElementSibling;
                if (!errMsg || !errMsg.classList.contains('wz-validation-error')) {
                  errMsg = document.createElement('div');
                  errMsg.className = 'wz-validation-error';
                  errMsg.textContent = 'Bu alan zorunludur.';
                  wrapper.parentNode.insertBefore(errMsg, wrapper.nextSibling);
                }
                
                const clearError = () => {
                  wrapper.classList.remove('wz-invalid');
                  if (errMsg) errMsg.remove();
                  
                  const remainingInvalids = activeScreen.querySelectorAll('.supp-wz-input-wrapper.wz-invalid');
                  if (remainingInvalids.length === 0 && footerAlert) {
                    footerAlert.classList.remove('active');
                  }
                };
                
                el.addEventListener('input', clearError, { once: true });
                el.addEventListener('change', clearError, { once: true });
              }
            }
          }
        });
        
        if (!isValid) {
          if (footerAlert) {
            footerAlert.classList.add('active');
          }
          if (firstInvalidField) {
            firstInvalidField.focus();
          }
        }
        
        return isValid;
      }

      // Hook navigation buttons
      btnNext.addEventListener('click', () => {
        if (!validateStep(currentStep)) {
          return;
        }
        
        if (currentStep < 5) {
          currentStep++;
          updateWizard();
        }
      });

      btnNextSave.addEventListener('click', () => {
        btnNext.click();
      });

      btnBack.addEventListener('click', () => {
        if (currentStep > 1) {
          currentStep--;
          updateWizard();
        }
      });

      // Jump using steps directly (with validation checks)
      stepItems.forEach((item, idx) => {
        item.addEventListener('click', () => {
          const targetStep = idx + 1;
          if (targetStep < currentStep) {
            currentStep = targetStep;
            updateWizard();
          } else if (targetStep > currentStep) {
            let valid = true;
            while (currentStep < targetStep && valid) {
              const prev = currentStep;
              btnNext.click();
              if (currentStep === prev) {
                valid = false;
              }
            }
          }
        });
      });

      // Trigger standard save when the user submits step 5
      btnSave.addEventListener('click', () => {
        // Validate step 5
        // Programmatically trigger addForm submission
        addForm.dispatchEvent(new Event('submit', { cancelable: true }));
      });

      // Dynamic Product list editing
      const productTbody = document.getElementById('s-product-table-body');
      const addProductBtn = document.getElementById('wz-btn-add-product');
      const productCountText = document.getElementById('s-product-summary-count');
      
      function updateProductCount() {
        const rows = productTbody.querySelectorAll('tr').length;
        productCountText.textContent = "Toplam " + rows + " ürün / hizmet";
      }
      
      if (productTbody) {
        productTbody.addEventListener('click', (e) => {
          const deleteBtn = e.target.closest('.s-product-delete-btn');
          if (deleteBtn) {
            const row = deleteBtn.closest('tr');
            if (row) {
              const prodId = parseInt(row.getAttribute('data-id'));
              if (confirm("Bu ürünü silmek istediğinizden emin misiniz?")) {
                wizardProducts = wizardProducts.filter(p => p.id !== prodId);
                renderDefaultProducts();
              }
            }
          }
          
          const editBtn = e.target.closest('.s-product-edit-btn');
          if (editBtn) {
            const row = editBtn.closest('tr');
            if (row && !row.classList.contains('editing')) {
              row.classList.add('editing');
              const nameCell = row.querySelector('td:nth-child(1)');
              const unitCell = row.querySelector('td:nth-child(2)');
              const actionCell = row.querySelector('td:nth-child(3)');
              
              const oldName = nameCell.textContent.trim();
              const oldUnit = unitCell.textContent.trim();
              
              row.setAttribute('data-old-name', oldName);
              row.setAttribute('data-old-unit', oldUnit);
              
              const oldUnitKey = row.getAttribute('data-unit-key') || oldUnit;
              nameCell.innerHTML = `<input type="text" class="supp-wz-input s-edit-name-input u-171956e5" value="${oldName}" />`;
              unitCell.innerHTML = `
                <select class="supp-wz-select s-edit-unit-input u-5f95e39d">
                  ${getUnitDropdownOptionsHtml(oldUnitKey)}
                </select>
              `;
              actionCell.innerHTML = `
                <div class="u-473fdb69">
                  <button type="button" class="s-product-save-btn u-c3689730"><i data-lucide="check" class="u-f7ed2d8f"></i></button>
                  <button type="button" class="s-product-cancel-btn u-4bc159b4"><i data-lucide="x" class="u-f7ed2d8f"></i></button>
                </div>
              `;
              if (window.lucide) window.lucide.createIcons();
            }
          }
          
          const saveBtn = e.target.closest('.s-product-save-btn');
          if (saveBtn) {
            const row = saveBtn.closest('tr');
            if (row) {
              const nameInput = row.querySelector('.s-edit-name-input');
              const unitInput = row.querySelector('.s-edit-unit-input');
              const newName = nameInput.value.trim();
              const newUnitKey = unitInput.value.trim();
              if (newName && newUnitKey) {
                const prodId = parseInt(row.getAttribute('data-id'));
                const prodObj = wizardProducts.find(p => p.id === prodId);
                if (prodObj) {
                  prodObj.tr = newName;
                  prodObj.en = newName;
                  prodObj.de = newName;
                  prodObj.unit = newUnitKey;
                }
                renderDefaultProducts();
              }
            }
          }
          
          const cancelBtn = e.target.closest('.s-product-cancel-btn');
          if (cancelBtn) {
            const row = cancelBtn.closest('tr');
            if (row) {
              renderDefaultProducts();
            }
          }
        });
      }
      
      if (addProductBtn) {
        addProductBtn.addEventListener('click', () => {
          const input = document.getElementById('wz-inline-product-name');
          if (input) {
            input.focus();
            input.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }
      
      const inlineProdSaveBtn = document.getElementById('wz-btn-inline-product-save');
      const inlineProdCancelBtn = document.getElementById('wz-btn-inline-product-cancel');
      
      if (inlineProdSaveBtn) {
        inlineProdSaveBtn.addEventListener('click', () => {
          const nameInput = document.getElementById('wz-inline-product-name');
          const unitInput = document.getElementById('wz-inline-product-unit');
          const name = nameInput.value.trim();
          const unitKey = unitInput.value.trim();
          if (!name || !unitKey) return;
          
          const newId = wizardProducts.length > 0 ? Math.max(...wizardProducts.map(p => p.id)) + 1 : 1;
          
          const newProd = {
            id: newId,
            tr: name,
            en: name,
            de: name,
            unit: unitKey
          };
          
          wizardProducts.unshift(newProd);
          
          nameInput.value = '';
          unitInput.value = 'Adet';
          
          renderDefaultProducts();
        });
      }
      
      if (inlineProdCancelBtn) {
        inlineProdCancelBtn.addEventListener('click', () => {
          document.getElementById('wz-inline-product-name').value = '';
          document.getElementById('wz-inline-product-unit').value = 'Adet';
        });
      }

      // Auto update s-category based on checks
      const categoryTree = document.getElementById('s-category-tree');
      const categorySelectedSummary = document.getElementById('s-category-selected-summary');
      const electCheckbox = document.getElementById('cat-elect');
      const electSubchecks = document.querySelectorAll('.subcat-elect');

      function updateCategoryPill() {
        const checkedCount = document.querySelectorAll('.supp-wz-tree-checkbox:checked').length;
        categorySelectedSummary.textContent = "Seçili: " + checkedCount + " kategori";
      }

      
      // Dynamic Add Category handler
      // Dynamic subcategory tree actions and chevron collapsers
      if (categoryTree) {
        categoryTree.addEventListener('click', (e) => {
          // 1. Add Subcategory (Show Inline Input Row)
          const addSubBtn = e.target.closest('.wz-btn-add-subcat');
          if (addSubBtn) {
            e.stopPropagation();
            const item = addSubBtn.closest('.supp-wz-tree-item');
            if (item) {
              showInlineSubcategoryInput(item);
            }
            return;
          }
          
          // 2. Remove Category / Subcategory
          const removeBtn = e.target.closest('.wz-btn-remove-cat');
          if (removeBtn) {
            e.stopPropagation();
            const item = removeBtn.closest('.supp-wz-tree-item');
            if (item) {
              const catId = parseInt(item.getAttribute('data-id'));
              const catName = item.getAttribute('data-category');
              if (confirm(`"${catName}" kategorisini silmek istediğinizden emin misiniz?`)) {
                let allCategories = (getData().defCategories) || MOCK_DATA.defCategories || [];
                allCategories = allCategories.filter(c => c.id !== catId && c.parentId !== catId);
                
                const appData = getData();
                appData.defCategories = allCategories;
                saveData(appData);
                
                renderCategoryTree();
              }
            }
            return;
          }
          
          // 3. Chevron toggle expand/collapse
          const chevron = e.target.closest('[data-lucide="chevron-down"], [data-lucide="chevron-right"]');
          if (chevron) {
            e.stopPropagation();
            const item = chevron.closest('.supp-wz-tree-item');
            if (item) {
              const parentNode = item.parentNode;
              if (parentNode && parentNode.classList.contains('supp-wz-tree-node')) {
                const subNode = parentNode.querySelector('.supp-wz-tree-node');
                if (subNode) {
                  if (subNode.style.display === 'none') {
                    subNode.style.display = 'block';
                    chevron.setAttribute('data-lucide', 'chevron-down');
                  } else {
                    subNode.style.display = 'none';
                    chevron.setAttribute('data-lucide', 'chevron-right');
                  }
                  if (window.lucide) window.lucide.createIcons();
                }
              }
            }
          }
        });
      }

      const addCategoryBtn = document.getElementById('wz-btn-add-category');
      if (addCategoryBtn) {
        addCategoryBtn.addEventListener('click', () => {
          const newCatName = document.getElementById('s-category-new-name').value.trim();
          if (!newCatName) return;
          
          const allCategories = (getData().defCategories) || MOCK_DATA.defCategories || [];
          const newId = allCategories.length > 0 ? Math.max(...allCategories.map(c => c.id)) + 1 : 1;
          
          const newCat = {
            id: newId,
            parentId: null,
            tr: newCatName,
            en: newCatName,
            de: newCatName,
            icon: "folder"
          };
          
          allCategories.push(newCat);
          const appData = getData();
          appData.defCategories = allCategories;
          saveData(appData);
          
          document.getElementById('s-category-new-name').value = '';
          renderCategoryTree();
        });
      }

      // Performance Bracket expander handler
      document.querySelectorAll('.wz-perf-bracket-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const container = btn.closest('div');
          const span = container.querySelector('.wz-perf-bracket-text');
          if (span) {
            if (span.style.whiteSpace === 'nowrap' || !span.style.whiteSpace) {
              span.style.whiteSpace = 'normal';
              span.style.overflow = 'visible';
              span.style.textOverflow = 'clip';
              span.style.maxWidth = 'none';
              btn.style.color = 'var(--primary)';
            } else {
              span.style.whiteSpace = 'nowrap';
              span.style.overflow = 'hidden';
              span.style.textOverflow = 'ellipsis';
              span.style.maxWidth = '200px';
              btn.style.color = 'var(--text-muted)';
            }
          }
        });
      });

if (categoryTree) {
        categoryTree.addEventListener('change', (e) => {
          if (e.target.classList.contains('supp-wz-tree-checkbox')) {
            updateCategoryPill();
            
            // Auto toggle children
            if (e.target === electCheckbox) {
              electSubchecks.forEach(cb => cb.checked = electCheckbox.checked);
            }
            
            // Auto select index.html primary category based on checked items
            const checkedBoxes = document.querySelectorAll('.supp-wz-tree-checkbox:checked');
            if (checkedBoxes.length > 0) {
              const primaryCat = checkedBoxes[0].closest('[data-category]').getAttribute('data-category');
              const sCatSelect = document.getElementById('s-category');
              if (sCatSelect) {
                // Try selecting matching value
                for (let option of sCatSelect.options) {
                  if (option.value.toLowerCase().includes(primaryCat.toLowerCase()) || 
                      primaryCat.toLowerCase().includes(option.value.toLowerCase())) {
                    sCatSelect.value = option.value;
                    break;
                  }
                }
              }
            }
          }
        });
      }

      // Address Character counters
      const addressTextarea = document.getElementById('s-address');
      const addressCount = document.getElementById('s-address-char-count');
      if (addressTextarea && addressCount) {
        addressTextarea.addEventListener('input', () => {
          addressCount.textContent = addressTextarea.value.length + " / 500";
        });
      }
      
      const contactAddressTextarea = document.getElementById('s-contact-address');
      const contactAddressCount = document.getElementById('s-contact-address-char-count');
      if (contactAddressTextarea && contactAddressCount) {
        contactAddressTextarea.addEventListener('input', () => {
          contactAddressCount.textContent = contactAddressTextarea.value.length + " / 500";
        });
      }

      // Drag and Drop Zone mock
      const uploadZone = document.getElementById('s-upload-zone');
      const uploadedTbody = document.getElementById('s-uploaded-table-body');
      const uploadedCount = document.getElementById('s-uploaded-summary-count');
      
      function updateUploadCount() {
        const rows = uploadedTbody ? uploadedTbody.querySelectorAll('tr').length : 0;
        if (uploadedCount) {
          if (rows === 0) {
            uploadedCount.textContent = "";
          } else {
            uploadedCount.textContent = "Toplam " + rows + " doküman";
          }
        }
        const wrapper = document.getElementById('s-uploaded-table-wrapper');
        if (wrapper) {
          if (rows === 0) {
            wrapper.style.display = 'none';
          } else {
            wrapper.style.display = 'block';
          }
        }
      }

      // Dynamic File Input for Supabase Storage uploads
      const suppFileInput = document.createElement('input');
      suppFileInput.type = 'file';
      suppFileInput.multiple = true;
      suppFileInput.accept = '.pdf,.png,.jpg,.jpeg';
      suppFileInput.style.display = 'none';
      document.body.appendChild(suppFileInput);

      // Inject custom styling for drag over state
      (function() {
        const style = document.createElement('style');
        style.innerHTML = `
          .supp-wz-upload-zone {
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .supp-wz-upload-zone.drag-over {
            border-color: var(--primary) !important;
            background-color: var(--primary-light) !important;
            transform: scale(1.015);
            box-shadow: 0 4px 12px rgba(30, 111, 253, 0.08);
          }
        `;
        document.head.appendChild(style);
      })();

      if (uploadZone) {
        // Trigger file input dialog when upload zone is clicked
        uploadZone.addEventListener('click', (e) => {
          // Avoid double trigger if clicking button inside the zone
          if (e.target.tagName !== 'BUTTON') {
            suppFileInput.click();
          }
        });

        // Add file dialog button listener
        const selectBtn = uploadZone.querySelector('button');
        if (selectBtn) {
          selectBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            suppFileInput.click();
          });
        }

        // Drag over handlers
        uploadZone.addEventListener('dragover', (e) => {
          e.preventDefault();
          uploadZone.classList.add('drag-over');
        });

        uploadZone.addEventListener('dragleave', () => {
          uploadZone.classList.remove('drag-over');
        });

        uploadZone.addEventListener('drop', (e) => {
          e.preventDefault();
          uploadZone.classList.remove('drag-over');
          const files = e.dataTransfer.files;
          if (files.length > 0) {
            handleFileUploads(files);
          }
        });
      }

      suppFileInput.addEventListener('change', () => {
        const files = suppFileInput.files;
        if (files.length > 0) {
          handleFileUploads(files);
        }
      });

      // Render Gerekli Dokümanlar (Left Column) dynamically
      function renderRequiredDocuments() {
        const requiredList = document.getElementById('s-required-docs-list');
        if (!requiredList) return;
        
        const docs = (getData().def_supplier_required_documents) || MOCK_DATA.def_supplier_required_documents || [];
        requiredList.innerHTML = '';
        
        docs.forEach(doc => {
          const isOptional = !doc.required;
          const statusIcon = isOptional ? 'info' : 'clock';
          const iconColor = isOptional ? 'var(--info)' : 'var(--warning)';
          const statusText = isOptional ? 'İsteğe bağlı' : 'Bekliyor';
          const badgeBg = isOptional ? 'var(--info-light)' : 'var(--warning-light)';
          const badgeColor = isOptional ? 'var(--info)' : 'var(--warning)';
          const asterisk = doc.required ? ' <span class="u-52b1c06a">*</span>' : '';
          
          const div = document.createElement('div');
          div.className = 'required-doc-item';
          div.setAttribute('data-id', doc.id);
          div.style = 'display: flex; align-items: center; justify-content: space-between; border: 1px solid var(--border-color); padding: 8px 12px; border-radius: var(--radius-md); background-color: #f8fafc;';
          div.innerHTML = `
            <div class="u-6b551596">
              <i data-lucide="file-text" class="status-icon" style="width: 16px; height: 16px; color: ${iconColor};"></i>
              <span class="u-8262e487">${doc.name}${asterisk}</span>
            </div>
            <span class="doc-status-badge" style="background-color: ${badgeBg}; color: ${badgeColor}; font-size: 10.5px; font-weight: 700; padding: 2px 8px; border-radius: 20px; display: inline-flex; align-items: center; gap: 4px;">
              <i data-lucide="${statusIcon}" class="status-clock u-b4473ba3"></i> <span>${statusText}</span>
            </span>
          `;
          requiredList.appendChild(div);
        });
        
        if (window.lucide) window.lucide.createIcons();
      }

      // Generate select options dynamically from def_supplier_required_documents
      function getDocTypeDropdownOptionsHtml() {
        const docs = (getData().def_supplier_required_documents) || MOCK_DATA.def_supplier_required_documents || [];
        let html = '<option value="">Lütfen Seçin...</option>';
        docs.forEach(doc => {
          html += `<option value="${doc.id}">${doc.name}</option>`;
        });
        html += '<option value="other">Diğer</option>';
        return html;
      }
      // Expose to window scope for cross-block access
      window.renderRequiredDocuments = renderRequiredDocuments;
      window.getDocTypeDropdownOptionsHtml = getDocTypeDropdownOptionsHtml;

      // Dynamic Required Documents Status Updater
      function updateRequiredDocsStatus() {
        const requiredList = document.getElementById('s-required-docs-list');
        if (!requiredList) return;
        
        // Find all selected document types in the uploaded table
        const selects = document.querySelectorAll('.s-doc-type-select');
        const selectedTypes = new Set();
        selects.forEach(select => {
          if (select.value) {
            selectedTypes.add(select.value);
          }
        });
        
        // Load docs dynamically from the database
        const requiredDocs = (getData().def_supplier_required_documents) || MOCK_DATA.def_supplier_required_documents || [];
        
        requiredDocs.forEach(doc => {
          const docRow = requiredList.querySelector(`.required-doc-item[data-id="${doc.id}"]`);
          if (docRow) {
            const icon = docRow.querySelector('.status-icon');
            const badge = docRow.querySelector('.doc-status-badge');
            const isOptional = !doc.required;
            
            if (selectedTypes.has(doc.id)) {
              // Mark as Yüklendi (Green Check Badge)
              if (icon) {
                icon.setAttribute('data-lucide', 'file-text');
                icon.style.color = 'var(--success)';
              }
              if (badge) {
                badge.style.backgroundColor = 'var(--success-light)';
                badge.style.color = 'var(--success)';
                badge.innerHTML = `<i data-lucide="check" class="u-b4473ba3"></i> <span>Yüklendi</span>`;
              }
            } else {
              // Restore to default status (clock pending or optional)
              if (icon) {
                icon.setAttribute('data-lucide', 'file-text');
                icon.style.color = isOptional ? 'var(--info)' : 'var(--warning)';
              }
              if (badge) {
                if (isOptional) {
                  badge.style.backgroundColor = 'var(--info-light)';
                  badge.style.color = 'var(--info)';
                  badge.innerHTML = `<i data-lucide="info" class="u-b4473ba3"></i> <span>İsteğe bağlı</span>`;
                } else {
                  badge.style.backgroundColor = 'var(--warning-light)';
                  badge.style.color = 'var(--warning)';
                  badge.innerHTML = `<i data-lucide="clock" class="u-b4473ba3"></i> <span>Bekliyor</span>`;
                }
              }
            }
          }
        });
        
        if (window.lucide) window.lucide.createIcons();
      }

      async function handleFileUploads(files) {
        for (const file of files) {
          // Validate file size (10MB Max)
          if (file.size > 10 * 1024 * 1024) {
            showToast(`Dosya boyutu çok büyük: ${file.name} (Maks. 10MB)`, 'error');
            continue;
          }

          // Create premium loading row in grid
          const rowId = 'doc-upload-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
          const ext = file.name.split('.').pop().toUpperCase();
          const dateStr = new Date().toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', '');
          const sizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';

          const tr = document.createElement('tr');
          tr.id = rowId;
          tr.innerHTML = `
            <td class="u-7d598cc9">
              <div class="u-e5c61e34">
                <span class="s-doc-display-name">${file.name}</span>
                <span class="u-5ec97458">${ext}</span>
              </div>
            </td>
            <td class="u-4e9a4f24">
              <select class="supp-wz-select s-doc-type-select u-2cc22348">
                ${getDocTypeDropdownOptionsHtml()}
              </select>
            </td>
            <td class="u-67e31bdf">
              <div class="doc-actions-wrapper u-473fdb69">
                <span class="saas-upload-spinner u-b31dfbf1"></span>
              </div>
            </td>
          `;
          uploadedTbody.prepend(tr);
          updateUploadCount();

          // Bind select change listener to update required docs column reactively
          const selectEl = tr.querySelector('.s-doc-type-select');
          if (selectEl) {
            selectEl.addEventListener('change', () => {
              updateRequiredDocsStatus();
            });
          }

          // Generate target storage folder path structured by Tenant/Company isolation
          const storagePath = `${ACTIVE_COMPANY_ID}/wizard_${Date.now()}_${file.name}`;
          
          try {
            // Upload to Supabase Storage
            const { data, error } = await supabaseClient.storage
              .from('supplier-documents')
              .upload(storagePath, file);

            if (error) throw error;

            // Retrieve Public CDN URL
            const { data: urlData } = supabaseClient.storage
              .from('supplier-documents')
              .getPublicUrl(storagePath);

            const publicUrl = urlData.publicUrl;

            // Render view/delete options with public URL binding
            const actionCell = tr.querySelector('.doc-actions-wrapper');
            actionCell.innerHTML = `
              <a href="${publicUrl}" target="_blank" class="s-doc-view-link u-456ecf35"><i data-lucide="eye" class="u-9e595149"></i></a>
              <a href="${publicUrl}" target="_blank" download="${file.name}" class="u-456ecf35"><i data-lucide="download" class="u-9e595149"></i></a>
              <button type="button" class="s-upload-edit-btn u-ff8a321a"><i data-lucide="edit" class="u-9e595149"></i></button>
              <button type="button" class="s-upload-delete-btn u-b23017ec"><i data-lucide="trash-2" class="u-9e595149"></i></button>
            `;
            if (window.lucide) window.lucide.createIcons();
            showToast(`${file.name} başarıyla yüklendi.`, 'success');
          } catch (err) {
            console.error("Storage upload error:", err);
            showToast(`${file.name} yüklenirken hata oluştu!`, 'error');
            tr.remove();
            updateUploadCount();
            updateRequiredDocsStatus();
          }
        }
      }
      
      if (uploadedTbody) {
        uploadedTbody.addEventListener('click', (e) => {
          const deleteBtn = e.target.closest('.s-upload-delete-btn');
          if (deleteBtn) {
            const row = deleteBtn.closest('tr');
            if (row) {
              row.remove();
              updateUploadCount();
              updateRequiredDocsStatus();
            }
          }
          
          const editBtn = e.target.closest('.s-upload-edit-btn');
          if (editBtn) {
            const row = editBtn.closest('tr');
            if (row && !row.classList.contains('editing-doc')) {
              row.classList.add('editing-doc');
              const nameSpan = row.querySelector('.s-doc-display-name') || row.querySelector('td:nth-child(1)');
              const oldName = nameSpan.textContent.trim();
              row.setAttribute('data-old-doc-name', oldName);
              
              nameSpan.innerHTML = `<input type="text" class="supp-wz-input s-edit-doc-input u-a33e01ac" value="${oldName}" />`;
              
              const actionCell = row.querySelector('.doc-actions-wrapper');
              row.setAttribute('data-old-actions', actionCell.innerHTML);
              
              actionCell.innerHTML = `
                <div class="u-473fdb69">
                  <button type="button" class="s-upload-save-btn u-c5514444"><i data-lucide="check" class="u-9e595149"></i></button>
                  <button type="button" class="s-upload-cancel-btn u-e05ccf53"><i data-lucide="x" class="u-9e595149"></i></button>
                </div>
              `;
              if (window.lucide) window.lucide.createIcons();
            }
          }
          
          const saveBtn = e.target.closest('.s-upload-save-btn');
          if (saveBtn) {
            const row = saveBtn.closest('tr');
            if (row) {
              const nameInput = row.querySelector('.s-edit-doc-input');
              const newName = nameInput.value.trim();
              if (newName) {
                row.classList.remove('editing-doc');
                const nameSpan = row.querySelector('.s-doc-display-name') || row.querySelector('td:nth-child(1)');
                nameSpan.innerHTML = newName;
                
                const actionCell = row.querySelector('.doc-actions-wrapper');
                const oldActions = row.getAttribute('data-old-actions');
                actionCell.innerHTML = oldActions;
                
                // Update download attribute name if possible
                const downloadLink = actionCell.querySelector('a[download]');
                if (downloadLink) {
                  downloadLink.setAttribute('download', newName);
                }
                if (window.lucide) window.lucide.createIcons();
              }
            }
          }
          
          const cancelBtn = e.target.closest('.s-upload-cancel-btn');
          if (cancelBtn) {
            const row = cancelBtn.closest('tr');
            if (row) {
              row.classList.remove('editing-doc');
              const nameSpan = row.querySelector('.s-doc-display-name') || row.querySelector('td:nth-child(1)');
              nameSpan.innerHTML = row.getAttribute('data-old-doc-name');
              
              const actionCell = row.querySelector('.doc-actions-wrapper');
              actionCell.innerHTML = row.getAttribute('data-old-actions');
              if (window.lucide) window.lucide.createIcons();
            }
          }
        });
      }

      window.renderDefaultProducts = renderDefaultProducts;
      window.updateUploadCount = updateUploadCount;
      window.updateRequiredDocsStatus = updateRequiredDocsStatus;
      window.updateWizard = updateWizard;

      // Initialize
      updateWizard();
    })();


// --- Script Block 3 --- 
// DATABASE & REALTIME SYNC ROUTINES MOVED TO controllers/controller-db.js


    // Dom Elements
    const sidebar = document.getElementById('sidebar');
    const collapseBtn = document.getElementById('collapse-btn');
    const pageMainTitle = document.getElementById('page-main-title');
    const pageMainSubtitle = document.getElementById('page-main-subtitle');

    // View Selectors
    const viewDashboard = document.getElementById('view-dashboard');
    const viewTedarikciler = document.getElementById('view-tedarikciler');
    const viewOzet = document.getElementById('view-performans-ozeti');
    const viewKriter = document.getElementById('view-kriter-performanslari');
    const viewKarne = document.getElementById('view-tedarikci-karneleri');
    const viewDenetimListesi = document.getElementById('view-denetim-listesi');
    const viewDenetimPlani = document.getElementById('view-denetim-plani');
    const viewDenetimRaporu = document.getElementById('view-denetim-raporu');
    const viewDenetimDetay = document.getElementById('view-denetim-detay');
    const viewUygunsuzluklar = document.getElementById('view-uygunsuzluklar');
    const viewDuzelticiFaaliyetler = document.getElementById('view-duzeltici-faaliyetler');
    const viewRiskDegerlendirme = document.getElementById('view-risk-degerlendirme');
    const viewPlaceholder = document.getElementById('view-placeholder');
    const viewIletisim = document.getElementById('view-iletisim');
    const viewRaporlar = document.getElementById('view-raporlar');
    const viewDokumanlar = document.getElementById('view-dokumanlar');
    const viewAyarlar = document.getElementById('view-ayarlar');
    const viewDepartmanlar = document.getElementById('view-departmanlar');
    const viewRollerYetkiler = document.getElementById('view-roller-yetkiler');
    const viewKullanicilar = document.getElementById('view-kullanicilar');
    const viewSurecEditoru2 = document.getElementById('view-surec-editoru2');
    const viewDenetimTurleri = document.getElementById('view-denetim-turleri');
    const viewDenetimSablonlari = document.getElementById('view-denetim-sablonlari');
    const viewSoruHavuzu = document.getElementById('view-soru-havuzu');
    const viewSablonSoruIliskilendir = document.getElementById('view-sablon-soru-iliskilendir');
    const viewVarlikYonetimi = document.getElementById('view-varlik-yonetimi');
    const viewSurecYonetimi = document.getElementById('view-surec-yonetimi');
    const viewProjeler = document.getElementById('view-projeler');
    
    // Projeler State Variables
    let projelerEventsInitialized = false;

    // Soru İlişkilendirme State Variables
    let relActiveTemplateId = null;
    let relPoolCurrentPage = 1;
    let relPoolPageSize = 10;
    let relPoolSearchQuery = '';
    let relPoolCategoryFilter = '';
    let relPoolTypeFilter = '';
    let relTemplateCurrentPage = 1;
    let relTemplatePageSize = 10;
    let relPoolSelectedIds = new Set();
    let relTemplateSelectedIds = new Set();
    let relTemplateQuestions = []; // Array of associated question codes/IDs
    let relEventsInitialized = false;
    
    // Soru Havuzu State Variables
    let shCurrentPage = 1;
    let shPageSize = 20;
    let shSearchQuery = '';
    let shCategoryFilter = '';
    let shTypeFilter = '';
    let shStatusFilter = '';
    let shSortOrder = 'date-desc';
    let shQuickFilter = 'all';
    let shSelectedQuestionId = null;
    let shEventsInitialized = false;
    let shEditingId = null;

    // Denetim Şablonları State Variables
    let templatesCurrentPage = 1;
    let templatesPageSize = 10;
    let templatesSearchQuery = "";
    let templatesTypeFilter = "";
    let templatesStatusFilter = "";
    let templatesEventsInitialized = false;
    let templatesEditingId = null;
    let templatesDeleteConfirmId = null;
    let templatesActiveModalTab = "genel";
    let templatesModalQuestionsData = [];



    const placeholderIcon = document.getElementById('placeholder-icon');
    const placeholderTitle = document.getElementById('placeholder-title');
    const placeholderDesc = document.getElementById('placeholder-desc');

    // Raporlar State Variables
    let raporlarCurrentPage = 1;
    let raporlarPageSize = 10;

    // Dokümanlar State Variables
    let dokumanlarCurrentPage = 1;
    let dokumanlarPageSize = 10;
    let dokumanlarActiveCategory = 'all';
    let dokumanlarSearchQuery = '';
    let dokumanlarStatusFilter = 'all';
    let dokumanlarTypeFilter = 'all';
    let raporlarFilteredData = [];
    let raporlarDonutChartInstance = null;
    let raporlarLineChartInstance = null;

    // İletişim Screen State Variables
    let iletisimActiveMessageId = null;
    let iletisimActiveFolder = 'gelen';
    let iletisimActiveLabel = null;
    let iletisimCurrentPage = 1;
    let iletisimPageSize = 8;
    let iletisimSearchQuery = '';
    let iletisimStatusFilter = 'all';
    let iletisimSortFilter = 'newest';

    // Departmanlar State Variables
    let departmentCurrentPage = 1;
    let departmentPageSize = 10;
    let departmentSearchQuery = '';
    let departmentEditingId = null;
    let departmentAddingNew = false;
    let newDepartmentTemp = { name: '', code: '', parent: '-', desc: '', status: 'Aktif' };
    let inlineNewParentVal = '-';
    let inlineEditParentVal = '-';
    let selectedDepartmentId = null;
    let orgDetailActiveTab = 'genel';

    // Premium Org Structure Details Tabs state variables
    let orgRelationsSearchQuery = '';
    let orgRelationsTypeFilter = 'Tümü';
    let orgRelationsCurrentPage = 1;
    let orgRelationsPageSize = 5;

    let orgTasksSearchQuery = '';
    let orgTasksCurrentPage = 1;
    let orgTasksPageSize = 5;

    let orgDocsSearchQuery = '';
    let orgDocsTypeFilter = 'Tümü';
    let orgDocsCurrentPage = 1;
    let orgDocsPageSize = 5;

    let orgHistorySearchQuery = '';
    let orgHistoryTypeFilter = 'Tümü';
    let orgHistoryCurrentPage = 1;
    let orgHistoryPageSize = 5;

    let orgPeopleSearchQuery = '';
    let orgPeopleCurrentPage = 1;
    let orgPeoplePageSize = 5;
    let expandedDepts = (() => { try { return JSON.parse(localStorage.getItem('expandedDepts') || '{}'); } catch(e) { return {}; } })();

    // Roller & Yetkiler State Variables
    let rolesSearchQuery = '';
    let rolesCurrentPage = 1;
    let rolesPageSize = 6;
    let selectedRoleId = 1;
    let rolesEditingId = null; 
    let rolesEditingData = null;

    // Denetim Türleri State Variables
    let auditTypesEventsInitialized = false;
    let auditTypeSearchQuery = '';
    let auditTypeStatusFilter = 'Tümü';
    let auditTypeCurrentPage = 1;
    let auditTypePageSize = 10;
    let selectedAuditTypeId = null;
    let activeDetailTab = 'genel';
    let editingAuditTypeId = null;
    let deletingAuditTypeId = null;
    let rolesDeletingConfirmationId = null;
    let rolesEventsInitialized = false;
    let rolesExpandedModules = { "denetimler": true };

    // Kullanıcılar State Variables
    let kullanicilarCurrentPage = 1;
    let kullanicilarPageSize = 10;
    let kullanicilarSearchQuery = '';
    let kullanicilarRoleFilter = 'Tümü';
    let kullanicilarStatusFilter = 'Tümü';
    let kullanicilarEventsInitialized = false;

    // Varlık Yönetimi State Variables
    let varlikEventsInitialized = false;

    // Süreç Yönetimi State Variables
    let surecYonetimiEventsInitialized = false;
    let varlikActiveTab = 'envanteri';
    let varlikInvCurrentPage = 1;
    let varlikInvPageSize = 10;
    let varlikGrupCurrentPage = 1;
    let varlikGrupPageSize = 10;
    let varlikKategoriCurrentPage = 1;
    let varlikKategoriPageSize = 10;
    let varlikEtiketCurrentPage = 1;
    let varlikEtiketPageSize = 10;
    let varlikSeviyeCurrentPage = 1;
    let varlikSeviyePageSize = 10;
    let varlikSahipCurrentPage = 1;
    let varlikSahipPageSize = 10;
    let varlikLokasyonCurrentPage = 1;
    let varlikLokasyonPageSize = 10;
    let varlikDrawerActiveTab = 'genel';
    let selectedVarlikId = null;


    // Chart Handles (doughnutChartInstance and lineChartInstance are managed globally via window)
    let riskDonutChartInstance = null;
    let riskTrendLineChartInstance = null;
    let ozetDoughnutChartInstance = null;
    let ozetLineChartInstance = null;
    let kriterLineChartInstance = null;
    let karneGaugeChartInstance = null;
    let karneTrendChartInstance = null;
    let planDistributionDoughnutInstance = null;
    let planMonthlyBarInstance = null;
    let planTypeDoughnutInstance = null;
    let raporGaugeChartInstance = null;
    let raporNcDoughnutInstance = null;
    // Report sub-tab chart instances
    let kriterPerfDistInstance = null;
    let kriterWeightedScoreInstance = null;
    let uygKriterDistInstance = null;
    let uygSeverityDistInstance = null;
    let uygStatusDistInstance = null;
    let gozlemTypeDistInstance = null;
    let gozlemAreaDistInstance = null;
    let gozlemMonthlyDistInstance = null;
    let iyiUygKriterDistInstance = null;
    let iyiUygImpactDistInstance = null;
    let iyiUygShareDistInstance = null;
    let dfaStatusDistInstance = null;
    let dfaTargetDistInstance = null;
    let dfaProgressDistInstance = null;
    let uygTypeDoughnutInstance = null;
    let uygSeverityDoughnutInstance = null;
    let uygStatusDoughnutInstance = null;

    // View Mapping Definitions
    const viewMeta = {
      'dashboard': { title: 'Dashboard', subtitle: 'Tedarikçi performans genel görünüm', icon: 'layout-dashboard' },
      'tedarikciler': { title: 'Tedarikçiler', subtitle: 'Kayıtlı tedarikçi havuzu ve detaylı performans izleme', icon: 'users' },
      'performans-ozeti': { title: 'Performans Özeti', subtitle: 'Tedarikçi genel performans başarı oranları ve trend analizleri', icon: 'trending-up' },
      'kriter-performanslari': { title: 'Kriter Performansları', subtitle: 'Kriter bazlı tedarikçi başarı dereceleri ve matrisleri', icon: 'bar-chart-3' },
      'tedarikci-karneleri': { title: 'Tedarikçi Karneleri', subtitle: 'Bireysel tedarikçi performans karneleri ve gelişim analizi', icon: 'award' },
      'karsilastirma': { title: 'Tedarikçi Karşılaştırma', subtitle: 'Tedarikçileri kriter bazlı eşleştirme ve kıyaslama', icon: 'git-compare' },
      'hedefler': { title: 'Performans Hedefleri', subtitle: 'Yıllık ve dönemlik tedarikçi gelişim planları', icon: 'target' },
      'denetim-takvimi': { title: 'Denetim Takvimi', subtitle: 'Planlanan ve tamamlanan denetim takvimi süreçleri', icon: 'calendar' },
      'denetim-listesi': { title: 'Denetim Listesi', subtitle: 'Tedarikçi denetim havuzu, planlamalar ve denetçi performans takibi', icon: 'clipboard' },
      'denetim-plani': { title: 'Denetim Planı', subtitle: 'Yıllık ve dönemlik tedarikçi proses, ürün ve sistem denetim takvimi', icon: 'clipboard-list' },
      'denetim-planlari': { title: 'Denetim Planları', subtitle: 'Denetim soru formları ve denetim hazırlık süreçleri', icon: 'clipboard' },
      'denetim-raporlari': { title: 'Denetim Raporu', subtitle: 'Tedarikçi proses, ürün ve sistem denetimi detaylı sonuç raporu (DNM-2024-032)', icon: 'file-text' },
      'duzeltici-faaliyetler': { title: 'Düzeltici Faaliyetler (CAPA)', subtitle: 'Uygunsuzluklara bağlı başlatılan aksiyon ve gelişim süreçleri', icon: 'check-square' },
      'uygunsuzluklar': { title: 'Uygunsuzluklar', subtitle: 'Saha denetimleri ve girdi kontrol kaynaklı uygunsuzluk takip ve aksiyon merkezi', icon: 'alert-triangle' },
      'risk-degerlendirme': { title: 'Risk Değerlendirme', subtitle: 'Tedarikçi risk matrisi ve proaktif önlem planlaması', icon: 'alert-triangle' },
      'iletisim': { title: 'İletişim & Bildirimler', subtitle: 'Tedarikçiler ile doğrudan mesajlaşma ve sistem uyarıları', icon: 'message-square' },
      'raporlar': { title: 'Raporlar ve Analizler', subtitle: 'Performans özetleri ve PDF/Excel dışa aktarım raporları', icon: 'file-bar-chart-2' },
      'dokumanlar': { title: 'Dokümanlar', subtitle: 'Sertifikalar, kalite belgeleri ve sözleşme doküman havuzu', icon: 'folder-open' },
      'ayarlar': { title: 'Ayarlar', subtitle: 'Kriter ağırlıkları, kullanıcı izinleri ve sistem konfigürasyonu', icon: 'settings' },
      'roller-yetkiler': { title: 'Roller & Yetkiler', subtitle: 'Sistem rolleri, yetki matrisi ve erişim izinleri yönetimi', icon: 'shield' },
      'departmanlar': { title: 'Organizasyon Yapısı', subtitle: 'Şirket içi departmanlar, unvanlar ve hiyerarşik yapı tanımlamaları', icon: 'users' },
      'denetim-turleri': { title: 'Denetim Türleri Ayarları', subtitle: 'Denetim türleri, kapsamları, varsayılan ve raporlama süreleri', icon: 'shield' },
      'denetim-sablonlari': { title: 'Denetim Şablonları', subtitle: 'Denetim süreçlerinde kullanılacak soru formları ve değerlendirme şablonlarının yönetimi', icon: 'file-text' },
      'soru-havuzu': { title: 'Soru Havuzu', subtitle: 'Denetim sorularını yönetin, kategorize edin ve şablonlara ekleyin.', icon: 'help-circle' },
      'sablon-soru-iliskilendir': { title: 'Soru Ekle / İlişkilendir', subtitle: 'Denetim şablonuna soru havuzundan soru ekleyin veya ilişkilendirmeleri yönetin.', icon: 'link' },
      'varlik-yonetimi': { title: 'Varlık Yönetimi', subtitle: 'Sistem varlık envanteri, gruplar, kategoriler ve risk derecelendirme yönetimi', icon: 'server' },
      'surec-yonetimi': { title: 'Süreç Yönetimi', subtitle: 'Organizasyonel süreçleri, kategorileri ve sahiplerini yönetin.', icon: 'git-branch' },
      'projeler': { title: 'Projeler', subtitle: 'Tüm projelerinizi oluşturabilir, düzenleyebilir ve takip edebilirsiniz.', icon: 'folder' }
    };

    // State Router (Pure client SPA view switcher)
    function navigateToView(viewName) {
      // Find current active view before changing
      const activeViews = document.querySelectorAll('.view-container.active-view');
      let currentActiveViewName = null;
      if (activeViews.length > 0) {
        const activeViewId = activeViews[0].id;
        if (activeViewId) {
          currentActiveViewName = activeViewId.replace('view-', '');
        }
      }
      
      // If we are navigating to surec-editoru2, store the previous view
      if (viewName === 'surec-editoru2') {
        if (currentActiveViewName && currentActiveViewName !== 'surec-editoru2') {
          window.surecEditorBackView = currentActiveViewName;
        }
      } else {
        // Clear active workflow ID if navigating away from the editor
        window.activeWorkflowId = null;
      }
      const sharedHeader = document.querySelector('header.header');
      if (sharedHeader) {
        if (viewName === 'surec-editoru2') {
          sharedHeader.classList.add('hidden');
        } else {
          sharedHeader.classList.remove('hidden');
        }
      }

      if (viewName !== 'roller-yetkiler') {
        rolesEditingId = null;
        rolesEditingData = null;
        rolesDeletingConfirmationId = null;
      }

      const lang = getActiveLanguage();
      const meta = (window.LOCALES && window.LOCALES[lang] && window.LOCALES[lang].views && (window.LOCALES[lang].views[viewName] || window.LOCALES[lang].views[viewName.replace('-sub', '')])) || viewMeta[viewName] || { title: 'Sayfa Hazırlanıyor', subtitle: 'Çalışmalar devam ediyor.', icon: 'construction' };

      // Toggle sidebar active highlights
      document.querySelectorAll('.sidebar-nav-item, .sidebar-sub-item').forEach(item => {
        if (item.getAttribute('data-view') === viewName) {
          item.classList.add('active');
          // Open parent dropdown if sub-item
          const parentDropdown = item.closest('.sidebar-nav-dropdown');
          if (parentDropdown) {
            parentDropdown.classList.add('open');
          }
        } else {
          item.classList.remove('active');
        }
      });

      // Reset all views (with null safety)
      const detailView = document.getElementById('view-tedarikci-detay');
      if (detailView) {
        detailView.classList.remove('active-view');
        detailView.style.display = 'none';
      }
      if (viewDenetimDetay) {
        viewDenetimDetay.classList.remove('active-view');
        viewDenetimDetay.style.display = 'none';
      }
      if (viewDashboard) viewDashboard.classList.remove('active-view');
      if (viewTedarikciler) viewTedarikciler.classList.remove('active-view');
      if (viewOzet) viewOzet.classList.remove('active-view');
      if (viewKriter) viewKriter.classList.remove('active-view');
      if (viewKarne) viewKarne.classList.remove('active-view');
      if (viewDenetimListesi) viewDenetimListesi.classList.remove('active-view');
      if (viewDenetimPlani) viewDenetimPlani.classList.remove('active-view');
      if (viewDenetimRaporu) viewDenetimRaporu.classList.remove('active-view');
      if (viewUygunsuzluklar) viewUygunsuzluklar.classList.remove('active-view');
      if (viewDuzelticiFaaliyetler) viewDuzelticiFaaliyetler.classList.remove('active-view');
      if (viewRiskDegerlendirme) viewRiskDegerlendirme.classList.remove('active-view');
      if (viewIletisim) viewIletisim.classList.remove('active-view');
      if (viewRaporlar) viewRaporlar.classList.remove('active-view');
      if (viewDokumanlar) viewDokumanlar.classList.remove('active-view');
      if (viewAyarlar) viewAyarlar.classList.remove('active-view');
      if (viewDepartmanlar) viewDepartmanlar.classList.remove('active-view');
      if (viewRollerYetkiler) viewRollerYetkiler.classList.remove('active-view');
      if (viewKullanicilar) viewKullanicilar.classList.remove('active-view');
      if (viewSurecEditoru2) viewSurecEditoru2.classList.remove('active-view');
      if (viewDenetimSablonlari) viewDenetimSablonlari.classList.remove('active-view');
      if (viewDenetimTurleri) viewDenetimTurleri.classList.remove('active-view');
      if (viewSoruHavuzu) viewSoruHavuzu.classList.remove('active-view');
      if (viewSablonSoruIliskilendir) viewSablonSoruIliskilendir.classList.remove('active-view');
      if (viewVarlikYonetimi) viewVarlikYonetimi.classList.remove('active-view');
      if (viewSurecYonetimi) viewSurecYonetimi.classList.remove('active-view');
      if (viewProjeler) viewProjeler.classList.remove('active-view');
      if (viewPlaceholder) viewPlaceholder.classList.remove('active-view');

      // Route Dispatching
      if (viewName === 'dashboard') {
        viewDashboard.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderDashboardData();
      } else if (viewName === 'tedarikciler') {
        viewTedarikciler.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderTedarikcilerData();
      } else if (viewName === 'performans-ozeti') {
        viewOzet.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderOzetData();
      } else if (viewName === 'kriter-performanslari') {
        viewKriter.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderKriterData();
      } else if (viewName === 'tedarikci-karneleri') {
        viewKarne.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderKarneData();
      } else if (viewName === 'denetim-listesi') {
        viewDenetimListesi.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderDenetimListData();
      } else if (viewName === 'denetim-plani') {
        viewDenetimPlani.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderDenetimPlanData();
      } else if (viewName === 'denetim-detayi') {
        if (viewDenetimDetay) {
          viewDenetimDetay.classList.add('active-view');
          viewDenetimDetay.style.display = 'block';
          pageMainTitle.textContent = "Denetim Detayı";
          pageMainSubtitle.textContent = "Denetim süreci ve kriter bazlı bulgular";
        }
      } else if (viewName === 'denetim-raporlari') {
        viewDenetimRaporu.classList.add('active-view');
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;
        renderDenetimRaporData();
      } else if (viewName === 'uygunsuzluklar') {
        if (viewUygunsuzluklar) {
          viewUygunsuzluklar.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        }
      } else if (viewName === 'duzeltici-faaliyetler') {
        if (viewDuzelticiFaaliyetler) {
          viewDuzelticiFaaliyetler.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          dfaCurrentPage = 1;
          renderDfaData();
        }
      } else if (viewName === 'risk-degerlendirme') {
        if (viewRiskDegerlendirme) {
          viewRiskDegerlendirme.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          riskCurrentPage = 1;
          renderRiskData();
        }
      } else if (viewName === 'iletisim') {
        if (viewIletisim) {
          viewIletisim.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          renderIletisimData();
        }
      } else if (viewName === 'raporlar') {
        if (viewRaporlar) {
          viewRaporlar.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          raporlarCurrentPage = 1;
          renderRaporlarData();
        }
      } else if (viewName === 'dokumanlar') {
        if (viewDokumanlar) {
          viewDokumanlar.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          dokumanlarCurrentPage = 1;
          renderDokumanlarData();
        }
      } else if (viewName === 'ayarlar') {
        if (viewAyarlar) {
          viewAyarlar.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          renderAyarlarData();
        }
      } else if (viewName === 'departmanlar') {
        if (viewDepartmanlar) {
          viewDepartmanlar.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          renderDepartmanlarData();
        }
      } else if (viewName === 'roller-yetkiler') {
        if (viewRollerYetkiler) {
          viewRollerYetkiler.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          if (!rolesEventsInitialized) {
            initRollerYetkilerEvents();
            rolesEventsInitialized = true;
          }
          renderRollerYetkilerData();
        }
      } else if (viewName === 'kullanicilar') {
        if (viewKullanicilar) {
          viewKullanicilar.classList.add('active-view');
          pageMainTitle.textContent = "Kullanıcılar";
          pageMainSubtitle.textContent = "Sistem kullanıcılarını, rollerini ve durumlarını yönetin.";
          if (!kullanicilarEventsInitialized) {
            initKullanicilarEvents();
            kullanicilarEventsInitialized = true;
          }
          renderKullanicilarData();
        }
      } else if (viewName === 'surec-editoru2') {
        if (viewSurecEditoru2) {
          viewSurecEditoru2.classList.add('active-view');
          const db = getData();
          const activeWorkflowId = window.activeWorkflowId;
          const activeWorkflow = activeWorkflowId && db.surecIsAkislari ? db.surecIsAkislari.find(a => a.id === activeWorkflowId) : null;
          pageMainTitle.textContent = activeWorkflow ? `${activeWorkflow.name} - Süreç Çizim Editörü` : "Süreç Çizim Editörü";
          pageMainSubtitle.textContent = activeWorkflow ? `"${activeWorkflow.name}" iş akışı şemasını tasarlayın.` : "İş akış süreçlerinizi tasarlayın.";
          initSurecEditoru2();
        }
      } else if (viewName === 'denetim-sablonlari') {
        if (viewDenetimSablonlari) {
          viewDenetimSablonlari.classList.add('active-view');
          pageMainTitle.textContent = "Denetim Şablonları";
          pageMainSubtitle.textContent = "Denetim süreçlerinde kullanılacak soru formları ve değerlendirme şablonlarının yönetimi";
          if (!templatesEventsInitialized) {
            initTemplatesEvents();
            templatesEventsInitialized = true;
          }
          renderTemplatesData();
        }
      } else if (viewName === 'denetim-turleri') {
        if (viewDenetimTurleri) {
          viewDenetimTurleri.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          if (!auditTypesEventsInitialized) {
            initAuditTypesEvents();
            auditTypesEventsInitialized = true;
          }
          renderAuditTypesData();
        }
      } else if (viewName === 'soru-havuzu') {
        if (viewSoruHavuzu) {
          viewSoruHavuzu.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          if (!shEventsInitialized) {
            initSoruHavuzuEvents();
            shEventsInitialized = true;
          }
          renderSoruHavuzuData();
        }
      } else if (viewName === 'sablon-soru-iliskilendir') {
        if (viewSablonSoruIliskilendir) {
          viewSablonSoruIliskilendir.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
        }
      } else if (viewName === 'varlik-yonetimi') {
        if (viewVarlikYonetimi) {
          viewVarlikYonetimi.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          
          // Reset tab to Varlık Envanteri on menu click
          varlikActiveTab = 'envanteri';
          
          // Reset tab button UI highlight
          const tabs = viewVarlikYonetimi.querySelectorAll('.varlik-tab');
          if (tabs.length > 0) {
            tabs.forEach(t => t.classList.remove('active'));
            const envTab = Array.from(tabs).find(t => (t.getAttribute('data-varlik-tab') || '').includes('envanter'));
            if (envTab) envTab.classList.add('active');
          }
          
          // Reset subviews visibility
          const subViews = viewVarlikYonetimi.querySelectorAll('.varlik-sub-view');
          subViews.forEach(view => view.classList.add('sh-hidden'));
          const envView = document.getElementById('varlik-tab-content-envanteri');
          if (envView) envView.classList.remove('sh-hidden');

          if (!varlikEventsInitialized) {
            initVarlikEvents();
            varlikEventsInitialized = true;
          }
          renderVarlikYonetimiData();
        }
      } else if (viewName === 'surec-yonetimi') {
        if (viewSurecYonetimi) {
          viewSurecYonetimi.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          if (!surecYonetimiEventsInitialized) {
            initSurecYonetimiEvents();
            surecYonetimiEventsInitialized = true;
          }
          renderSurecYonetimiData();
        }
      } else if (viewName === 'projeler') {
        if (viewProjeler) {
          viewProjeler.classList.add('active-view');
          pageMainTitle.textContent = meta.title;
          pageMainSubtitle.textContent = meta.subtitle;
          if (!projelerEventsInitialized) {
            initProjelerEvents();
            projelerEventsInitialized = true;
          }
          renderProjelerData();
        }
      } else {
        viewPlaceholder.classList.add('active-view');
        const meta = viewMeta[viewName] || { title: 'Sayfa Hazırlanıyor', subtitle: 'Çalışmalar devam ediyor.', icon: 'construction' };
        pageMainTitle.textContent = meta.title;
        pageMainSubtitle.textContent = meta.subtitle;

        // Update placeholder icon and description
        placeholderIcon.setAttribute('data-lucide', meta.icon);
        placeholderTitle.textContent = meta.title;
        placeholderDesc.textContent = `${meta.title} ekranı geliştirme aşamasındadır. Standalone uygulamanın diğer ekran şablonlarıyla birlikte bir sonraki fazda aktif edilecektir.`;

        lucide.createIcons();
      }
    }

    // Toggle Sidebar collapse
    collapseBtn.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');

      // Toggle logo icon stroke
      setTimeout(() => {
        // Redraw charts on sidebar width change to keep responsiveness fluid
        if (window.doughnutChartInstance) window.doughnutChartInstance.resize();
        if (window.lineChartInstance) window.lineChartInstance.resize();
      }, 250);
    });

    // Handle dropdown menus in Sidebar
    document.querySelectorAll('.sidebar-nav-dropdown-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        if (sidebar.classList.contains('collapsed')) return;
        const parent = trigger.closest('.sidebar-nav-dropdown');
        parent.classList.toggle('open');
      });
    });

    // Attach click listeners to all view navigation links
    document.addEventListener('click', (e) => {
      const navItem = e.target.closest('[data-view]');
      if (navItem) {
        const viewName = navItem.getAttribute('data-view');
        // Reset filters when clicking directly on general sidebar links
        if (viewName === 'uygunsuzluklar' || viewName === 'duzeltici-faaliyetler') {
          const searchFilter = document.getElementById('uyg-filter-search');
          const statusFilter = document.getElementById('uyg-filter-status');
          const severityFilter = document.getElementById('uyg-filter-severity');
          const categoryFilter = document.getElementById('uyg-filter-category');
          const supplierFilter = document.getElementById('uyg-filter-supplier');
          const sourceFilter = document.getElementById('uyg-filter-source');
          if (searchFilter) searchFilter.value = '';
          if (statusFilter) statusFilter.value = viewName === 'duzeltici-faaliyetler' ? 'Düzeltici Faaliyette' : 'Tümü';
          if (severityFilter) severityFilter.value = 'Tümü';
          if (categoryFilter) categoryFilter.value = 'Tümü';
          if (supplierFilter) supplierFilter.value = 'Tümü';
          if (sourceFilter) sourceFilter.value = 'Tümü';
        }
        navigateToView(viewName);
      }

      const chartLink = e.target.closest('[data-target-view]');
      if (chartLink) {
        e.preventDefault();
        const targetView = chartLink.getAttribute('data-target-view');
        // Reset filters on dashboard click
        if (targetView === 'uygunsuzluklar') {
          const searchFilter = document.getElementById('uyg-filter-search');
          const statusFilter = document.getElementById('uyg-filter-status');
          const severityFilter = document.getElementById('uyg-filter-severity');
          const categoryFilter = document.getElementById('uyg-filter-category');
          const supplierFilter = document.getElementById('uyg-filter-supplier');
          const sourceFilter = document.getElementById('uyg-filter-source');
          if (searchFilter) searchFilter.value = '';
          if (statusFilter) statusFilter.value = 'Tümü';
          if (severityFilter) severityFilter.value = 'Tümü';
          if (categoryFilter) categoryFilter.value = 'Tümü';
          if (supplierFilter) supplierFilter.value = 'Tümü';
          if (sourceFilter) sourceFilter.value = 'Tümü';
        }
        navigateToView(targetView);
      }
    });

    // --- Dashboard UI Logic ---
    // Extracted and modularized to controllers/controller-dashboard.js

    // --- Tedarikçiler UI Logic ---
    // Extracted and modularized to controllers/controller-tedarikciler.js

    // ==========================================
    // Performans Özeti Dynamic Rendering & Actions
    // ==========================================
    function renderOzetData() {
      const data = getData();

      // 1. Render Sparkline on Mini Score Card
      const sparkCanvas = document.getElementById('ozet-spark-score');
      if (sparkCanvas) {
        const ctx = sparkCanvas.getContext('2d');
        ctx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);

        // Draw elegant gradient spark line
        const trendPts = [83.1, 84.5, 84.0, 85.8, 86.1, 87.6];
        const width = sparkCanvas.width;
        const height = sparkCanvas.height;
        const minVal = 80;
        const maxVal = 90;

        ctx.beginPath();
        trendPts.forEach((val, idx) => {
          const x = (idx / (trendPts.length - 1)) * (width - 4) + 2;
          const y = height - ((val - minVal) / (maxVal - minVal)) * (height - 4) - 2;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });

        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // 2. Render Score Distribution Doughnut Chart (Chart.js)
      const doughnutCtx = document.getElementById('ozet-doughnut-chart');
      if (doughnutCtx) {
        if (ozetDoughnutChartInstance) {
          ozetDoughnutChartInstance.destroy();
        }

        ozetDoughnutChartInstance = new Chart(doughnutCtx, {
          type: 'doughnut',
          data: {
            labels: ["90 - 100 (Mükemmel)", "70 - 89 (İyi)", "50 - 69 (Orta)", "0 - 49 (Zayıf)"],
            datasets: [{
              data: [48, 62, 12, 6],
              backgroundColor: ["#10b981", "#1e6ffd", "#f59e0b", "#ef4444"],
              borderWidth: 2,
              borderColor: '#ffffff',
              hoverOffset: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '72%',
            plugins: {
              legend: {
                position: 'right',
                labels: {
                  boxWidth: 10,
                  font: { family: 'Inter', size: 10.5, weight: '500' },
                  color: '#475569',
                  padding: 8
                }
              },
              tooltip: {
                backgroundColor: '#1e293b',
                padding: 10,
                cornerRadius: 6,
                callbacks: {
                  label: function (context) {
                    const total = 128;
                    const val = context.raw;
                    const pct = ((val / total) * 100).toFixed(1);
                    return ` ${context.label}: ${val} (${pct}%)`;
                  }
                }
              }
            }
          },
          plugins: [{
            id: 'centerText',
            afterDraw: function (chart) {
              const width = chart.width;
              const height = chart.height;
              const ctx = chart.ctx;
              ctx.restore();

              // Draw "128"
              ctx.font = "800 24px Inter";
              ctx.textBaseline = "middle";
              ctx.fillStyle = "#1e293b";
              const text1 = "128";
              const text1X = Math.round((chart.chartArea.left + chart.chartArea.right) / 2 - ctx.measureText(text1).width / 2);
              const text1Y = Math.round((chart.chartArea.top + chart.chartArea.bottom) / 2 - 10);
              ctx.fillText(text1, text1X, text1Y);

              // Draw "Tedarikçi"
              ctx.font = "500 11px Inter";
              ctx.fillStyle = "#94a3b8";
              const text2 = "Tedarikçi";
              const text2X = Math.round((chart.chartArea.left + chart.chartArea.right) / 2 - ctx.measureText(text2).width / 2);
              const text2Y = Math.round((chart.chartArea.top + chart.chartArea.bottom) / 2 + 14);
              ctx.fillText(text2, text2X, text2Y);

              ctx.save();
            }
          }]
        });
      }

      // 3. Render Trend Comparison Line Chart
      const lineCtx = document.getElementById('ozet-line-chart');
      if (lineCtx) {
        if (ozetLineChartInstance) {
          ozetLineChartInstance.destroy();
        }

        ozetLineChartInstance = new Chart(lineCtx, {
          type: 'line',
          data: {
            labels: ["Ara 2023", "Oca 2024", "Şub 2024", "Mar 2024", "Nis 2024", "May 2024"],
            datasets: [{
              label: 'Ortalama Skor',
              data: [71.2, 75.6, 76.8, 74.3, 73.1, 87.6],
              borderColor: '#1e6ffd',
              backgroundColor: 'rgba(30, 111, 253, 0.05)',
              borderWidth: 3,
              pointBackgroundColor: '#1e6ffd',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 2,
              pointRadius: 4,
              fill: true,
              tension: 0.35
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#1e293b',
                padding: 10,
                cornerRadius: 6,
                callbacks: {
                  label: function (context) {
                    return ` Skor: %${context.parsed.y.toFixed(1).replace('.', ',')}`;
                  }
                }
              }
            },
            scales: {
              y: {
                min: 50,
                max: 100,
                ticks: {
                  stepSize: 10,
                  color: '#94a3b8',
                  font: { family: 'Inter', size: 9.5 }
                },
                grid: { color: '#f1f5f9' },
                border: { dash: [4, 4], color: 'transparent' }
              },
              x: {
                ticks: {
                  color: '#94a3b8',
                  font: { family: 'Inter', size: 9.5 }
                },
                grid: { display: false },
                border: { color: 'transparent' }
              }
            }
          }
        });
      }

      // 4. Render Criteria averages list
      const criteriaList = document.getElementById('ozet-criteria-list');
      if (criteriaList) {
        const criteriaData = [
          { name: "Kalite", score: 91.2, color: "#10b981" },
          { name: "Teslimat", score: 88.7, color: "#1e6ffd" },
          { name: "Fiyat", score: 84.1, color: "#f59e0b" },
          { name: "Hizmet", score: 86.5, color: "#8b5cf6" },
          { name: "Dokümantasyon", score: 82.3, color: "#14b8a6" }
        ];
        criteriaList.innerHTML = '';
        criteriaData.forEach(c => {
          const item = document.createElement('div');
          item.innerHTML = `
            <div class="u-663752d6">
              <span>${c.name}</span>
              <span style="font-weight: 700; color: ${c.color};">${c.score.toFixed(1).replace('.', ',')}%</span>
            </div>
            <div class="u-a2cd970b">
              <div style="width: ${c.score}%; height: 100%; background-color: ${c.color}; border-radius: 2.5px;"></div>
            </div>
          `;
          criteriaList.appendChild(item);
        });
      }

      // 5. Render Categories Averages Table
      const catTbody = document.getElementById('ozet-category-tbody');
      if (catTbody) {
        const catData = [
          { name: "Makine & Ekipman", count: 42, score: 89.2, change: "+4,2", positive: true },
          { name: "Otomotiv", count: 35, score: 87.8, change: "+3,8", positive: true },
          { name: "Elektronik", count: 28, score: 86.5, change: "+5,1", positive: true },
          { name: "Endüstriyel", count: 15, score: 84.6, change: "+2,3", positive: true },
          { name: "Takım & Kalıp", count: 5, score: 82.1, change: "-1,2", positive: false },
          { name: "Lojistik", count: 3, score: 78.4, change: "+0,5", positive: true }
        ];
        catTbody.innerHTML = '';
        catData.forEach(c => {
          const tr = document.createElement('tr');
          const pillClass = c.positive ? 'positive' : 'negative';
          const icon = c.positive ? 'trending-up' : 'trending-down';
          tr.innerHTML = `
            <td class="u-6dba67c6">${c.name}</td>
            <td class="u-274ec1b3">${c.count}</td>
            <td class="u-a2d6e198">%${c.score.toFixed(1).replace('.', ',')}</td>
            <td class="u-7023da70">
              <span class="trend-pill ${pillClass} u-5017c440">
                <i data-lucide="${icon}" class="u-0cd5462a"></i>
                ${c.change}
              </span>
            </td>
          `;
          catTbody.appendChild(tr);
        });
      }

      // 6. Render Top 5 Suppliers List
      const topList = document.getElementById('ozet-top-suppliers');
      if (topList) {
        const tops = [
          { name: "ABC Makine Ltd.", category: "Makine & Ekipman", score: 96.5 },
          { name: "XYZ Elektronik A.Ş.", category: "Elektronik", score: 94.1 },
          { name: "Kalite Parça San. ve Tic. Ltd.", category: "Otomotiv", score: 92.3 },
          { name: "Tekno Endüstri A.Ş.", category: "Endüstriyel", score: 90.4 },
          { name: "Mekanik Sistemler Ltd.", category: "Makine & Ekipman", score: 89.7 }
        ];
        topList.innerHTML = '';
        tops.forEach((s, idx) => {
          const div = document.createElement('div');
          div.className = 'ranking-list-item';
          const badgeClass = idx === 0 ? 'top-1' : (idx === 1 ? 'top-2' : (idx === 2 ? 'top-3' : 'other'));
          div.innerHTML = `
            <div class="u-535013e8">
              <span class="ranking-badge ${badgeClass}">${idx + 1}</span>
              <div class="u-ad67f16e">
                <span class="u-fa177ec9">${s.name}</span>
                <span class="u-5a74a146">${s.category}</span>
              </div>
            </div>
            <span class="u-55e4759b">${s.score.toFixed(1).replace('.', ',')}</span>
          `;
          topList.appendChild(div);
        });
      }

      // 7. Render Critical Alert Suppliers List
      const criticalList = document.getElementById('ozet-critical-suppliers');
      if (criticalList) {
        const crits = [
          { name: "Global Metal San. A.Ş.", category: "Otomotiv", score: 58.2, change: "-6,4" },
          { name: "Precision Tools Ltd.", category: "Endüstriyel", score: 72.6, change: "-3,8" },
          { name: "Beta Elektrik San. Ltd.", category: "Elektronik", score: 68.3, change: "-5,2" },
          { name: "Lojistik Partner A.Ş.", category: "Hizmet", score: 82.1, change: "-2,1" },
          { name: "Yeni Tedarikçi", category: "Ham Madde", score: 45.0, change: "Eksik Değ." }
        ];
        criticalList.innerHTML = '';
        crits.forEach(s => {
          const div = document.createElement('div');
          div.className = 'ranking-list-item';
          const dropPill = s.change === "Eksik Değ."
            ? `<span class="trend-pill neutral u-5017c440">Veri Yok</span>`
            : `<span class="trend-pill negative u-5017c440">↓ ${s.change.replace('-', '')}</span>`;
          div.innerHTML = `
            <div class="u-535013e8">
              <div class="ranking-badge other u-d1316fdc">
                <i data-lucide="alert-triangle" class="u-aab39b45"></i>
              </div>
              <div class="u-ad67f16e">
                <span class="u-fa177ec9">${s.name}</span>
                <span class="u-5a74a146">${s.category} - Skor: ${s.score.toFixed(1).replace('.', ',')}</span>
              </div>
            </div>
            ${dropPill}
          `;
          criticalList.appendChild(div);
        });
      }

      lucide.createIcons();
    }

    function initOzetEvents() {
      const exportBtn = document.getElementById('ozet-export-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Tedarikçi Genel Performans Özet Raporu PDF formatında başarıyla dışa aktarıldı (Simüle Edildi).');
        });
      }
    }

    // ==========================================
    // Kriter Performansları Dynamic Rendering & Actions
    // ==========================================
    let kriterMatrixCurrentPage = 1;
    let kriterMatrixLimit = 5;

    function renderKriterData() {
      const data = getData();

      // 1. Populate Supplier filter selector dynamically
      const supSelect = document.getElementById('kriter-filter-supplier');
      if (supSelect && supSelect.options.length <= 1) {
        supSelect.innerHTML = '<option value="Tümü">Tümü</option>';
        data.suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.name;
          opt.textContent = s.name;
          supSelect.appendChild(opt);
        });
      }

      // Get current filters
      const selectedSup = document.getElementById('kriter-filter-supplier').value;
      const selectedCat = document.getElementById('kriter-filter-category').value;
      const matrixQuery = document.getElementById('kriter-matrix-search').value.toLowerCase();

      // 2. Render Left Card: Kriter Performans Skorları
      const criteriaScores = [
        { name: "Kalite", group: "Kalite Yönetimi", weight: 25, avg: 91.2, prev: 87.4, positive: true },
        { name: "Teslimat", group: "Tedarik", weight: 20, avg: 88.7, prev: 85.2, positive: true },
        { name: "Fiyat", group: "Maliyet", weight: 15, avg: 84.1, prev: 81.3, positive: true },
        { name: "Hizmet", group: "Hizmet Yönetimi", weight: 15, avg: 86.5, prev: 82.1, positive: true },
        { name: "Dokümantasyon", group: "Süreç & Uyum", weight: 10, avg: 82.3, prev: 80.1, positive: true },
        { name: "Teknik Yeterlilik", group: "Kalite Yönetimi", weight: 5, avg: 90.4, prev: 86.7, positive: true },
        { name: "İletişim", group: "Hizmet Yönetimi", weight: 5, avg: 89.2, prev: 85.0, positive: true },
        { name: "Sürdürülebilirlik", group: "Süreç & Uyum", weight: 5, avg: 77.6, prev: 75.1, positive: true }
      ];

      const scoreTbody = document.getElementById('kriter-skorlari-tbody');
      if (scoreTbody) {
        scoreTbody.innerHTML = '';
        criteriaScores.forEach(c => {
          const diff = c.avg - c.prev;
          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="u-6dba67c6">${c.name}</td>
            <td class="u-24d1223a">${c.group}</td>
            <td class="u-ecaaaec5">%${c.weight}</td>
            <td class="u-a2d6e198">%${c.avg.toFixed(1).replace('.', ',')}</td>
            <td class="u-274ec1b3">%${c.prev.toFixed(1).replace('.', ',')}</td>
            <td class="u-7023da70">
              <span class="trend-pill positive u-8dd66ede">
                <i data-lucide="trending-up" class="u-b4473ba3"></i>
                +${diff.toFixed(1).replace('.', ',')}
              </span>
            </td>
          `;
          scoreTbody.appendChild(tr);
        });
      }

      // 3. Render Right Panel: Kriter Performans Dağılımı (Bar fill lists)
      const barList = document.getElementById('kriter-dagilimi-bar-list');
      if (barList) {
        barList.innerHTML = '';
        criteriaScores.forEach(c => {
          const colorMap = c.avg >= 90 ? '#10b981' : (c.avg >= 80 ? '#1e6ffd' : '#f59e0b');
          const div = document.createElement('div');
          div.innerHTML = `
            <div class="u-b8f99863">
              <span>${c.name}</span>
              <span>%${c.avg.toFixed(1).replace('.', ',')}</span>
            </div>
            <div class="u-a2cd970b">
              <div style="width: ${c.avg}%; height: 100%; background-color: ${colorMap}; border-radius: 2.5px;"></div>
            </div>
          `;
          barList.appendChild(div);
        });
      }

      // 4. Render Bottom Matrix Table with Pagination
      const matrixTbody = document.getElementById('kriter-matrix-tbody');
      if (matrixTbody) {
        // Detailed matrix mock database records
        const matrixData = [
          { name: "ABC Makine Ltd.", cat: "Makine & Ekipman", scores: [98, 96, 92, 97, 95, 98, 96, 94], avg: 96.5 },
          { name: "XYZ Elektronik A.Ş.", cat: "Elektronik", scores: [95, 93, 90, 95, 96, 94, 95, 92], avg: 94.1 },
          { name: "Kalite Parça San. ve Tic. Ltd.", cat: "Otomotiv", scores: [94, 91, 88, 92, 93, 92, 93, 90], avg: 92.3 },
          { name: "Tekno Endüstri A.Ş.", cat: "Endüstriyel", scores: [92, 89, 85, 90, 91, 90, 91, 88], avg: 90.4 },
          { name: "Mekanik Sistemler Ltd.", cat: "Makine & Ekipman", scores: [91, 88, 84, 89, 90, 89, 90, 87], avg: 89.7 },
          { name: "Lojistik Partner A.Ş.", cat: "Hizmet", scores: [84, 80, 79, 83, 81, 82, 83, 80], avg: 82.1 },
          { name: "Precision Tools Ltd.", cat: "Endüstriyel", scores: [75, 72, 68, 74, 70, 73, 72, 69], avg: 72.6 },
          { name: "Tekstil Dünyası Ltd.", cat: "Tekstil", scores: [68, 64, 60, 66, 65, 63, 66, 62], avg: 65.4 },
          { name: "Global Metal San. A.Ş.", cat: "Otomotiv", scores: [60, 56, 52, 58, 62, 59, 58, 55], avg: 58.2 },
          { name: "Gıda Lojistik A.Ş.", cat: "Hizmet", scores: [45, 42, 40, 46, 48, 44, 45, 41], avg: 44.8 }
        ];

        // Filter matrix
        let filteredMatrix = matrixData.filter(m => {
          const matchesSup = selectedSup === 'Tümü' || m.name === selectedSup;
          const matchesCat = selectedCat === 'Tümü' || m.cat === selectedCat;
          const matchesQuery = m.name.toLowerCase().includes(matrixQuery);
          return matchesSup && matchesCat && matchesQuery;
        });

        const totalFiltered = filteredMatrix.length;
        const maxPage = Math.ceil(totalFiltered / kriterMatrixLimit) || 1;
        if (kriterMatrixCurrentPage > maxPage) kriterMatrixCurrentPage = maxPage;

        const startIdx = (kriterMatrixCurrentPage - 1) * kriterMatrixLimit;
        const endIdx = startIdx + kriterMatrixLimit;
        const paginatedData = filteredMatrix.slice(startIdx, endIdx);

        // Update Matrix Table Rows
        matrixTbody.innerHTML = '';
        if (totalFiltered === 0) {
          matrixTbody.innerHTML = `
            <tr>
              <td colspan="10" class="u-ea4c13c2">
                Arama kriterlerine uyan tedarikçi matris verisi bulunamadı.
              </td>
            </tr>
          `;
        } else {
          paginatedData.forEach(m => {
            const tr = document.createElement('tr');

            // Format dynamic scores styling
            const tdScores = m.scores.map(s => {
              const color = s >= 90 ? 'var(--success)' : (s >= 75 ? 'var(--primary)' : (s >= 60 ? 'var(--orange)' : 'var(--danger)'));
              return `<td style="text-align: center; font-weight: 600; color: ${color};">${s}</td>`;
            }).join('');

            const avgColor = m.avg >= 90 ? 'var(--success)' : (m.avg >= 75 ? 'var(--primary)' : (m.avg >= 60 ? 'var(--orange)' : 'var(--danger)'));
            const avgBg = m.avg >= 90 ? 'var(--success-light)' : (m.avg >= 75 ? 'var(--primary-light)' : (m.avg >= 60 ? 'var(--warning-light)' : 'var(--danger-light)'));

            tr.innerHTML = `
              <td class="u-981ec383">${m.name}</td>
              ${tdScores}
              <td class="u-7023da70">
                <span class="score-badge" style="background-color: ${avgBg}; color: ${avgColor}; font-weight: 700;">${m.avg.toFixed(1).replace('.', ',')}</span>
              </td>
            `;
            matrixTbody.appendChild(tr);
          });
        }

        // Update Matrix Pagination details
        const detailsEl = document.getElementById('kriter-matrix-pagination-info');
        if (detailsEl) {
          const toNum = Math.min(endIdx, totalFiltered);
          detailsEl.textContent = totalFiltered > 0 ? `${startIdx + 1}-${toNum} / ${totalFiltered} tedarikçi` : '0 tedarikçi';
        }

        // Render Pagination buttons
        const pagBtns = document.getElementById('kriter-matrix-pagination-buttons');
        if (pagBtns) {
          pagBtns.innerHTML = '';

          // Prev
          const prevBtn = document.createElement('button');
          prevBtn.className = `pagination-btn ${kriterMatrixCurrentPage === 1 ? 'disabled' : ''}`;
          prevBtn.innerHTML = '<i data-lucide="chevron-left" class="u-9e595149"></i>';
          prevBtn.addEventListener('click', () => {
            if (kriterMatrixCurrentPage > 1) {
              kriterMatrixCurrentPage--;
              renderKriterData();
            }
          });
          pagBtns.appendChild(prevBtn);

          // Numeric buttons
          for (let i = 1; i <= maxPage; i++) {
            const btn = document.createElement('button');
            btn.className = `pagination-btn ${kriterMatrixCurrentPage === i ? 'active' : ''}`;
            btn.textContent = i;
            btn.addEventListener('click', () => {
              kriterMatrixCurrentPage = i;
              renderKriterData();
            });
            pagBtns.appendChild(btn);
          }

          // Next
          const nextBtn = document.createElement('button');
          nextBtn.className = `pagination-btn ${kriterMatrixCurrentPage === maxPage ? 'disabled' : ''}`;
          nextBtn.innerHTML = '<i data-lucide="chevron-right" class="u-9e595149"></i>';
          nextBtn.addEventListener('click', () => {
            if (kriterMatrixCurrentPage < maxPage) {
              kriterMatrixCurrentPage++;
              renderKriterData();
            }
          });
          pagBtns.appendChild(nextBtn);
        }
      }

      lucide.createIcons();
    }

    function initKriterEvents() {
      // Event triggers
      const filterSelectors = [
        'kriter-filter-supplier',
        'kriter-filter-category',
        'kriter-filter-criteria',
        'kriter-filter-group'
      ];

      filterSelectors.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            kriterMatrixCurrentPage = 1;
            renderKriterData();
          });
        }
      });

      const searchInput = document.getElementById('kriter-matrix-search');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          kriterMatrixCurrentPage = 1;
          renderKriterData();
        });
      }

      const limitSelect = document.getElementById('kriter-matrix-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          kriterMatrixLimit = parseInt(e.target.value) || 5;
          kriterMatrixCurrentPage = 1;
          renderKriterData();
        });
      }

      const clearBtn = document.getElementById('kriter-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          document.getElementById('kriter-filter-supplier').value = 'Tümü';
          document.getElementById('kriter-filter-category').value = 'Tümü';
          document.getElementById('kriter-filter-criteria').value = 'Tümü';
          document.getElementById('kriter-filter-group').value = 'Tümü';
          document.getElementById('kriter-matrix-search').value = '';
          kriterMatrixCurrentPage = 1;
          renderKriterData();
        });
      }

      const exportBtn = document.getElementById('kriter-export-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Kriter Performans Raporu PDF formatında başarıyla dışa aktarıldı (Simüle Edildi).');
        });
      }
    }

    // ==========================================
    // Tedarikçi Karneleri Dynamic Rendering & Actions
    // ==========================================
    function renderKarneData() {
      const data = getData();

      // 1. Populate Karne Supplier Select Box dynamically
      const karneSelect = document.getElementById('karne-supplier-select');
      if (karneSelect && karneSelect.options.length === 0) {
        data.suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = s.name;
          karneSelect.appendChild(opt);
        });

        // Select first supplier by default
        if (data.suppliers.length > 0) {
          karneSelect.value = data.suppliers[0].id;
        }
      }

      const currentSelectedId = parseInt(karneSelect.value) || 1;
      const supplier = data.suppliers.find(s => s.id === currentSelectedId) || data.suppliers[0];

      if (!supplier) return;

      // 1b. Update Supplier Logo dynamically based on selection
      const logoEl = document.getElementById('karne-supplier-logo');
      if (logoEl) {
        if (supplier.name.includes("ABC")) {
          logoEl.innerHTML = `<img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'>ABC</text></svg>" style="width: 100%; height: 100%; object-fit: contain;"/>`;
        } else {
          const initials = supplier.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
          logoEl.innerHTML = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' class="u-ec6dc0c5"><rect width='100' height='100' rx='6' fill='%23eff6ff'/><text x='50%' y='55%' font-family='sans-serif' font-weight='700' font-size='32' fill='%231e6ffd' text-anchor='middle' alignment-baseline='middle'>${initials}</text></svg>`;
        }
      }

      // 2. Render Header details
      document.getElementById('karne-info-category').textContent = supplier.category;

      const approvalBadgeEl = document.getElementById('karne-info-approval');
      const badgeClass = supplier.approvalStatus === 'Onaylı' ? 'active-status' : (supplier.approvalStatus === 'Pasif' ? 'passive-status' : 'pending-status');
      approvalBadgeEl.innerHTML = `<span class="badge ${badgeClass} u-efb25ba4">${supplier.approvalStatus}</span>`;

      document.getElementById('karne-info-date').textContent = supplier.lastAudit || '05.05.2024';

      // Update KPI score labels
      const scoreNum = document.getElementById('karne-score-num');
      const scoreClass = document.getElementById('karne-score-class');
      scoreNum.textContent = supplier.score.toFixed(1).replace('.', ',');

      let ratingClassStr = 'Mükemmel';
      let ratingColor = 'var(--success)';
      let starCount = 5;
      if (supplier.score >= 90) {
        ratingClassStr = 'Mükemmel';
        ratingColor = 'var(--success)';
        starCount = 5;
      } else if (supplier.score >= 70) {
        ratingClassStr = 'İyi Performans';
        ratingColor = 'var(--primary)';
        starCount = 4;
      } else if (supplier.score >= 50) {
        ratingClassStr = 'Orta Performans';
        ratingColor = 'var(--orange)';
        starCount = 3;
      } else {
        ratingClassStr = 'Takip Gerekli';
        ratingColor = 'var(--danger)';
        starCount = 2;
      }

      scoreNum.style.color = ratingColor;
      scoreClass.style.color = ratingColor;
      scoreClass.textContent = ratingClassStr;

      // Render stars dynamically
      const starsWrapper = document.querySelector('#view-tedarikci-karneleri .stars-container');
      if (starsWrapper) {
        starsWrapper.innerHTML = '';
        for (let i = 1; i <= 5; i++) {
          const starIcon = document.createElement('i');
          starIcon.setAttribute('data-lucide', 'star');
          starIcon.style.width = '14px';
          starIcon.style.height = '14px';
          if (i <= starCount) {
            starIcon.style.fill = '#fbbf24';
            starIcon.style.stroke = '#fbbf24';
          } else {
            starIcon.style.fill = '#e2e8f0';
            starIcon.style.stroke = '#cbd5e1';
          }
          starsWrapper.appendChild(starIcon);
        }
      }

      // 3. Render Semicircular SVG Gauge Meter
      const svgPath = document.getElementById('karne-gauge-svg-path');
      if (svgPath) {
        const pct = supplier.score / 100;
        // Semicircle perimeter is 110
        const dashOffset = 110 * (1 - pct);
        svgPath.setAttribute('stroke-dashoffset', dashOffset);

        let strokeColor = '#10b981'; // green
        if (supplier.score < 50) strokeColor = '#ef4444'; // red
        else if (supplier.score < 70) strokeColor = '#f59e0b'; // orange
        else if (supplier.score < 90) strokeColor = '#1e6ffd'; // blue

        svgPath.setAttribute('stroke', strokeColor);
      }

      // 4. Render Bireysel Dönemsel Trend Line Chart
      const trendCtx = document.getElementById('karne-trend-canvas');
      if (trendCtx) {
        if (karneTrendChartInstance) {
          karneTrendChartInstance.destroy();
        }

        const trendMockPts = supplier.trend || [supplier.score - 8, supplier.score - 5, supplier.score - 4, supplier.score - 2, supplier.score];

        // Standardize to 6 data points
        while (trendMockPts.length < 6) {
          trendMockPts.unshift(trendMockPts[0] - 2);
        }

        const trendCtx2d = trendCtx.getContext('2d');
        const trendGradient = trendCtx2d.createLinearGradient(0, 0, 0, 180);
        trendGradient.addColorStop(0, 'rgba(30, 111, 253, 0.15)');
        trendGradient.addColorStop(1, 'rgba(30, 111, 253, 0.0)');

        // Inline plugin to draw data values above line chart nodes
        const datalabelsPlugin = {
          id: 'datalabels',
          afterDatasetsDraw(chart) {
            const { ctx, data } = chart;
            ctx.save();
            ctx.font = 'bold 10.5px Inter, sans-serif';
            ctx.fillStyle = '#1e293b';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';

            chart.getDatasetMeta(0).data.forEach((datapoint, index) => {
              const value = data.datasets[0].data[index];
              const formattedVal = typeof value === 'number' ? value.toFixed(1).replace('.', ',') : value;
              ctx.fillText(formattedVal, datapoint.x, datapoint.y - 8);
            });
            ctx.restore();
          }
        };

        karneTrendChartInstance = new Chart(trendCtx, {
          type: 'line',
          plugins: [datalabelsPlugin],
          data: {
            labels: ["Ara 2023", "Oca 2024", "Şub 2024", "Mar 2024", "Nis 2024", "May 2024"],
            datasets: [{
              label: 'Performans Skoru',
              data: trendMockPts,
              borderColor: '#1e6ffd',
              backgroundColor: trendGradient,
              borderWidth: 3,
              pointBackgroundColor: '#1e6ffd',
              pointBorderColor: '#ffffff',
              pointBorderWidth: 2,
              pointRadius: 5,
              pointHoverRadius: 7,
              fill: true,
              tension: 0.35
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#1e293b',
                padding: 10,
                cornerRadius: 6,
                callbacks: {
                  label: function (context) {
                    return ` Skor: %${context.parsed.y.toFixed(1).replace('.', ',')}`;
                  }
                }
              }
            },
            scales: {
              y: {
                min: 0,
                max: 100,
                ticks: {
                  stepSize: 25,
                  color: '#94a3b8',
                  font: { family: 'Inter', size: 9.5 }
                },
                grid: { color: '#f1f5f9' },
                border: { color: 'transparent' }
              },
              x: {
                ticks: {
                  color: '#94a3b8',
                  font: { family: 'Inter', size: 9.5 }
                },
                grid: { display: false },
                border: { color: 'transparent' }
              }
            }
          }
        });
      }

      // 5. Render Karne Criteria success table rows
      const karneKriterTbody = document.getElementById('karne-kriter-tbody');
      if (karneKriterTbody) {
        karneKriterTbody.innerHTML = '';

        // Weighted criteria values matching supplier average score
        let subScores = [];
        let totalPrevScore = 93.0;
        let totalDiff = 3.5;

        if (supplier.name.includes("ABC")) {
          subScores = [
            { name: "Kalite", weight: 25, score: 96.0, prev: 92.0, color: "#10b981" },
            { name: "Teslimat", weight: 20, score: 94.0, prev: 89.0, color: "#3b82f6" },
            { name: "Fiyat", weight: 15, score: 92.0, prev: 90.0, color: "#f97316" },
            { name: "Hizmet", weight: 15, score: 95.0, prev: 91.0, color: "#8b5cf6" },
            { name: "Dokümantasyon", weight: 10, score: 90.0, prev: 85.0, color: "#06b6d4" },
            { name: "Teknik Yeterlilik", weight: 5, score: 92.0, prev: 88.0, color: "#1e3a8a" },
            { name: "İletişim", weight: 5, score: 94.0, prev: 90.0, color: "#4f46e5" },
            { name: "Sürdürülebilirlik", weight: 5, score: 88.0, prev: 80.0, color: "#a16207" }
          ];
          totalPrevScore = 93.0;
          totalDiff = 3.5;
        } else {
          const baseScore = supplier.score;
          subScores = [
            { name: "Kalite", weight: 25, score: Math.round(baseScore + 1.5), prev: Math.round(baseScore - 2.5), color: "#10b981" },
            { name: "Teslimat", weight: 20, score: Math.round(baseScore + 0.8), prev: Math.round(baseScore - 3.2), color: "#3b82f6" },
            { name: "Fiyat", weight: 15, score: Math.round(baseScore - 2.4), prev: Math.round(baseScore - 4.4), color: "#f97316" },
            { name: "Hizmet", weight: 15, score: Math.round(baseScore - 0.5), prev: Math.round(baseScore - 3.5), color: "#8b5cf6" },
            { name: "Dokümantasyon", weight: 10, score: Math.round(baseScore - 1.2), prev: Math.round(baseScore - 5.2), color: "#06b6d4" },
            { name: "Teknik Yeterlilik", weight: 5, score: Math.round(baseScore + 2.0), prev: Math.round(baseScore - 2.0), color: "#1e3a8a" },
            { name: "İletişim", weight: 5, score: Math.round(baseScore + 1.1), prev: Math.round(baseScore - 2.9), color: "#4f46e5" },
            { name: "Sürdürülebilirlik", weight: 5, score: Math.round(baseScore - 4.2), prev: Math.round(baseScore - 8.2), color: "#a16207" }
          ];

          subScores.forEach(c => {
            if (c.score > 100) c.score = 100;
            if (c.score < 0) c.score = 0;
            if (c.prev > 100) c.prev = 100;
            if (c.prev < 0) c.prev = 0;
          });
          totalPrevScore = Math.round(baseScore - 3.5);
          totalDiff = baseScore - totalPrevScore;
        }

        subScores.forEach(c => {
          const weighted = (c.score * c.weight) / 100;
          const prevScoreVal = c.prev;
          const diff = c.score - prevScoreVal;
          const diffSign = diff >= 0 ? '↑' : '↓';
          const diffColor = diff >= 0 ? 'var(--success)' : 'var(--danger)';

          const tr = document.createElement('tr');
          tr.innerHTML = `
            <td class="u-a664699f">${c.name}</td>
            <td class="u-4debea66">${c.weight}</td>
            <td>
              <div class="u-ac6d8f6a">
                <div style="width: ${c.score}%; height: 100%; background-color: ${c.color}; border-radius: 3px;"></div>
              </div>
            </td>
            <td class="u-5a0bd9fe">${c.score.toFixed(1).replace('.', ',')}</td>
            <td class="u-c9b303bf">${weighted.toFixed(1).replace('.', ',')}</td>
            <td class="u-274ec1b3">${prevScoreVal.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center; font-weight: 600; color: ${diffColor};">
              ${diffSign} ${Math.abs(diff).toFixed(1).replace('.', ',')}
            </td>
          `;
          karneKriterTbody.appendChild(tr);
        });

        // Add TOTAL / TOPLAM row
        const totalTr = document.createElement('tr');
        totalTr.style.borderTop = '2px solid var(--border-color)';
        totalTr.style.backgroundColor = '#fafbfc';
        totalTr.style.fontWeight = '700';
        totalTr.innerHTML = `
          <td class="u-4aecb4f8">Toplam</td>
          <td class="u-0b810155">100</td>
          <td></td>
          <td class="u-e50bd7c3">${supplier.score.toFixed(1).replace('.', ',')}</td>
          <td class="u-0b810155">-</td>
          <td class="u-69f7197a">${totalPrevScore.toFixed(1).replace('.', ',')}</td>
          <td class="u-5a0bd9fe">
            ↑ ${totalDiff.toFixed(1).replace('.', ',')}
          </td>
        `;
        karneKriterTbody.appendChild(totalTr);

        // 6. Populate dynamic Strengths / Growth lists
        const strongList = document.getElementById('karne-list-strong');
        const weakList = document.getElementById('karne-list-weak');

        if (supplier.name.includes("ABC")) {
          if (strongList) {
            strongList.innerHTML = `
              <li><i data-lucide="check" class="u-9d1c7abf"></i> Kalite performansı hedefin üzerinde</li>
              <li><i data-lucide="check" class="u-9d1c7abf"></i> Teslimat sürekliliği yüksek</li>
              <li><i data-lucide="check" class="u-9d1c7abf"></i> Hizmet ve destek kalitesi çok iyi</li>
            `;
          }
          if (weakList) {
            weakList.innerHTML = `
              <li><i data-lucide="alert-triangle" class="u-d8057273"></i> Fiyat rekabetçiliğinde iyileştirme alanı var</li>
              <li><i data-lucide="alert-triangle" class="u-d8057273"></i> Sürdürülebilirlik performansı geliştirilebilir</li>
            `;
          }
        } else {
          const sortedSubScores = [...subScores].sort((a, b) => b.score - a.score);
          if (strongList) {
            strongList.innerHTML = '';
            sortedSubScores.slice(0, 3).forEach(s => {
              const li = document.createElement('li');
              li.innerHTML = `<i data-lucide="check" class="u-9d1c7abf"></i> ${s.name} performansı hedefin üzerinde`;
              strongList.appendChild(li);
            });
          }
          if (weakList) {
            weakList.innerHTML = '';
            sortedSubScores.slice(-2).forEach(s => {
              const li = document.createElement('li');
              li.innerHTML = `<i data-lucide="alert-triangle" class="u-d8057273"></i> ${s.name} performansı geliştirilebilir`;
              weakList.appendChild(li);
            });
          }
        }

        // 7. Render bottom details matrix table
        const detayTbody = document.getElementById('karne-detay-tbody');
        if (detayTbody) {
          detayTbody.innerHTML = '';

          const detailsData = [
            { name: "Kalite", desc: "Ürünlerin şartname ve toleranslara uygunluk düzeyi", method: "Giriş kalite kontrol kabul oranları ve NCR kayıtları", target: "95%", actual: subScores[0].score + "%", score: subScores[0].score.toFixed(1) },
            { name: "Teslimat", desc: "Siparişlerin termin tarihlerine göre zamanında sevk oranı", method: "OTIF (On-Time In-Full) lojistik teslimat skorları", target: "92%", actual: subScores[1].score + "%", score: subScores[1].score.toFixed(1) },
            { name: "Fiyat", desc: "Fiyat rekabetçiliği ve maliyet iyileştirme performansı", method: "Piyasa fiyat endeks kıyaslama analizleri", target: "85%", actual: subScores[2].score + "%", score: subScores[2].score.toFixed(1) },
            { name: "Hizmet", desc: "Satış sonrası teknik hizmet kalitesi ve müşteri ilişkileri", method: "Dönemsel departman memnuniyet anket geri bildirimleri", target: "90%", actual: subScores[3].score + "%", score: subScores[3].score.toFixed(1) },
            { name: "Dokümantasyon", desc: "Kalite sertifikasyonları, fatura ve belge doğruluk oranı", method: "Hatalı fatura / eksik belge kayıt oranları", target: "95%", actual: subScores[4].score + "%", score: subScores[4].score.toFixed(1) },
            { name: "Teknik Yeterlilik", desc: "Yeni ürün geliştirme yetkinliği ve mühendislik alt yapısı", method: "Saha proses denetimi teknik ekip puanlaması", target: "90%", actual: subScores[5].score + "%", score: subScores[5].score.toFixed(1) },
            { name: "İletişim", desc: "Problemlere geri dönüş hızı ve operasyonel iş birliği", method: "Müşteri temsilcisi çağrı ve e-posta yanıt süreleri", target: "90%", actual: subScores[6].score + "%", score: subScores[6].score.toFixed(1) },
            { name: "Sürdürülebilirlik", desc: "Çevre ve iş güvenliği yönetmeliklerine uyum düzeyi", method: "Karbon salınımı ve atık yönetim denetim kayıtları", target: "80%", actual: subScores[7].score + "%", score: subScores[7].score.toFixed(1) }
          ];

          detailsData.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td class="u-9dad4415">${d.name}</td>
              <td class="u-24d1223a">${d.desc}</td>
              <td class="u-24d1223a">${d.method}</td>
              <td class="u-ecaaaec5">${d.target}</td>
              <td class="u-150cc037">${d.actual}</td>
              <td class="u-a2d6e198">${d.score.replace('.', ',')}</td>
            `;
            detayTbody.appendChild(tr);
          });
        }
      }

      lucide.createIcons();
    }

    function initKarneEvents() {
      const selectBox = document.getElementById('karne-supplier-select');
      if (selectBox) {
        selectBox.addEventListener('change', () => {
          renderKarneData();
        });
      }

      const exportBtn = document.getElementById('karne-export-btn');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Tedarikçi Karnesi PDF formatında başarıyla dışa aktarıldı (Simüle Edildi).');
        });
      }
    }
    // --- Denetimler UI Logic ---
    // Extracted and modularized to controllers/controller-denetimler.js


    // --- Uygunsuzluklar Capa UI Logic ---
    // Extracted and modularized to controllers/controller-uygunsuzluklar-capa.js


    // --- Risk UI Logic ---
    // Extracted and modularized to controllers/controller-risk.js


    // --- Iletisim Raporlar UI Logic ---
    // Extracted and modularized to controllers/controller-iletisim-raporlar.js


    // --- Dokumanlar UI Logic ---
    // Extracted and modularized to controllers/controller-dokumanlar.js


    // --- Ayarlar UI Logic ---
    // Extracted and modularized to controllers/controller-ayarlar.js


    // --- Kullanicilar Roller UI Logic ---
    // Extracted and modularized to controllers/controller-kullanicilar-roller.js


    // --- Process Editor UI Logic ---
    // Extracted and modularized to controllers/controller-process-editor2.js


    // --- Soru Havuzu UI Logic ---
    // Extracted and modularized to controllers/controller-soru-havuzu.js


    // --- Varlık Yönetimi UI Logic ---
    // Extracted and modularized to controllers/controller-varlik-yonetimi.js


    window.navigateToView = navigateToView;
    
    // Initial page load trigger
    document.addEventListener('DOMContentLoaded', () => {
      navigateToView('dashboard');
    });
