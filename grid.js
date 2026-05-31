/**
 * PremiumGrid - A reusable, responsive, state-driven grid component
 * Developed for premium corporate interfaces.
 */
class PremiumGrid {
  constructor(config) {
    this.container = typeof config.containerId === 'string' ? document.getElementById(config.containerId) : config.containerId;
    this.paginationContainer = typeof config.paginationId === 'string' ? document.getElementById(config.paginationId) : config.paginationId;
    this.statsContainer = typeof config.statsId === 'string' ? document.getElementById(config.statsId) : config.statsId;
    
    this.gridType = config.gridType || '';
    this.rowClass = config.rowClass || (this.gridType ? `premium-grid-row premium-grid-row--${this.gridType}` : 'premium-grid-row');
    
    this.columns = config.columns || [];
    this.data = config.data || [];
    this.pageSize = config.pageSize || 10;
    this.currentPage = 1;
    
    this.editId = null;
    this.isInserting = false;
    this.confirmDeleteId = null;
    this.selectedId = config.selectedId || null;
    this.columnFilters = {};
    
    this.onSave = config.onSave;
    this.onDelete = config.onDelete;
    this.onCancelEdit = config.onCancelEdit;
    this.onRowClick = config.onRowClick;
    this.customActions = config.customActions || [];

    // Sorting state properties
    this.sortKey = null;
    this.sortDirection = 'asc';
    
    this.render();
  }

  getRowClass() {
    if (this.gridType) {
      return `premium-grid-row premium-grid-row--${this.gridType}`;
    }
    return this.rowClass || 'premium-grid-row';
  }

  getCellClass() {
    if (this.gridType) {
      return `premium-grid-cell premium-grid-cell--${this.gridType}`;
    }
    return `${this.rowClass.replace('-row', '')}-cell`;
  }

  getHeaderClass() {
    if (this.gridType) {
      return `premium-grid-header premium-grid-header--${this.gridType}`;
    }
    return this.rowClass.replace('-row', '-header');
  }

  // Update Grid Data and Re-render
  setData(newData) {
    this.data = newData || [];
    this.confirmDeleteId = null;
    this.render();
  }

  // Set the selected row ID
  setSelectedId(id) {
    this.selectedId = id;
    this.render();
  }

  // Start row insertion mode
  insertRow() {
    this.isInserting = true;
    this.editId = null;
    this.confirmDeleteId = null;
    this.render();
  }

  // Cancel row insertion mode
  cancelInsert() {
    this.isInserting = false;
    this.render();
  }

  // Edit existing row
  editRow(id) {
    this.editId = id;
    this.isInserting = false;
    this.confirmDeleteId = null;
    this.render();
  }

  // Cancel edit mode
  cancelEdit() {
    this.editId = null;
    if (this.onCancelEdit) {
      this.onCancelEdit();
    }
    this.render();
  }

