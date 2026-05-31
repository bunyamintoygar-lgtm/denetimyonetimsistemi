// ==========================================================================
// KULLANICILAR ROLLER CONTROLLER
// ==========================================================================



    // ==========================================
    // Roller & Yetkiler (Roles & Permissions) Core
    // ==========================================
    function renderRolesList() {
      const data = rolesEditingData || getData();
      let roles = data.roles || [];

      // Search filter
      if (rolesSearchQuery.trim()) {
        const query = rolesSearchQuery.toLowerCase().trim();
        roles = roles.filter(r => 
          r.name.toLowerCase().includes(query) || 
          r.desc.toLowerCase().includes(query)
        );
      }

      const totalItems = roles.length;
      const totalPages = Math.ceil(totalItems / rolesPageSize) || 1;

      // Bound rolesCurrentPage
      if (rolesCurrentPage < 1) rolesCurrentPage = 1;
      if (rolesCurrentPage > totalPages) rolesCurrentPage = totalPages;

      const startIndex = (rolesCurrentPage - 1) * rolesPageSize;
      const endIndex = Math.min(startIndex + rolesPageSize, totalItems);

      // Render cards
      const container = document.getElementById('roles-cards-container');
      if (container) {
        if (totalItems === 0) {
          container.innerHTML = `<div class="roles-no-results">Arama kriterine uygun rol bulunamadı.</div>`;
        } else {
          const pageItems = roles.slice(startIndex, endIndex);
          container.innerHTML = pageItems.map(role => {
            const isActive = String(role.id) === String(selectedRoleId);
            return `
              <div class="role-item-card ${isActive ? 'active' : ''}" data-role-id="${role.id}">
                <div class="role-item-left">
                  <div class="role-item-icon-wrapper ${role.color || 'purple'}">
                    <i data-lucide="${role.icon || 'shield'}"></i>
                  </div>
                  <div class="role-item-info">
                    <div class="role-item-name">${role.name}</div>
                    <div class="role-item-desc">${role.desc}</div>
                  </div>
                </div>
                <div class="role-item-meta">
                  <span class="role-item-user-count">${role.userCount || 0} kullanıcı</span>
                  <i data-lucide="chevron-right" class="role-item-chevron"></i>
                </div>
              </div>
            `;
          }).join('');
        }
      }

      // Update Pagination Footer
      const infoSpan = document.getElementById('roles-pagination-info');
      if (infoSpan) {
        if (totalItems === 0) {
          infoSpan.textContent = "0 - 0 / 0 rol";
        } else {
          infoSpan.textContent = `${startIndex + 1} - ${endIndex} / ${totalItems} rol`;
        }
      }

      const prevBtn = document.getElementById('btn-roles-prev');
      const nextBtn = document.getElementById('btn-roles-next');
      const pageNumSpan = document.getElementById('roles-current-page-num');

      if (prevBtn) prevBtn.disabled = rolesCurrentPage <= 1;
      if (nextBtn) nextBtn.disabled = rolesCurrentPage >= totalPages;
      if (pageNumSpan) pageNumSpan.textContent = rolesCurrentPage;

      lucide.createIcons();

      // Bind card clicks
      document.querySelectorAll('.role-item-card').forEach(card => {
        card.addEventListener('click', () => {
          const roleId = parseInt(card.getAttribute('data-role-id'));
          selectedRoleId = roleId;
          rolesEditingId = null; // Exit edit mode
          rolesEditingData = null;
          rolesDeletingConfirmationId = null;
          renderRolesList();
          renderSelectedRoleDetails();
        });
      });
    }

    function renderSelectedRoleDetails() {
      const data = rolesEditingData || getData();
      let role = data.roles.find(r => String(r.id) === String(selectedRoleId));
      if (!role && data.roles.length > 0) {
        role = data.roles[0];
        selectedRoleId = role.id;
      }

      if (!role) {
        // Clear all
        document.getElementById('role-name-input').value = "";
        document.getElementById('role-desc-input').value = "";
        document.getElementById('role-created-date').textContent = "-";
        document.getElementById('role-updated-date').textContent = "-";
        document.getElementById('role-total-users').textContent = "0";
        document.getElementById('permissions-table-body').innerHTML = "";
        return;
      }

      const nameInput = document.getElementById('role-name-input');
      const descInput = document.getElementById('role-desc-input');
      const createdSpan = document.getElementById('role-created-date');
      const updatedSpan = document.getElementById('role-updated-date');
      const usersSpan = document.getElementById('role-total-users');

      if (nameInput) nameInput.value = role.name;
      if (descInput) descInput.value = role.desc;
      if (createdSpan) createdSpan.textContent = role.createdDate || '-';
      if (updatedSpan) updatedSpan.textContent = role.updatedDate || '-';
      if (usersSpan) usersSpan.textContent = role.userCount || 0;

      const isEditing = rolesEditingId !== null && String(rolesEditingId) === String(role.id);

      if (nameInput) nameInput.disabled = !isEditing;
      if (descInput) descInput.disabled = !isEditing;

      const isConfirmingDelete = rolesDeletingConfirmationId !== null && String(rolesDeletingConfirmationId) === String(role.id);

      const buttonsContainer = document.querySelector('.role-details-buttons');
      if (buttonsContainer) {
        if (isConfirmingDelete) {
          buttonsContainer.innerHTML = `
            <span class="role-delete-confirm-text">Kalıcı olarak silinecektir, emin misiniz?</span>
            <button id="btn-confirm-delete-yes" class="btn-role-confirm-yes">
              <i data-lucide="check"></i>
              <span>Evet</span>
            </button>
            <button id="btn-confirm-delete-no" class="btn-role-confirm-no">
              <i data-lucide="x"></i>
              <span>Vazgeç</span>
            </button>
          `;
          buttonsContainer.className = "role-details-buttons confirming-delete";
        } else if (isEditing) {
          buttonsContainer.innerHTML = `
            <button id="btn-edit-role-info" class="btn-role-edit btn-primary">
              <i data-lucide="check"></i>
              <span>Kaydet</span>
            </button>
            <button id="btn-delete-role-info" class="btn-role-edit btn-secondary">
              <i data-lucide="x"></i>
              <span>İptal</span>
            </button>
          `;
          buttonsContainer.className = "role-details-buttons";
        } else {
          buttonsContainer.innerHTML = `
            <button id="btn-edit-role-info" class="btn-role-edit">
              <i data-lucide="edit-3"></i>
              <span>Düzenle</span>
            </button>
            <button id="btn-delete-role-info" class="btn-role-delete">
              <i data-lucide="trash-2"></i>
              <span>Rolü Sil</span>
            </button>
          `;
          buttonsContainer.className = "role-details-buttons";
        }
        lucide.createIcons();
      }

      // Permissions matrix rendering
      const modules = [
        { key: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
        { key: "tedarikciler", label: "Tedarikçiler", icon: "users" },
        { key: "performans", label: "Performans", icon: "trending-up" },
        { key: "denetimler", label: "Denetimler", icon: "clipboard-check", isParent: true },
        { key: "denetim-listesi", label: "Denetim Listesi", icon: "list", isSub: true, parentKey: "denetimler" },
        { key: "denetim-plani", label: "Denetim Planı", icon: "calendar", isSub: true, parentKey: "denetimler" },
        { key: "denetim-raporlari", label: "Denetim Raporları", icon: "file-text", isSub: true, parentKey: "denetimler" },
        { key: "uygunsuzluklar", label: "Uygunsuzluklar", icon: "alert-triangle" },
        { key: "duzeltici-faaliyetler", label: "Düzeltici Faaliyetler", icon: "check-square" },
        { key: "risk-degerlendirme", label: "Risk Değerlendirme", icon: "shield-alert" }
      ];

      const tbody = document.getElementById('permissions-table-body');
      if (tbody) {
        tbody.innerHTML = modules.map(m => {
          // If sub-item, check if parent is expanded
          if (m.isSub && !rolesExpandedModules[m.parentKey]) {
            return '';
          }

          const rolePerms = role.permissions || {};
          const modulePerms = rolePerms[m.key] || { view: false, add: false, edit: false, delete: false, export: false };

          const types = ['view', 'add', 'edit', 'delete', 'export'];
          const cells = types.map(t => {
            const val = modulePerms[t];
            if (val === null) {
              return `<td class="align-center"><span class="permission-na">—</span></td>`;
            }
            return `
              <td class="align-center">
                <input type="checkbox" class="permission-checkbox" data-module="${m.key}" data-type="${t}" ${val ? 'checked' : ''} ${!isEditing ? 'disabled' : ''} />
              </td>
            `;
          }).join('');

          let labelHTML = '';
          if (m.isParent) {
            const isExpanded = !!rolesExpandedModules[m.key];
            labelHTML = `
              <div class="permissions-module-label">
                <button class="permissions-expand-btn" data-module-key="${m.key}">
                  <i data-lucide="${isExpanded ? 'chevron-down' : 'chevron-right'}"></i>
                </button>
                <i data-lucide="${m.icon}" class="permissions-icon-module"></i>
                <span>${m.label}</span>
              </div>
            `;
          } else if (m.isSub) {
            labelHTML = `
              <div class="permissions-module-label-sub">
                <i data-lucide="${m.icon}" class="permissions-icon-module"></i>
                <span>${m.label}</span>
              </div>
            `;
          } else {
            labelHTML = `
              <div class="permissions-module-label">
                <i data-lucide="${m.icon}" class="permissions-icon-module"></i>
                <span>${m.label}</span>
              </div>
            `;
          }

          const rowClass = m.isSub ? 'permissions-row-sub' : '';
          return `
            <tr class="${rowClass}">
              <td>${labelHTML}</td>
              ${cells}
            </tr>
          `;
        }).join('');
      }

      lucide.createIcons();

      // Bind expand buttons
      document.querySelectorAll('.permissions-expand-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const key = btn.getAttribute('data-module-key');
          rolesExpandedModules[key] = !rolesExpandedModules[key];
          renderSelectedRoleDetails();
        });
      });

      // Bind checkbox toggles
      document.querySelectorAll('.permission-checkbox').forEach(cb => {
        cb.addEventListener('change', (e) => {
          const moduleKey = cb.getAttribute('data-module');
          const type = cb.getAttribute('data-type');
          const checked = cb.checked;

          const data = rolesEditingData || getData();
          const r = data.roles.find(x => String(x.id) === String(selectedRoleId));
          if (r) {
            if (!r.permissions) r.permissions = {};
            if (!r.permissions[moduleKey]) r.permissions[moduleKey] = {};
            r.permissions[moduleKey][type] = checked;

            if (!rolesEditingData) {
              // Failsafe: if not in edit mode, save immediately
              const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
              r.updatedDate = nowStr;
              saveData(data);
              showToast('Yetki başarıyla güncellendi.', 'success');
              
              // Re-render only details metadata time
              const updatedSpan = document.getElementById('role-updated-date');
              if (updatedSpan) updatedSpan.textContent = nowStr;
            }
          }
        });
      });
    }

    function renderRollerYetkilerData() {
      renderRolesList();
      renderSelectedRoleDetails();
    }

    function initRollerYetkilerEvents() {
      if (rolesEventsInitialized) return;
      rolesEventsInitialized = true;

      // Prev pagination
      const prevBtn = document.getElementById('btn-roles-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (rolesCurrentPage > 1) {
            rolesCurrentPage--;
            renderRolesList();
          }
        });
      }

      // Next pagination
      const nextBtn = document.getElementById('btn-roles-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          rolesCurrentPage++;
          renderRolesList();
        });
      }

      // Search input
      const searchInput = document.getElementById('search-role-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          rolesSearchQuery = e.target.value;
          rolesCurrentPage = 1;
          renderRolesList();
        });
      }

      // Add Role Modal trigger
      const addRoleBtn = document.getElementById('btn-add-role');
      const addRoleModal = document.getElementById('add-role-modal');
      if (addRoleBtn && addRoleModal) {
        addRoleBtn.addEventListener('click', () => {
          rolesEditingId = null;
          rolesEditingData = null;
          rolesDeletingConfirmationId = null;
          renderRollerYetkilerData();

          addRoleModal.classList.add('active');
          addRoleModal.style.display = 'flex';
          
          document.getElementById('role-modal-title').textContent = "Yeni Rol Ekle";
          document.getElementById('edit-role-id').value = "";
          document.getElementById('modal-role-name').value = "";
          document.getElementById('modal-role-desc').value = "";
          document.getElementById('modal-role-icon').value = "shield";
          document.getElementById('modal-role-color').value = "purple";
        });
      }

      // Close modal triggers
      const closeModalBtns = [
        document.getElementById('close-add-role-modal-btn'),
        document.getElementById('cancel-add-role-modal-btn')
      ];
      closeModalBtns.forEach(btn => {
        if (btn && addRoleModal) {
          btn.addEventListener('click', () => {
            addRoleModal.classList.remove('active');
            addRoleModal.style.display = 'none';
          });
        }
      });

      // Save Role from Modal (Form submission)
      const form = document.getElementById('add-role-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const idVal = document.getElementById('edit-role-id').value;
          const name = document.getElementById('modal-role-name').value.trim();
          const desc = document.getElementById('modal-role-desc').value.trim();
          const icon = document.getElementById('modal-role-icon').value;
          const color = document.getElementById('modal-role-color').value;

          const data = getData();
          const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');

          if (idVal) {
            // Edit existing role
            const role = data.roles.find(r => String(r.id) === String(idVal));
            if (role) {
              role.name = name;
              role.desc = desc;
              role.icon = icon;
              role.color = color;
              role.updatedDate = nowStr;
              
              // Push Activity Log
              const logIds = data.settingsLogs.map(l => Number(l.id)).filter(v => !isNaN(v));
              addLogEntry(data, "Roller & Yetkiler", "Güncelleme", `"${name}" rol bilgileri güncellendi.`);

              showToast('Rol başarıyla güncellendi.', 'success');
            }
          } else {
            // Add new role
            const newId = data.roles.length > 0 ? Math.max(...data.roles.map(r => Number(r.id) || 0)) + 1 : 1;
            const newRole = {
              id: newId,
              name: name,
              desc: desc,
              userCount: 0,
              createdDate: nowStr,
              updatedDate: nowStr,
              icon: icon,
              color: color,
              permissions: {
                "dashboard": { view: false, add: false, edit: false, delete: false, export: false },
                "tedarikciler": { view: false, add: false, edit: false, delete: false, export: false },
                "performans": { view: false, add: false, edit: false, delete: null, export: false },
                "denetimler": { view: false, add: false, edit: false, delete: null, export: false },
                "denetim-listesi": { view: false, add: false, edit: false, delete: false, export: false },
                "denetim-plani": { view: false, add: false, edit: false, delete: false, export: false },
                "denetim-raporlari": { view: false, add: false, edit: false, delete: null, export: false },
                "uygunsuzluklar": { view: false, add: false, edit: false, delete: false, export: false },
                "duzeltici-faaliyetler": { view: false, add: false, edit: false, delete: false, export: false },
                "risk-degerlendirme": { view: false, add: false, edit: false, delete: false, export: false }
              }
            };
            data.roles.push(newRole);
            selectedRoleId = newId;

            // Push Activity Log
            const logIds = data.settingsLogs.map(l => Number(l.id)).filter(v => !isNaN(v));
            addLogEntry(data, "Roller & Yetkiler", "Ekleme", `"${name}" isimli yeni rol oluşturuldu.`);

            showToast('Yeni rol başarıyla oluşturuldu.', 'success');
          }

          rolesEditingId = null;
          rolesEditingData = null;
          rolesDeletingConfirmationId = null;
          saveData(data);
          addRoleModal.classList.remove('active');
          addRoleModal.style.display = 'none';
          renderRollerYetkilerData();
        });
      }

      // Edit Role info buttons (Inline edits: name, desc)
      const buttonsContainer = document.querySelector('.role-details-buttons');
      if (buttonsContainer) {
        buttonsContainer.addEventListener('click', (e) => {
          const btn = e.target.closest('button');
          if (!btn) return;

          const data = getData();
          const role = data.roles.find(r => String(r.id) === String(selectedRoleId));
          if (!role) return;

          if (btn.id === 'btn-edit-role-info') {
            if (rolesEditingId !== null && String(rolesEditingId) === String(role.id)) {
              // Clicked save
              const nameVal = document.getElementById('role-name-input').value.trim();
              const descVal = document.getElementById('role-desc-input').value.trim();

              if (!nameVal || !descVal) {
                showToast('Rol adı ve açıklaması boş olamaz.', 'error');
                return;
              }

              role.name = nameVal;
              role.desc = descVal;
              
              // Transfer updated permissions from draft
              if (rolesEditingData) {
                const editedRole = rolesEditingData.roles.find(r => String(r.id) === String(selectedRoleId));
                if (editedRole) {
                  role.permissions = editedRole.permissions;
                }
              }

              const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
              role.updatedDate = nowStr;

              // Push Activity Log
              const logIds = data.settingsLogs.map(l => Number(l.id)).filter(v => !isNaN(v));
              addLogEntry(data, "Roller & Yetkiler", "Güncelleme", `"${role.name}" rol bilgileri güncellendi.`);

              rolesEditingId = null;
              rolesEditingData = null;
              rolesDeletingConfirmationId = null;
              saveData(data);
              showToast('Rol bilgileri ve yetkileri güncellendi.', 'success');
              renderRollerYetkilerData();
            } else {
              // Clicked edit
              rolesEditingId = role.id;
              rolesEditingData = JSON.parse(JSON.stringify(data));
              rolesDeletingConfirmationId = null;
              renderSelectedRoleDetails();
            }
          } else if (btn.id === 'btn-delete-role-info') {
            if (rolesEditingId !== null && String(rolesEditingId) === String(role.id)) {
              // Clicked cancel edit
              rolesEditingId = null;
              rolesEditingData = null;
              rolesDeletingConfirmationId = null;
              renderSelectedRoleDetails();
            } else {
              // Clicked delete role
              if (String(role.id) === "1") {
                showToast('Sistem Yöneticisi rolü silinemez.', 'error');
                return;
              }

              if (Number(role.userCount || 0) > 0) {
                showToast(`Bu role tanımlı ${role.userCount} personel bulunmaktadır. Rolü silebilmek için önce bu personelleri uygun bir role geçirmeniz gerekmektedir.`, 'error');
                return;
              }

              // Set deletion confirmation state
              rolesDeletingConfirmationId = role.id;
              renderSelectedRoleDetails();
            }
          } else if (btn.id === 'btn-confirm-delete-yes') {
            if (String(role.id) === "1") {
              showToast('Sistem Yöneticisi rolü silinemez.', 'error');
              rolesDeletingConfirmationId = null;
              renderSelectedRoleDetails();
              return;
            }

            if (Number(role.userCount || 0) > 0) {
              showToast(`Bu role tanımlı ${role.userCount} personel bulunmaktadır. Rolü silebilmek için önce bu personelleri uygun bir role geçirmeniz gerekmektedir.`, 'error');
              rolesDeletingConfirmationId = null;
              renderSelectedRoleDetails();
              return;
            }

            // Perform deletion
            data.roles = data.roles.filter(r => String(r.id) !== String(role.id));
            selectedRoleId = data.roles.length > 0 ? data.roles[0].id : null;
            rolesCurrentPage = 1;
            
            // Push Activity Log
            const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
            const logIds = data.settingsLogs.map(l => Number(l.id)).filter(v => !isNaN(v));
            addLogEntry(data, "Roller & Yetkiler", "Silme", `"${role.name}" rolü sistemden silindi.`);

            rolesEditingId = null;
            rolesEditingData = null;
            rolesDeletingConfirmationId = null;
            saveData(data);
            showToast('Rol başarıyla silindi.', 'success');
            renderRollerYetkilerData();
          } else if (btn.id === 'btn-confirm-delete-no') {
            rolesDeletingConfirmationId = null;
            renderSelectedRoleDetails();
          }
        });
      }

      // Bulk toggle buttons
      const toggleAllOnBtn = document.getElementById('btn-toggle-all-on');
      const toggleAllOffBtn = document.getElementById('btn-toggle-all-off');

      const standardModules = ['dashboard', 'tedarikciler', 'performans', 'denetimler', 'denetim-listesi', 'denetim-plani', 'denetim-raporlari', 'uygunsuzluklar', 'duzeltici-faaliyetler', 'risk-degerlendirme'];

      if (toggleAllOnBtn) {
        toggleAllOnBtn.addEventListener('click', () => {
          if (!rolesEditingId || String(rolesEditingId) !== String(selectedRoleId)) {
            showToast('Lütfen önce rolü düzenleme moduna alın.', 'warning');
            return;
          }
          const data = rolesEditingData;
          const role = data.roles.find(r => String(r.id) === String(selectedRoleId));
          if (role) {
            const rolePerms = role.permissions || {};
            standardModules.forEach(modKey => {
              if (!rolePerms[modKey]) {
                rolePerms[modKey] = {
                  view: false,
                  add: false,
                  edit: false,
                  delete: modKey === 'performans' || modKey === 'denetimler' || modKey === 'denetim-raporlari' ? null : false,
                  export: false
                };
              }
              Object.keys(rolePerms[modKey]).forEach(type => {
                if (rolePerms[modKey][type] !== null) {
                  rolePerms[modKey][type] = true;
                }
              });
            });
            showToast('Tüm yetkiler aktif edildi.', 'success');
            renderSelectedRoleDetails();
          }
        });
      }

      if (toggleAllOffBtn) {
        toggleAllOffBtn.addEventListener('click', () => {
          if (!rolesEditingId || String(rolesEditingId) !== String(selectedRoleId)) {
            showToast('Lütfen önce rolü düzenleme moduna alın.', 'warning');
            return;
          }
          const data = rolesEditingData;
          const role = data.roles.find(r => String(r.id) === String(selectedRoleId));
          if (role) {
            const rolePerms = role.permissions || {};
            standardModules.forEach(modKey => {
              if (!rolePerms[modKey]) {
                rolePerms[modKey] = {
                  view: false,
                  add: false,
                  edit: false,
                  delete: modKey === 'performans' || modKey === 'denetimler' || modKey === 'denetim-raporlari' ? null : false,
                  export: false
                };
              }
              Object.keys(rolePerms[modKey]).forEach(type => {
                if (rolePerms[modKey][type] !== null) {
                  rolePerms[modKey][type] = false;
                }
              });
            });
            showToast('Tüm yetkiler kapatıldı.', 'success');
            renderSelectedRoleDetails();
          }
        });
      }
    }

    // ==========================================
    // KULLANICILAR MODULE LOGIC
    // ==========================================
    function renderKullanicilarData() {
      const data = getData();
      const users = data.kullanicilar || [];

      // Filter based on Search Query, Role, and Status
      const query = kullanicilarSearchQuery.trim().toLowerCase();
      let filtered = users;
      if (query) {
        filtered = filtered.filter(u => 
          (u.name || '').toLowerCase().includes(query) || 
          (u.email || '').toLowerCase().includes(query) ||
          (u.department || '').toLowerCase().includes(query)
        );
      }
      if (kullanicilarRoleFilter && kullanicilarRoleFilter !== 'Tümü') {
        filtered = filtered.filter(u => u.role === kullanicilarRoleFilter);
      }
      if (kullanicilarStatusFilter && kullanicilarStatusFilter !== 'Tümü') {
        filtered = filtered.filter(u => u.status === kullanicilarStatusFilter);
      }

      // 1. Stats calculation & render
      const totalUsers = users.length;
      const activeUsers = users.filter(u => u.status === 'Aktif').length;
      const passiveUsers = users.filter(u => u.status === 'Pasif').length;

      const statsGrid = document.getElementById('kullanicilar-stats-grid');
      if (statsGrid) {
        statsGrid.innerHTML = `
          <div class="kullanicilar-stats-card">
            <div class="kullanicilar-stats-icon-wrapper blue">
              <i data-lucide="users" class="u-0c33baf7"></i>
            </div>
            <div class="kullanicilar-stats-info">
              <span class="kullanicilar-stats-label">Toplam Kullanıcı</span>
              <span class="kullanicilar-stats-value">${totalUsers}</span>
            </div>
          </div>
          <div class="kullanicilar-stats-card">
            <div class="kullanicilar-stats-icon-wrapper green">
              <i data-lucide="user-check" class="u-0c33baf7"></i>
            </div>
            <div class="kullanicilar-stats-info">
              <span class="kullanicilar-stats-label">Aktif Kullanıcı</span>
              <span class="kullanicilar-stats-value">${activeUsers}</span>
            </div>
          </div>
          <div class="kullanicilar-stats-card">
            <div class="kullanicilar-stats-icon-wrapper red">
              <i data-lucide="user-minus" class="u-0c33baf7"></i>
            </div>
            <div class="kullanicilar-stats-info">
              <span class="kullanicilar-stats-label">Pasif Kullanıcı</span>
              <span class="kullanicilar-stats-value">${passiveUsers}</span>
            </div>
          </div>
        `;
      }

      // Initialize or update PremiumGrid instance
      if (!window.kullanicilarGrid) {
        window.kullanicilarGrid = new PremiumGrid({
          containerId: 'kullanicilar-table-body',
          paginationId: 'kullanicilar-pagination-buttons',
          statsId: 'kullanicilar-pagination-info',
          gridType: 'kullanicilar',
          pageSize: kullanicilarPageSize,
          columns: [
            {
              key: 'name',
              label: 'Kullanıcı',
              type: 'text',
              editable: true,
              required: true,
              render: (val, row) => {
                const initials = val ? val.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : '?';
                return `
                  <div class="kullanicilar-profile-cell">
                    <div class="kullanicilar-avatar ${row.avatarColor || 'color-1'}">${initials}</div>
                    <div>
                      <div class="kullanicilar-name">${val}</div>
                      <div class="kullanicilar-role-tag">${row.role || ''}</div>
                    </div>
                  </div>
                `;
              }
            },
            {
              key: 'email',
              label: 'E-posta',
              type: 'text',
              editable: true,
              required: true,
              render: (val) => `<span style="font-size:13px;color:#475569">${val || '-'}</span>`
            },
            {
              key: 'role',
              label: 'Rol',
              type: 'select',
              editable: true,
              options: () => {
                const db = getData();
                return (db.roles || []).map(r => r.name);
              }
            },
            {
              key: 'department',
              label: 'Departman',
              type: 'select',
              editable: true,
              options: () => {
                const db = getData();
                return (db.departments || []).map(d => d.name);
              },
              render: (val) => val || '-'
            },
            {
              key: 'status',
              label: 'Durum',
              type: 'select',
              editable: true,
              options: ['Aktif', 'Pasif'],
              render: (val) => {
                const badgeKey = (val === 'Aktif') ? 'aktif' : 'pasif';
                return `
                  <span class="kul-badge ${badgeKey}">
                    <span class="kul-badge-dot"></span>${val}
                  </span>
                `;
              }
            },
            {
              key: 'lastLogin',
              label: 'Son Giriş',
              type: 'text',
              editable: false,
              render: (val) => `<span style="font-size:12.5px;color:#64748b">${val || '-'}</span>`
            }
          ],
          onSave: (rowData, isNew) => {
            const db = getData();
            if (isNew) {
              const nextId = db.kullanicilar.length > 0 ? Math.max(...db.kullanicilar.map(u => u.id)) + 1 : 1;
              const randColorNum = Math.floor(Math.random() * 10) + 1;
              db.kullanicilar.push({
                id: nextId,
                name: rowData.name,
                email: rowData.email,
                role: rowData.role,
                department: rowData.department,
                status: rowData.status,
                lastLogin: '-',
                avatarColor: `color-${randColorNum}`
              });
              showToast('Yeni kullanıcı başarıyla eklendi.', 'success');
            } else {
              const userIdx = db.kullanicilar.findIndex(u => String(u.id) === String(rowData.id));
              if (userIdx !== -1) {
                db.kullanicilar[userIdx] = {
                  ...db.kullanicilar[userIdx],
                  name: rowData.name,
                  email: rowData.email,
                  role: rowData.role,
                  department: rowData.department,
                  status: rowData.status
                };
              }
              showToast('Kullanıcı bilgileri başarıyla güncellendi.', 'success');
            }
            saveData(db);
            renderKullanicilarData();
          },
          onDelete: (id) => {
            const db = getData();
            const user = db.kullanicilar.find(u => String(u.id) === String(id));
            if (user) {
              db.kullanicilar = db.kullanicilar.filter(u => String(u.id) !== String(id));
              saveData(db);
              showToast('Kullanıcı başarıyla silindi.', 'success');
              renderKullanicilarData();
            }
          }
        });
      }

      window.kullanicilarGrid.setData(filtered);

      lucide.createIcons();
    }

    function initKullanicilarEvents() {
      if (kullanicilarEventsInitialized) return;
      kullanicilarEventsInitialized = true;

      // Back to settings button
      const btnBack = document.getElementById('kullanicilar-btn-back');
      if (btnBack) {
        btnBack.addEventListener('click', () => {
          navigateToView('ayarlar');
        });
      }

      // Populate filters & forms
      const data = getData();
      const roles = data.roles || [];
      const departments = data.departments || [];

      // Role Filter Dropdown
      const roleFilter = document.getElementById('kullanicilar-filter-role');
      if (roleFilter) {
        roleFilter.innerHTML = '<option value="Tümü">Tümü</option>' + 
          roles.map(r => `<option value="${r.name}">${r.name}</option>`).join('');
        roleFilter.value = kullanicilarRoleFilter;
      }

      // Add Modal select elements
      const roleSelect = document.getElementById('kullanici-role');
      if (roleSelect) {
        roleSelect.innerHTML = roles.map(r => `<option value="${r.name}">${r.name}</option>`).join('');
      }

      const deptSelect = document.getElementById('kullanici-department');
      if (deptSelect) {
        deptSelect.innerHTML = departments.map(d => `<option value="${d.name}">${d.name}</option>`).join('');
      }

      // Search query typing
      const searchInput = document.getElementById('kullanicilar-search-input');
      if (searchInput) {
        searchInput.value = kullanicilarSearchQuery;
        searchInput.addEventListener('input', (e) => {
          kullanicilarSearchQuery = e.target.value;
          kullanicilarCurrentPage = 1;
          renderKullanicilarData();
        });
      }

      // Status filter select change
      const statusFilter = document.getElementById('kullanicilar-filter-status');
      if (statusFilter) {
        statusFilter.value = kullanicilarStatusFilter;
        statusFilter.addEventListener('change', (e) => {
          kullanicilarStatusFilter = e.target.value;
          kullanicilarCurrentPage = 1;
          renderKullanicilarData();
        });
      }

      // Role filter select change
      if (roleFilter) {
        roleFilter.addEventListener('change', (e) => {
          kullanicilarRoleFilter = e.target.value;
          kullanicilarCurrentPage = 1;
          renderKullanicilarData();
        });
      }

      // Filter button click
      const btnFilter = document.getElementById('kullanicilar-btn-filter');
      if (btnFilter) {
        btnFilter.addEventListener('click', () => {
          kullanicilarCurrentPage = 1;
          renderKullanicilarData();
          showToast('Kullanıcı listesi filtrelendi.', 'info');
        });
      }

      // Page size change select
      const pageSizeSelect = document.getElementById('kullanicilar-page-size-select');
      if (pageSizeSelect) {
        pageSizeSelect.value = kullanicilarPageSize;
        pageSizeSelect.addEventListener('change', (e) => {
          kullanicilarPageSize = parseInt(e.target.value);
          kullanicilarCurrentPage = 1;
          if (window.kullanicilarGrid) {
            window.kullanicilarGrid.pageSize = kullanicilarPageSize;
          }
          renderKullanicilarData();
        });
      }

      // Close Modal Buttons
      const userModal = document.getElementById('kullanici-modal');
      const userForm = document.getElementById('kullanici-form');
      const closeBtn = document.getElementById('close-kullanici-modal-btn');
      const cancelBtn = document.getElementById('cancel-kullanici-modal-btn');
      if (closeBtn && userModal) {
        closeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          userModal.classList.remove('active');
        });
      }
      if (cancelBtn && userModal) {
        cancelBtn.addEventListener('click', (e) => {
          e.preventDefault();
          userModal.classList.remove('active');
        });
      }

      // User Form submit
      if (userForm && userModal) {
        userForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const db = getData();
          
          const editIdVal = document.getElementById('edit-kullanici-id').value;
          const uName = document.getElementById('kullanici-name').value.trim();
          const uEmail = document.getElementById('kullanici-email').value.trim();
          const uRole = document.getElementById('kullanici-role').value;
          const uDept = document.getElementById('kullanici-department').value;
          const uStatus = document.getElementById('kullanici-status').value;

          if (editIdVal) {
            // Edit existing user
            const user = db.kullanicilar.find(u => String(u.id) === String(editIdVal));
            if (user) {
              user.name = uName;
              user.email = uEmail;
              user.role = uRole;
              user.department = uDept;
              user.status = uStatus;
            }
            showToast('Kullanıcı bilgileri başarıyla güncellendi.', 'success');
          } else {
            // Add new user
            const nextId = db.kullanicilar.length > 0 ? Math.max(...db.kullanicilar.map(u => u.id)) + 1 : 1;
            const randColorNum = Math.floor(Math.random() * 10) + 1;
            db.kullanicilar.push({
              id: nextId,
              name: uName,
              email: uEmail,
              role: uRole,
              department: uDept,
              status: uStatus,
              lastLogin: '-',
              avatarColor: `color-${randColorNum}`
            });
            showToast('Yeni kullanıcı başarıyla eklendi.', 'success');
          }

          saveData(db);
          userModal.classList.remove('active');
          renderKullanicilarData();
        });
      }
    }