  // Toggle Search Popover
  toggleSearchPopover(e, col, childEl) {
    e.stopPropagation();
    
    // Remove existing popover if any
    const existing = document.getElementById('grid-header-search-popover-active');
    if (existing) {
      const activeKey = existing.getAttribute('data-col-key');
      existing.remove();
      if (activeKey === col.key) {
        return; // just toggle off
      }
    }

    const rect = childEl.getBoundingClientRect();
    
    const popover = document.createElement('div');
    popover.id = 'grid-header-search-popover-active';
    popover.setAttribute('data-col-key', col.key);
    popover.style.position = 'fixed';
    popover.style.top = `${rect.bottom + window.scrollY + 6}px`;
    // Align with rect.left but keep at least 20px space from right edge of screen
    popover.style.left = `${Math.min(rect.left + window.scrollX, window.innerWidth - 240)}px`;
    popover.style.backgroundColor = '#ffffff';
    popover.style.border = '1px solid #cbd5e1';
    popover.style.borderRadius = '8px';
    popover.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
    popover.style.padding = '10px';
    popover.style.zIndex = '99999';
    popover.style.width = '210px';
    popover.style.display = 'flex';
    popover.style.flexDirection = 'column';
    popover.style.gap = '8px';
    popover.style.boxSizing = 'border-box';

    const isSelect = col.type === 'select' || col.type === 'badge' || col.type === 'color';
    
    // Ensure columnFilters[col.key] is properly initialized
    if (isSelect) {
      if (!Array.isArray(this.columnFilters[col.key])) {
        this.columnFilters[col.key] = this.columnFilters[col.key] ? [String(this.columnFilters[col.key])] : [];
      }
    }

    const filterVal = this.columnFilters[col.key];
    const hasFilter = isSelect ? (filterVal && filterVal.length > 0) : !!filterVal;

    const headerRow = document.createElement('div');
    headerRow.style.display = 'flex';
    headerRow.style.justifyContent = 'space-between';
    headerRow.style.alignItems = 'center';
    headerRow.style.width = '100%';
    headerRow.style.boxSizing = 'border-box';

    const headerText = document.createElement('div');
    headerText.textContent = `${col.label} Filtrele`;
    headerText.style.fontSize = '11px';
    headerText.style.fontWeight = '700';
    headerText.style.color = '#475569';
    headerText.style.textTransform = 'uppercase';
    headerText.style.letterSpacing = '0.5px';
    headerText.style.boxSizing = 'border-box';

    const clearLink = document.createElement('span');
    clearLink.textContent = 'Temizle';
    clearLink.style.fontSize = '10px';
    clearLink.style.fontWeight = '600';
    clearLink.style.color = '#ef4444';
    clearLink.style.cursor = 'pointer';
    clearLink.style.transition = 'color 0.2s';
    clearLink.style.display = hasFilter ? 'inline' : 'none';
    clearLink.addEventListener('click', (ev) => {
      ev.stopPropagation();
      this.columnFilters[col.key] = isSelect ? [] : '';
      this.render();
      popover.remove();
    });

    headerRow.appendChild(headerText);
    headerRow.appendChild(clearLink);
    popover.appendChild(headerRow);

    if (isSelect) {
      // Create a checkbox list container
      const listContainer = document.createElement('div');
      listContainer.style.display = 'flex';
      listContainer.style.flexDirection = 'column';
      listContainer.style.maxHeight = '180px';
      listContainer.style.overflowY = 'auto';
      listContainer.style.border = '1px solid #e2e8f0';
      listContainer.style.borderRadius = '6px';
      listContainer.style.padding = '6px 8px';
      listContainer.style.backgroundColor = '#f8fafc';
      listContainer.style.boxSizing = 'border-box';
      listContainer.style.width = '100%';
      listContainer.style.gap = '2px';
      
      const currentSelected = this.columnFilters[col.key];

      // Get options
      let optionsList = [];
      if (col.type === 'color') {
        const colors = col.colors || [];
        optionsList = colors.map(c => ({ value: c.value, text: c.text }));
      } else {
        const options = typeof col.options === 'function' ? col.options() : (col.options || []);
        optionsList = options.map(opt => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const text = typeof opt === 'object' ? opt.text : opt;
          return { value: val, text: text };
        });
      }

      // Add "Select All" Option
      const selectAllContainer = document.createElement('label');
      selectAllContainer.style.display = 'flex';
      selectAllContainer.style.alignItems = 'center';
      selectAllContainer.style.gap = '8px';
      selectAllContainer.style.padding = '4px 0';
      selectAllContainer.style.cursor = 'pointer';
      selectAllContainer.style.borderBottom = '1px solid #e2e8f0';
      selectAllContainer.style.marginBottom = '4px';
      selectAllContainer.style.fontWeight = '600';
      selectAllContainer.style.fontSize = '12px';
      selectAllContainer.style.color = '#334155';
      selectAllContainer.style.boxSizing = 'border-box';

      const selectAllCheck = document.createElement('input');
      selectAllCheck.type = 'checkbox';
      selectAllCheck.style.cursor = 'pointer';
      
      // Determine if all are selected
      const allVals = optionsList.map(o => String(o.value));
      const areAllSelected = allVals.length > 0 && allVals.every(v => currentSelected.includes(v));
      selectAllCheck.checked = areAllSelected;

      selectAllContainer.appendChild(selectAllCheck);
      const selectAllText = document.createElement('span');
      selectAllText.textContent = 'Hepsini Seç';
      selectAllContainer.appendChild(selectAllText);
      listContainer.appendChild(selectAllContainer);

      const checkboxes = [];

      optionsList.forEach(opt => {
        const labelEl = document.createElement('label');
        labelEl.style.display = 'flex';
        labelEl.style.alignItems = 'center';
        labelEl.style.gap = '8px';
        labelEl.style.padding = '4px 0';
        labelEl.style.cursor = 'pointer';
        labelEl.style.fontSize = '12px';
        labelEl.style.color = '#475569';
        labelEl.style.boxSizing = 'border-box';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = opt.value;
        checkbox.style.cursor = 'pointer';
        checkbox.checked = currentSelected.includes(String(opt.value));
        checkboxes.push(checkbox);

        checkbox.addEventListener('change', () => {
          const vals = checkboxes.filter(cb => cb.checked).map(cb => String(cb.value));
          this.columnFilters[col.key] = vals;
          selectAllCheck.checked = vals.length === optionsList.length;
          
          // Toggle clear link visibility
          clearLink.style.display = vals.length > 0 ? 'inline' : 'none';
          this.render();
        });

        labelEl.appendChild(checkbox);
        
        const textSpan = document.createElement('span');
        textSpan.style.display = 'inline-flex';
        textSpan.style.alignItems = 'center';
        if (col.type === 'color') {
          const dot = document.createElement('span');
          dot.style.display = 'inline-block';
          dot.style.width = '8px';
          dot.style.height = '8px';
          dot.style.borderRadius = '50%';
          dot.style.backgroundColor = opt.value;
          dot.style.marginRight = '6px';
          textSpan.appendChild(dot);
        }
        textSpan.appendChild(document.createTextNode(opt.text));
        labelEl.appendChild(textSpan);
        listContainer.appendChild(labelEl);
      });

      selectAllCheck.addEventListener('change', () => {
        const checkState = selectAllCheck.checked;
        checkboxes.forEach(cb => cb.checked = checkState);
        const vals = checkState ? optionsList.map(o => String(o.value)) : [];
        this.columnFilters[col.key] = vals;
        clearLink.style.display = vals.length > 0 ? 'inline' : 'none';
        this.render();
      });

      popover.appendChild(listContainer);
    } else {
      const inputContainer = document.createElement('div');
      inputContainer.style.display = 'flex';
      inputContainer.style.alignItems = 'center';
      inputContainer.style.gap = '6px';
      inputContainer.style.width = '100%';
      inputContainer.style.boxSizing = 'border-box';

      const input = document.createElement('input');
      input.type = 'text';
      input.placeholder = `Ara...`;
      input.value = this.columnFilters[col.key] || '';
      input.style.flex = '1';
      input.style.minWidth = '0';
      input.style.height = '32px';
      input.style.padding = '6px 10px';
      input.style.fontSize = '12px';
      input.style.border = '1px solid #cbd5e1';
      input.style.borderRadius = '6px';
      input.style.outline = 'none';
      input.style.fontFamily = 'Inter, sans-serif';
      input.style.backgroundColor = '#f8fafc';
      input.style.transition = 'all 0.2s';
      input.style.boxSizing = 'border-box';
      
      input.addEventListener('focus', () => {
        input.style.borderColor = '#3b82f6';
        input.style.backgroundColor = '#ffffff';
      });
      input.addEventListener('blur', () => {
        input.style.borderColor = '#cbd5e1';
        input.style.backgroundColor = '#f8fafc';
      });

      const clearBtn = document.createElement('button');
      clearBtn.style.background = 'none';
      clearBtn.style.border = 'none';
      clearBtn.style.cursor = 'pointer';
      clearBtn.style.padding = '4px';
      clearBtn.style.display = 'flex';
      clearBtn.style.alignItems = 'center';
      clearBtn.style.justifyContent = 'center';
      clearBtn.style.color = '#94a3b8';
      clearBtn.style.transition = 'color 0.2s';
      clearBtn.style.boxSizing = 'border-box';
      clearBtn.title = 'Temizle';
      clearBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      `;
      clearBtn.addEventListener('mouseenter', () => clearBtn.style.color = '#ef4444');
      clearBtn.addEventListener('mouseleave', () => clearBtn.style.color = '#94a3b8');
      clearBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        this.columnFilters[col.key] = '';
        this.render();
        popover.remove();
      });

      inputContainer.appendChild(input);
      inputContainer.appendChild(clearBtn);
      popover.appendChild(inputContainer);

      setTimeout(() => input.focus(), 50);

      input.addEventListener('input', () => {
        this.columnFilters[col.key] = input.value;
        clearLink.style.display = input.value ? 'inline' : 'none';
        this.render();
      });
    }

    document.body.appendChild(popover);

    const handleOutsideClick = (event) => {
      if (!popover.contains(event.target) && !childEl.contains(event.target)) {
        popover.remove();
        document.removeEventListener('click', handleOutsideClick);
      }
    };
    setTimeout(() => {
      document.addEventListener('click', handleOutsideClick);
    }, 100);
  }

  // Inject search & sort icons in header elements
  renderHeaderSearchIcons() {
    if (!this.container) return;
    const parent = this.container.parentElement;
    if (!parent) return;

    const headerClass = this.getHeaderClass();
    const headerSelector = '.' + headerClass.trim().replace(/\s+/g, '.');
    const headerEl = parent.querySelector(headerSelector);
    if (!headerEl) return;

    const children = Array.from(headerEl.children);
    children.forEach((child, index) => {
      const col = this.columns[index];
      if (!col) return; // skip Actions/İşlemler column

      // --- Sort Icon Setup ---
      let sortIcon = child.querySelector('.grid-header-sort-icon');
      if (!sortIcon) {
        sortIcon = document.createElement('span');
        sortIcon.className = 'grid-header-sort-icon';
        sortIcon.style.display = 'inline-flex';
        sortIcon.style.alignItems = 'center';
        sortIcon.style.justifyContent = 'center';
        sortIcon.style.marginLeft = '6px';
        sortIcon.style.cursor = 'pointer';
        sortIcon.style.verticalAlign = 'middle';
        sortIcon.style.transition = 'all 0.2s ease';
        
        child.appendChild(sortIcon);

        // Click on child (header column) toggles sort
        child.style.cursor = 'pointer';
        child.addEventListener('click', (e) => {
          // If search icon was clicked, don't trigger sorting
          if (e.target.closest('.grid-header-search-icon')) return;
          
          if (this.sortKey === col.key) {
            if (this.sortDirection === 'asc') {
              this.sortDirection = 'desc';
            } else {
              this.sortKey = null; // Turn off sort on 3rd click
            }
          } else {
            this.sortKey = col.key;
            this.sortDirection = 'asc';
          }
          this.render();
        });
      }

      // Update Sort Icon representation
      if (this.sortKey === col.key) {
        sortIcon.style.color = '#3b82f6';
        if (this.sortDirection === 'asc') {
          sortIcon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-up"><polyline points="18 15 12 9 6 15"></polyline></svg>
          `;
        } else {
          sortIcon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>
          `;
        }
      } else {
        sortIcon.style.color = '#cbd5e1';
        sortIcon.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevrons-up-down"><polyline points="7 15 12 20 17 15"></polyline><polyline points="7 9 12 4 17 9"></polyline></svg>
        `;
      }

      // --- Search Icon Setup ---
      const filterVal = this.columnFilters && this.columnFilters[col.key];
      const isFilterActive = Array.isArray(filterVal) ? filterVal.length > 0 : !!filterVal;
      const iconColor = isFilterActive ? '#3b82f6' : '#94a3b8';

      let searchIcon = child.querySelector('.grid-header-search-icon');
      if (searchIcon) {
        searchIcon.style.color = iconColor;
      } else {
        searchIcon = document.createElement('span');
        searchIcon.className = 'grid-header-search-icon';
        searchIcon.style.display = 'inline-flex';
        searchIcon.style.alignItems = 'center';
        searchIcon.style.justifyContent = 'center';
        searchIcon.style.marginLeft = '6px';
        searchIcon.style.color = iconColor;
        searchIcon.style.cursor = 'pointer';
        searchIcon.style.verticalAlign = 'middle';
        searchIcon.style.transition = 'all 0.2s ease';
        searchIcon.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.34-4.34"></path></svg>
        `;

        child.style.display = 'inline-flex';
        child.style.alignItems = 'center';
        child.style.gap = '4px';

        searchIcon.addEventListener('mouseenter', () => {
          const activeFilter = this.columnFilters[col.key];
          const isActive = Array.isArray(activeFilter) ? activeFilter.length > 0 : !!activeFilter;
          if (!isActive) {
            searchIcon.style.color = '#3b82f6';
          }
          searchIcon.style.transform = 'scale(1.15)';
        });
        searchIcon.addEventListener('mouseleave', () => {
          const activeFilter = this.columnFilters[col.key];
          const isActive = Array.isArray(activeFilter) ? activeFilter.length > 0 : !!activeFilter;
          if (!isActive) {
            searchIcon.style.color = '#94a3b8';
          }
          searchIcon.style.transform = 'scale(1)';
        });

        searchIcon.addEventListener('click', (e) => {
          this.toggleSearchPopover(e, col, child);
        });

        child.appendChild(searchIcon);
      }
    });
  }

  // Render Premium Top Bar with "+ Yeni Ekle" button
  renderTopBar() {
    if (!this.container) return;
    const parent = this.container.parentElement;
    if (!parent) return;

    const headerClass = this.getHeaderClass();
    const headerSelector = '.' + headerClass.trim().replace(/\s+/g, '.');
    const headerEl = parent.querySelector(headerSelector);
    if (!headerEl) return;

    // Check if top bar already exists
    let topBar = parent.querySelector('.grid-top-bar');
    if (!topBar) {
      topBar = document.createElement('div');
      topBar.className = 'grid-top-bar';
      topBar.style.display = 'flex';
      topBar.style.justifyContent = 'flex-end';
      topBar.style.alignItems = 'center';
      topBar.style.padding = '8px 4px';
      topBar.style.marginBottom = '6px';
      topBar.style.boxSizing = 'border-box';
      topBar.style.width = '100%';
      
      // Insert it right before headerEl
      parent.insertBefore(topBar, headerEl);
    }

    // Clear and rebuild top bar content
    topBar.innerHTML = '';

    // Create "+ Yeni Ekle" button
    const addBtn = document.createElement('button');
    addBtn.className = 'grid-add-new-btn';
    addBtn.style.display = 'inline-flex';
    addBtn.style.alignItems = 'center';
    addBtn.style.gap = '6px';
    addBtn.style.padding = '6px 12px';
    addBtn.style.fontSize = '12px';
    addBtn.style.fontWeight = '600';
    addBtn.style.color = '#ffffff';
    addBtn.style.backgroundColor = '#3b82f6';
    addBtn.style.border = 'none';
    addBtn.style.borderRadius = '6px';
    addBtn.style.cursor = 'pointer';
    addBtn.style.transition = 'all 0.2s ease';
    addBtn.style.boxShadow = '0 2px 4px rgba(59, 130, 246, 0.2)';
    addBtn.style.fontFamily = 'Inter, sans-serif';
    addBtn.style.boxSizing = 'border-box';
    
    addBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display: block;"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      <span>Yeni Ekle</span>
    `;

    addBtn.addEventListener('mouseenter', () => {
      addBtn.style.backgroundColor = '#2563eb';
      addBtn.style.transform = 'translateY(-1px)';
      addBtn.style.boxShadow = '0 4px 6px rgba(37, 99, 235, 0.3)';
    });
    addBtn.addEventListener('mouseleave', () => {
      addBtn.style.backgroundColor = '#3b82f6';
      addBtn.style.transform = 'none';
      addBtn.style.boxShadow = '0 2px 4px rgba(59, 130, 246, 0.2)';
    });

    addBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.insertRow();
    });

    topBar.appendChild(addBtn);
  }

  // Render Grid DOM Elements
  render() {
    if (!this.container) return;

    this.renderHeaderSearchIcons();
    this.renderTopBar();

    // Apply Column Filters
    let filteredData = [...this.data];
    if (this.columnFilters) {
      Object.keys(this.columnFilters).forEach(key => {
        const filterVal = this.columnFilters[key];
        if (filterVal) {
          if (Array.isArray(filterVal)) {
            if (filterVal.length > 0) {
              filteredData = filteredData.filter(row => {
                const cellVal = row[key] !== undefined ? row[key] : '';
                if (Array.isArray(cellVal)) {
                  return cellVal.some(item => filterVal.includes(String(item)));
                }
                return filterVal.includes(String(cellVal));
              });
            }
          } else {
            filteredData = filteredData.filter(row => {
              const cellVal = String(row[key] !== undefined ? row[key] : '').toLowerCase();
              return cellVal.includes(filterVal.toLowerCase());
            });
          }
        }
      });
    }

    // Apply Sorting
    if (this.sortKey) {
      filteredData.sort((a, b) => {
        let valA = a[this.sortKey] !== undefined ? a[this.sortKey] : '';
        let valB = b[this.sortKey] !== undefined ? b[this.sortKey] : '';
        
        // Handle numeric columns
        const numA = Number(valA);
        const numB = Number(valB);
        if (!isNaN(numA) && !isNaN(numB) && valA !== '' && valB !== '') {
          return this.sortDirection === 'asc' ? numA - numB : numB - numA;
        }

        // Handle string representation / locales (Turkish support)
        valA = String(valA).toLowerCase();
        valB = String(valB).toLowerCase();
        return this.sortDirection === 'asc' 
          ? valA.localeCompare(valB, 'tr') 
          : valB.localeCompare(valA, 'tr');
      });
    }

    // Filtered & Paginated Calculation
    const totalPages = Math.ceil(filteredData.length / this.pageSize) || 1;
    if (this.currentPage > totalPages) {
      this.currentPage = totalPages;
    }

    const startIndex = (this.currentPage - 1) * this.pageSize;
    const paginatedData = filteredData.slice(startIndex, startIndex + this.pageSize);

    // Clear Container
    this.container.innerHTML = '';

    // 1. Prepend Insertion Row if active
    if (this.isInserting) {
      const insertRow = document.createElement('div');
      insertRow.className = `${this.getRowClass()} inline-editing insertion-row`;
      
      let cellsHtml = '';
      this.columns.forEach(col => {
        cellsHtml += this.renderEditCell(col, {}, 'insert');
      });
      
      // Actions Cell for insertion
      cellsHtml += `
        <div class="${this.getCellClass()} actions-cell" data-label="İşlemler">
          <div class="inline-edit-actions-container">
            <button class="sh-action-btn sh-action-btn--success" id="grid-insert-save-btn" title="Kaydet">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
            <button class="sh-action-btn sh-action-btn--danger" id="grid-insert-cancel-btn" title="İptal">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>
      `;
      
      insertRow.innerHTML = cellsHtml;
      this.container.appendChild(insertRow);

      // Event Listeners for Insertion
      this.container.querySelector('#grid-insert-save-btn').addEventListener('click', () => this.saveInsertedRow());
      this.container.querySelector('#grid-insert-cancel-btn').addEventListener('click', () => this.cancelInsert());
    }

    // 2. Render Data Rows
    paginatedData.forEach(row => {
      const rowDiv = document.createElement('div');
      
      if (row.id === this.editId) {
        // Edit Mode Row
        rowDiv.className = `${this.getRowClass()} inline-editing`;
        let cellsHtml = '';
        this.columns.forEach(col => {
          cellsHtml += this.renderEditCell(col, row, 'edit');
        });

        cellsHtml += `
          <div class="${this.getCellClass()} actions-cell" data-label="İşlemler">
            <div class="inline-edit-actions-container">
              <button class="sh-action-btn sh-action-btn--success" id="grid-edit-save-btn-${row.id}" title="Kaydet">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </button>
              <button class="sh-action-btn sh-action-btn--danger" id="grid-edit-cancel-btn-${row.id}" title="İptal">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
          </div>
        `;
        rowDiv.innerHTML = cellsHtml;
        this.container.appendChild(rowDiv);

        // Bind Edit Actions
        this.container.querySelector(`#grid-edit-save-btn-${row.id}`).addEventListener('click', () => this.saveEditedRow(row.id));
        this.container.querySelector(`#grid-edit-cancel-btn-${row.id}`).addEventListener('click', () => this.cancelEdit());
      } else {
        // View Mode Row
        if (this.selectedId !== null && String(row.id) === String(this.selectedId)) {
          rowDiv.className = `${this.getRowClass()} selected`;
        } else {
          rowDiv.className = this.getRowClass();
        }
        rowDiv.setAttribute('data-id', row.id);

        let cellsHtml = '';
        this.columns.forEach(col => {
          cellsHtml += this.renderViewCell(col, row);
        });

        // Actions cell
        if (this.confirmDeleteId === row.id) {
          cellsHtml += `
            <div class="${this.getCellClass()} actions-cell confirm-delete-active" data-label="Silmeyi Onayla" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 4px 0;">
              <span class="delete-confirm-text" style="color: #ef4444; font-weight: 700; font-size: 11px; margin: 0; white-space: nowrap;">Siliyorum?</span>
              <div class="delete-confirm-buttons" style="display: flex; gap: 4px; align-items: center; justify-content: center;">
                <button class="sh-action-btn sh-action-btn--success btn-confirm-delete" id="grid-delete-yes-${row.id}" title="Evet, Sil" style="padding: 2px 8px; font-size: 10.5px; height: 22px; line-height: 1.2;">Onayla</button>
                <button class="sh-action-btn btn-cancel-delete" id="grid-delete-no-${row.id}" title="Hayır, İptal" style="padding: 2px 8px; font-size: 10.5px; height: 22px; line-height: 1.2; background-color: #f1f5f9; color: #475569; border: 1px solid #cbd5e1;">İptal</button>
              </div>
            </div>
          `;
        } else {
          cellsHtml += `
            <div class="${this.getCellClass()} actions-cell" data-label="İşlemler">
              <div class="standard-actions-container">
                ${(this.customActions || []).map(act => `
                  <button class="sh-action-btn ${act.class || ''}" id="grid-btn-${act.name}-${row.id}" title="${act.title || ''}">
                    ${act.icon || ''}
                  </button>
                `).join('')}
                <button class="sh-action-btn sh-action-btn--edit" id="grid-btn-edit-${row.id}" title="Düzenle">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-edit-2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path><path d="m15 5 4 4"></path></svg>
                </button>
                <button class="sh-action-btn sh-action-btn--danger" id="grid-btn-delete-${row.id}" title="Sil">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash-2"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                </button>
              </div>
            </div>
          `;
        }

        rowDiv.innerHTML = cellsHtml;
        this.container.appendChild(rowDiv);

        // Bind View Action Listeners
        if (this.confirmDeleteId === row.id) {
          this.container.querySelector(`#grid-delete-yes-${row.id}`).addEventListener('click', (e) => {
            e.stopPropagation();
            this.executeDelete(row.id);
          });
          this.container.querySelector(`#grid-delete-no-${row.id}`).addEventListener('click', (e) => {
            e.stopPropagation();
            this.confirmDeleteId = null;
            this.render();
          });
        } else {
          // Bind custom actions
          (this.customActions || []).forEach(act => {
            const btn = this.container.querySelector(`#grid-btn-${act.name}-${row.id}`);
            if (btn) {
              btn.addEventListener('click', (e) => {
                e.stopPropagation();
                act.onClick(row.id, row);
              });
            }
          });

          this.container.querySelector(`#grid-btn-edit-${row.id}`).addEventListener('click', (e) => {
            e.stopPropagation();
            this.editRow(row.id);
          });
          this.container.querySelector(`#grid-btn-delete-${row.id}`).addEventListener('click', (e) => {
            e.stopPropagation();
            this.confirmDeleteId = row.id;
            this.render();
          });
        }

        // Bind Row Click Callback
        if (this.onRowClick) {
          rowDiv.addEventListener('click', (e) => {
            if (!e.target.closest('.actions-cell') && !e.target.closest('input') && !e.target.closest('select')) {
              this.onRowClick(row.id, row);
            }
          });
        }
      }
    });

    // 3. Render Pagination Controls & Stats
    this.renderPagination(totalPages, filteredData.length);
  }

  // Render cell in VIEW mode
  renderViewCell(col, row) {
    const value = row[col.key] !== undefined ? row[col.key] : '';
    const label = col.label || '';
    const cellClassBase = this.getCellClass();
    const colClass = col.className ? ` ${col.className}` : '';
    const styleAttr = col.style ? ` style="${col.style}"` : '';

    let content = value;
    if (col.render) {
      content = col.render(value, row);
    } else if (col.type === 'badge') {
      const badgeClass = col.badgeClass ? col.badgeClass(value) : 'badge';
      content = `<span class="badge ${badgeClass}">${value}</span>`;
    } else if (col.type === 'color') {
      content = `<div class="color-badge-container"><span class="color-badge-dot" style="background-color: ${value};"></span><span class="color-badge-text" style="color: ${value}; font-weight: 700;">${col.colorNames && col.colorNames[value] ? col.colorNames[value] : value}</span></div>`;
    }

    return `<div class="${cellClassBase}${colClass}" data-label="${label}"${styleAttr}>${content}</div>`;
  }

  // Render cell in EDIT or INSERT mode
  renderEditCell(col, row, mode) {
    const value = row && row[col.key] !== undefined ? row[col.key] : '';
    const label = col.label || '';
    const cellClassBase = this.getCellClass();
    const colClass = col.className ? ` ${col.className}` : '';
    const styleAttr = col.style ? ` style="${col.style}"` : '';
    const inputId = mode === 'insert' ? `insert-col-${col.key}` : `edit-col-${col.key}-${row.id}`;

    let inputHtml = '';

    if (!col.editable) {
      if (col.defaultValue && mode === 'insert') {
        const dVal = typeof col.defaultValue === 'function' ? col.defaultValue() : col.defaultValue;
        inputHtml = `<span id="${inputId}" data-value="${dVal}">${col.render ? col.render(dVal, {}) : dVal}</span>`;
      } else {
        inputHtml = `<span id="${inputId}">${col.render ? col.render(value, row) : value}</span>`;
      }
    } else if (col.type === 'select' || col.type === 'badge') {
      const options = typeof col.options === 'function' ? col.options() : (col.options || []);
      let selectOptions = '';
      options.forEach(opt => {
        const val = typeof opt === 'object' ? opt.value : opt;
        const text = typeof opt === 'object' ? opt.text : opt;
        const selected = val === value || text === value ? 'selected' : '';
        selectOptions += `<option value="${val}" ${selected}>${text}</option>`;
      });
      inputHtml = `<select class="inline-edit-select" id="${inputId}">${selectOptions}</select>`;
    } else if (col.type === 'color') {
      const colors = col.colors || [];
      let selectOptions = '';
      colors.forEach(opt => {
        const selected = opt.value === value ? 'selected' : '';
        selectOptions += `<option value="${opt.value}" ${selected}>${opt.text}</option>`;
      });
      inputHtml = `<select class="inline-edit-select" id="${inputId}" style="color: ${value || '#1e88e5'}; font-weight: 700;">${selectOptions}</select>`;
    } else if (col.type === 'date') {
      let valToUse = value;
      if (mode === 'insert' && col.defaultValue) {
        valToUse = typeof col.defaultValue === 'function' ? col.defaultValue() : col.defaultValue;
      }
      // Format dd.mm.yyyy to yyyy-mm-dd for native datepicker compatibility
      if (typeof valToUse === 'string' && valToUse.includes('.')) {
        const parts = valToUse.split('.');
        if (parts.length === 3) {
          valToUse = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
        }
      }
      inputHtml = `<input type="date" class="inline-edit-input" id="${inputId}" value="${valToUse}">`;
    } else if (col.type === 'number') {
      let valToUse = value;
      if (mode === 'insert' && col.defaultValue) {
        valToUse = typeof col.defaultValue === 'function' ? col.defaultValue() : col.defaultValue;
      }
      inputHtml = `<input type="number" class="inline-edit-input" id="${inputId}" value="${valToUse}">`;
    } else {
      // Normal text input
      const placeholder = col.placeholder || '';
      let valToUse = value;
      if (mode === 'insert' && col.defaultValue) {
        valToUse = typeof col.defaultValue === 'function' ? col.defaultValue() : col.defaultValue;
      }
      inputHtml = `<input type="text" class="inline-edit-input" id="${inputId}" value="${valToUse}" placeholder="${placeholder}">`;
    }

    return `<div class="${cellClassBase}${colClass}" data-label="${label}"${styleAttr}>${inputHtml}</div>`;
  }

  // Save new row from insertion
  saveInsertedRow() {
    const newRow = {
      id: 'temp-' + Date.now()
    };

    let isValid = true;

    this.columns.forEach(col => {
      const inputEl = document.getElementById(`insert-col-${col.key}`);
      if (!inputEl) return;

      let val = '';
      if (inputEl.tagName === 'INPUT' || inputEl.tagName === 'SELECT') {
        val = inputEl.value.trim();
      } else {
        val = inputEl.getAttribute('data-value') || inputEl.textContent.trim();
      }

      if (col.type === 'number') {
        val = val === '' ? '' : Number(val);
      } else if (col.type === 'date') {
        // If the default format or database expectation is dd.mm.yyyy (indicated by dots in default value or category), convert it back
        const defaultValueStr = typeof col.defaultValue === 'function' ? String(col.defaultValue()) : String(col.defaultValue || '');
        if (defaultValueStr.includes('.') && val.includes('-')) {
          const parts = val.split('-');
          if (parts.length === 3) {
            val = `${parts[2]}.${parts[1]}.${parts[0]}`;
          }
        }
      }

      if (col.required && (val === '' || val === undefined)) {
        alert(`Lütfen ${col.label} alanını doldurunuz.`);
        isValid = false;
      }
      newRow[col.key] = val;
    });

    if (!isValid) return;

    this.isInserting = false;
    if (this.onSave) {
      this.onSave(newRow, true);
    }
  }

  // Save modified row from edit mode
  saveEditedRow(id) {
    const row = this.data.find(r => r.id === id);
    if (!row) return;

    const updatedRow = { ...row };
    let isValid = true;

    this.columns.forEach(col => {
      const inputEl = document.getElementById(`edit-col-${col.key}-${id}`);
      if (!inputEl) return;

      let val = '';
      if (inputEl.tagName === 'INPUT' || inputEl.tagName === 'SELECT') {
        val = inputEl.value.trim();
      } else {
        val = inputEl.getAttribute('data-value') || inputEl.textContent.trim();
      }

      if (col.type === 'number') {
        val = val === '' ? '' : Number(val);
      } else if (col.type === 'date') {
        // Convert from yyyy-mm-dd back to dd.mm.yyyy if original value was in dd.mm.yyyy
        const originalVal = String(row[col.key] || '');
        if (originalVal.includes('.') && val.includes('-')) {
          const parts = val.split('-');
          if (parts.length === 3) {
            val = `${parts[2]}.${parts[1]}.${parts[0]}`;
          }
        }
      }

      if (col.required && (val === '' || val === undefined)) {
        alert(`Lütfen ${col.label} alanını doldurunuz.`);
        isValid = false;
      }
      updatedRow[col.key] = val;
    });

    if (!isValid) return;

    this.editId = null;
    if (this.onSave) {
      this.onSave(updatedRow, false);
    }
  }

  // Execute delete operation
  executeDelete(id) {
    this.confirmDeleteId = null;
    if (this.onDelete) {
      this.onDelete(id);
    }
  }

  // Render pagination buttons and text stats
  renderPagination(totalPages, filteredCount) {
    // 1. Update stats text
    if (this.statsContainer) {
      const totalRecords = filteredCount !== undefined ? filteredCount : this.data.length;
      const startItem = totalRecords > 0 ? (this.currentPage - 1) * this.pageSize + 1 : 0;
      const endItem = Math.min(this.currentPage * this.pageSize, totalRecords);
      this.statsContainer.textContent = `${startItem} - ${endItem} / ${totalRecords} kayıt`;
    }

    // 2. Render pagination buttons
    if (this.paginationContainer) {
      this.paginationContainer.innerHTML = '';

      // Prev Button
      const prevBtn = document.createElement('button');
      prevBtn.className = `pagination-btn ${this.currentPage === 1 ? 'disabled' : ''}`;
      prevBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left"><polyline points="15 18 9 12 15 6"></polyline></svg>`;
      if (this.currentPage > 1) {
        prevBtn.addEventListener('click', () => {
          this.currentPage--;
          this.render();
        });
      }
      this.paginationContainer.appendChild(prevBtn);

      // Page pills
      for (let i = 1; i <= totalPages; i++) {
        if (totalPages > 5 && Math.abs(i - this.currentPage) > 2 && i !== 1 && i !== totalPages) {
          if (i === 2 || i === totalPages - 1) {
            const dots = document.createElement('span');
            dots.textContent = '...';
            dots.style.padding = '0 6px';
            dots.style.color = 'var(--text-muted)';
            this.paginationContainer.appendChild(dots);
          }
          continue;
        }

        const pill = document.createElement('button');
        pill.className = `pagination-btn ${this.currentPage === i ? 'active' : ''}`;
        pill.textContent = i;
        pill.addEventListener('click', () => {
          this.currentPage = i;
          this.render();
        });
        this.paginationContainer.appendChild(pill);
      }

      // Next Button
      const nextBtn = document.createElement('button');
      nextBtn.className = `pagination-btn ${this.currentPage === totalPages ? 'disabled' : ''}`;
      nextBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right"><polyline points="9 18 15 12 9 6"></polyline></svg>`;
      if (this.currentPage < totalPages) {
        nextBtn.addEventListener('click', () => {
          this.currentPage++;
          this.render();
        });
      }
      this.paginationContainer.appendChild(nextBtn);
    }
  }
}

// Export globally
window.PremiumGrid = PremiumGrid;
