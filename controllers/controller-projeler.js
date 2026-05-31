// ==========================================
// CONTROLLER MODULE: controller-projeler
// ==========================================

(function() {
    let selectedProjectId = null;
    let projelerPageSize = 10;
    let searchFilterVal = "";
    let statusFilterVal = "Tümü";
    let categoryFilterVal = "Tümü";

    // Default Seed Data
    const defaultProjeler = [
        { id: 1, code: 'PRJ-001', name: 'KVKK & GDPR Uyum Projesi', category: 'Uyum Projeleri', owner: 'Zeynep Arslan', startDate: '2024-01-15', endDate: '2024-06-30', progress: 85, status: 'Devam Ediyor', risk: 'Orta', budget: '₺180.000', description: 'Veri koruma mevzuatları kapsamında şirketin tüm iş süreçlerinin uyumlulaştırılması, aydınlatma metinlerinin güncellenmesi ve açık rıza onay mekanizmalarının entegrasyonu.' },
        { id: 2, code: 'PRJ-002', name: 'Bulut Göçü (Cloud Migration)', category: 'BT Projeleri', owner: 'Mehmet Kaya', startDate: '2024-02-01', endDate: '2024-09-30', progress: 45, status: 'Devam Ediyor', risk: 'Yüksek', budget: '₺450.000', description: 'Şirket içi fiziksel sunucuların AWS ve Azure altyapılarına hibrit modelde taşınması, yedekleme ve felaket kurtarma senaryolarının aktif edilmesini kapsar.' },
        { id: 3, code: 'PRJ-003', name: 'Tedarikçi Denetim Portalı V2', category: 'BT Projeleri', owner: 'Ahmet Yılmaz', startDate: '2023-11-01', endDate: '2024-04-30', progress: 100, status: 'Tamamlandı', risk: 'Düşük', budget: '₺120.000', description: 'Mevcut tedarikçi portalının kullanıcı deneyimi ve performans iyileştirmelerini içeren, dinamik anket ve puanlama yeteneklerine sahip yeni sürümünün yayına alınması.' },
        { id: 4, code: 'PRJ-004', name: 'Yalın Üretim Kaizen Çalışması', category: 'Süreç İyileştirme', owner: 'Ali Demir', startDate: '2024-03-01', endDate: '2024-05-15', progress: 95, status: 'Yaklaşan Bitiş', risk: 'Düşük', budget: '₺45.000', description: 'Üretim hattındaki israfların (Muda) azaltılması, çevrim sürelerinin optimize edilmesi ve 5S standartlarının tüm tesiste kalıcı hale getirilmesi.' },
        { id: 5, code: 'PRJ-005', name: 'ISO 9001:2015 Revizyonu', category: 'Uyum Projeleri', owner: 'Zeynep Arslan', startDate: '2024-01-10', endDate: '2024-05-01', progress: 70, status: 'Geciken', risk: 'Yüksek', budget: '₺75.000', description: 'Kalite yönetim sistemi standartlarının güncel revizyonlara göre revize edilmesi, iç denetimlerin tamamlanması ve belgelendirme denetimine hazırlık süreci.' },
        { id: 6, code: 'PRJ-006', name: 'Saha Personeli Mobil Uygulaması', category: 'BT Projeleri', owner: 'Ahmet Yılmaz', startDate: '2024-04-01', endDate: '2024-10-31', progress: 15, status: 'Devam Ediyor', risk: 'Orta', budget: '₺250.000', description: 'Denetçilerin ve saha personelinin denetim sorularını ve bulgularını doğrudan sahada mobil cihazlar üzerinden girebilmesini sağlayacak yerel iOS/Android uygulaması.' },
        { id: 7, code: 'PRJ-007', name: 'Enerji Verimliliği ve Yeşil Uyum', category: 'Süreç İyileştirme', owner: 'Ali Demir', startDate: '2024-05-01', endDate: '2024-12-31', progress: 5, status: 'Devam Ediyor', risk: 'Orta', budget: '₺300.000', description: 'Karbon ayak izinin azaltılması, enerji tüketim analizlerinin yapılması ve AB Yeşil Mutabakat uyum kriterlerine göre sürdürülebilirlik raporlama altyapısının kurulması.' }
    ];

    // Helper: validate project entity
    function validateProjectEntity(code, name, list, excludeId) {
        if (!code || !code.trim() || !name || !name.trim()) {
            showToast('Kod ve Proje Adı alanları zorunludur.', 'error');
            return null;
        }
        const duplicate = list.some(x => x.code.trim().toLowerCase() === code.trim().toLowerCase() && x.id !== excludeId);
        if (duplicate) {
            showToast('Bu proje kodu zaten kullanılmaktadır.', 'error');
            return null;
        }
        return { code: code.trim(), name: name.trim() };
    }

    // Open Right Details Drawer
    window.openProjelerDrawer = function(id) {
        selectedProjectId = id;
        const db = getData();
        const project = (db.projeler || []).find(p => p.id === id);
        if (!project) return;

        const drawer = document.getElementById('projeler-drawer');
        if (drawer) {
            drawer.classList.remove('sh-hidden');
        }

        // Highlight selected row in grid
        document.querySelectorAll('#projeler-tbody .premium-grid-row').forEach(row => {
            if (row.getAttribute('data-id') === String(id)) {
                row.classList.add('selected-row');
            } else {
                row.classList.remove('selected-row');
            }
        });

        // Reset drawer back to view mode
        const viewContainer = document.getElementById('projeler-drawer-view-container');
        const editContainer = document.getElementById('projeler-drawer-edit-container');
        const viewFooter = document.getElementById('projeler-drawer-view-footer');
        const editFooter = document.getElementById('projeler-drawer-edit-footer');
        const editBtn = document.getElementById('projeler-drawer-edit-btn');

        if (viewContainer) viewContainer.classList.remove('sh-hidden');
        if (editContainer) editContainer.classList.add('sh-hidden');
        if (viewFooter) viewFooter.classList.remove('sh-hidden');
        if (editFooter) editFooter.classList.add('sh-hidden');
        if (editBtn) editBtn.style.display = 'flex';

        // Set static values in drawer
        document.getElementById('projeler-drawer-title').textContent = project.name;
        document.getElementById('projeler-drawer-code').textContent = project.code;
        document.getElementById('projeler-drawer-category').textContent = project.category || '-';
        document.getElementById('projeler-drawer-owner').textContent = project.owner || '-';
        document.getElementById('projeler-drawer-start-date').textContent = project.startDate || '-';
        document.getElementById('projeler-drawer-end-date').textContent = project.endDate || '-';
        
        // Progress Fill and text
        const fill = document.getElementById('projeler-drawer-progress-fill');
        const text = document.getElementById('projeler-drawer-progress-text');
        if (fill) fill.style.width = (project.progress || 0) + '%';
        if (text) text.textContent = (project.progress || 0) + '%';
        
        document.getElementById('projeler-drawer-budget').textContent = project.budget || '-';
        document.getElementById('projeler-drawer-description').textContent = project.description || '-';

        // Risk badge update
        const riskBadge = document.getElementById('projeler-drawer-risk');
        if (riskBadge) {
            riskBadge.textContent = project.risk || 'Düşük';
            riskBadge.className = 'projeler-badge ' + (
                project.risk === 'Yüksek' ? 'yuksek' : 
                project.risk === 'Orta' ? 'orta' : 'dusuk'
            );
        }

        // Populate edit input values
        const editName = document.getElementById('projeler-drawer-edit-name');
        const editCode = document.getElementById('projeler-drawer-edit-code');
        const editCategory = document.getElementById('projeler-drawer-edit-category');
        const editOwner = document.getElementById('projeler-drawer-edit-owner');
        const editStart = document.getElementById('projeler-drawer-edit-start-date');
        const editEnd = document.getElementById('projeler-drawer-edit-end-date');
        const editProgress = document.getElementById('projeler-drawer-edit-progress');
        const editRisk = document.getElementById('projeler-drawer-edit-risk');
        const editBudget = document.getElementById('projeler-drawer-edit-budget');
        const editDesc = document.getElementById('projeler-drawer-edit-description');

        if (editName) editName.value = project.name || '';
        if (editCode) editCode.value = project.code || '';
        if (editCategory) editCategory.value = project.category || 'BT Projeleri';
        if (editOwner) editOwner.value = project.owner || '';
        if (editStart) editStart.value = project.startDate || '';
        if (editEnd) editEnd.value = project.endDate || '';
        if (editProgress) editProgress.value = project.progress !== undefined ? project.progress : 0;
        if (editRisk) editRisk.value = project.risk || 'Düşük';
        if (editBudget) editBudget.value = project.budget || '';
        if (editDesc) editDesc.value = project.description || '';
    };

    // Close Right Details Drawer
    window.closeProjelerDrawer = function() {
        selectedProjectId = null;
        const drawer = document.getElementById('projeler-drawer');
        if (drawer) {
            drawer.classList.add('sh-hidden');
        }
        document.querySelectorAll('#projeler-tbody .premium-grid-row').forEach(row => {
            row.classList.remove('selected-row');
        });
    };

    // Recalculate statistics cards values
    function updateProjelerStats() {
        const db = getData();
        const list = db.projeler || [];

        const total = list.length;
        const ongoing = list.filter(p => p.status === 'Devam Ediyor').length;
        const warning = list.filter(p => p.status === 'Yaklaşan Bitiş').length;
        const danger = list.filter(p => p.status === 'Geciken').length;
        const completed = list.filter(p => p.status === 'Tamamlandı').length;

        const totalEl = document.getElementById('projeler-stat-total');
        if (totalEl) totalEl.textContent = total;

        const ongoingEl = document.getElementById('projeler-stat-ongoing');
        if (ongoingEl) ongoingEl.textContent = ongoing;

        const warningEl = document.getElementById('projeler-stat-warning');
        if (warningEl) warningEl.textContent = warning;

        const dangerEl = document.getElementById('projeler-stat-danger');
        if (dangerEl) dangerEl.textContent = danger;

        const completedEl = document.getElementById('projeler-stat-completed');
        if (completedEl) completedEl.textContent = completed;
    }

    // Modal forms management
    function openProjelerModal(project = null) {
        const modal = document.getElementById('projeler-modal-backdrop');
        if (!modal) return;

        modal.classList.remove('sh-hidden');
        
        const formId = document.getElementById('projeler-form-id');
        const formCode = document.getElementById('projeler-form-code');
        const formName = document.getElementById('projeler-form-name');
        const formCategory = document.getElementById('projeler-form-category');
        const formOwner = document.getElementById('projeler-form-owner');
        const formStartDate = document.getElementById('projeler-form-start-date');
        const formEndDate = document.getElementById('projeler-form-end-date');
        const formProgress = document.getElementById('projeler-form-progress');
        const formRisk = document.getElementById('projeler-form-risk');
        const formBudget = document.getElementById('projeler-form-budget');
        const formDescription = document.getElementById('projeler-form-description');
        const modalTitle = document.getElementById('projeler-modal-title');

        if (project) {
            modalTitle.textContent = "Projeyi Düzenle";
            formId.value = project.id;
            formCode.value = project.code || '';
            formName.value = project.name || '';
            formCategory.value = project.category || 'BT Projeleri';
            formOwner.value = project.owner || '';
            formStartDate.value = project.startDate || '';
            formEndDate.value = project.endDate || '';
            formProgress.value = project.progress !== undefined ? project.progress : 0;
            formRisk.value = project.risk || 'Düşük';
            formBudget.value = project.budget || '';
            formDescription.value = project.description || '';
        } else {
            modalTitle.textContent = "Yeni Proje Ekle";
            formId.value = '';
            
            // Auto generate next code
            const db = getData();
            const list = db.projeler || [];
            const nextNum = list.length > 0 ? Math.max(...list.map(p => p.id)) + 1 : 1;
            formCode.value = 'PRJ-' + String(nextNum).padStart(3, '0');
            
            formName.value = '';
            formCategory.value = 'BT Projeleri';
            formOwner.value = '';
            
            // Default dates (today and +3 months)
            const today = new Date().toISOString().split('T')[0];
            const future = new Date();
            future.setMonth(future.getMonth() + 3);
            const futureStr = future.toISOString().split('T')[0];
            
            formStartDate.value = today;
            formEndDate.value = futureStr;
            formProgress.value = 0;
            formRisk.value = 'Düşük';
            formBudget.value = '';
            formDescription.value = '';
        }
    }

    function closeProjelerModal() {
        const modal = document.getElementById('projeler-modal-backdrop');
        if (modal) {
            modal.classList.add('sh-hidden');
        }
    }

    // Initialize Event Listeners
    window.initProjelerEvents = function() {
        // Close drawer button click
        const drawerCloseBtn = document.getElementById('projeler-drawer-close');
        if (drawerCloseBtn) {
            drawerCloseBtn.addEventListener('click', () => {
                closeProjelerDrawer();
            });
        }

        // Close modal buttons click
        const modalCloseBtn = document.getElementById('projeler-modal-close');
        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjelerModal);

        const modalCancelBtn = document.getElementById('projeler-form-btn-cancel');
        if (modalCancelBtn) modalCancelBtn.addEventListener('click', closeProjelerModal);

        // Search Input listener
        const searchInput = document.getElementById('projeler-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                searchFilterVal = searchInput.value;
                renderProjelerData(false);
            });
        }

        // Status dropdown filter listener
        const statusFilter = document.getElementById('projeler-filter-status');
        if (statusFilter) {
            statusFilter.addEventListener('change', () => {
                statusFilterVal = statusFilter.value;
                renderProjelerData(false);
            });
        }

        // Category dropdown filter listener
        const categoryFilter = document.getElementById('projeler-filter-category');
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                categoryFilterVal = categoryFilter.value;
                renderProjelerData(false);
            });
        }

        // Add Project Button listener
        const addBtn = document.getElementById('projeler-btn-add');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                openProjelerModal();
            });
        }

        // Inline Drawer Edit Mode Listeners
        const drawerEditBtn = document.getElementById('projeler-drawer-edit-btn');
        const drawerCancelBtn = document.getElementById('projeler-drawer-btn-cancel');
        const drawerSaveBtn = document.getElementById('projeler-drawer-btn-save');

        const viewContainer = document.getElementById('projeler-drawer-view-container');
        const editContainer = document.getElementById('projeler-drawer-edit-container');
        const viewFooter = document.getElementById('projeler-drawer-view-footer');
        const editFooter = document.getElementById('projeler-drawer-edit-footer');

        if (drawerEditBtn) {
            drawerEditBtn.addEventListener('click', () => {
                if (viewContainer) viewContainer.classList.add('sh-hidden');
                if (editContainer) editContainer.classList.remove('sh-hidden');
                if (viewFooter) viewFooter.classList.add('sh-hidden');
                if (editFooter) editFooter.classList.remove('sh-hidden');
                if (drawerEditBtn) drawerEditBtn.style.display = 'none';
            });
        }

        if (drawerCancelBtn) {
            drawerCancelBtn.addEventListener('click', () => {
                if (viewContainer) viewContainer.classList.remove('sh-hidden');
                if (editContainer) editContainer.classList.add('sh-hidden');
                if (viewFooter) viewFooter.classList.remove('sh-hidden');
                if (editFooter) editFooter.classList.add('sh-hidden');
                if (drawerEditBtn) drawerEditBtn.style.display = 'flex';
            });
        }

        if (drawerSaveBtn) {
            drawerSaveBtn.addEventListener('click', () => {
                const editName = document.getElementById('projeler-drawer-edit-name').value;
                const editCode = document.getElementById('projeler-drawer-edit-code').value;
                const editCategory = document.getElementById('projeler-drawer-edit-category').value;
                const editOwner = document.getElementById('projeler-drawer-edit-owner').value;
                const editStart = document.getElementById('projeler-drawer-edit-start-date').value;
                const editEnd = document.getElementById('projeler-drawer-edit-end-date').value;
                const editProgress = parseInt(document.getElementById('projeler-drawer-edit-progress').value) || 0;
                const editRisk = document.getElementById('projeler-drawer-edit-risk').value;
                const editBudget = document.getElementById('projeler-drawer-edit-budget').value;
                const editDesc = document.getElementById('projeler-drawer-edit-description').value;

                const localDb = getData();
                const validated = validateProjectEntity(editCode, editName, localDb.projeler, selectedProjectId);
                if (!validated) return;

                // Auto calculate status based on progress and dates
                let autoStatus = 'Devam Ediyor';
                if (editProgress >= 100) {
                    autoStatus = 'Tamamlandı';
                } else {
                    const todayTime = new Date().getTime();
                    const endTime = new Date(editEnd).getTime();
                    if (endTime < todayTime) {
                        autoStatus = 'Geciken';
                    } else if (endTime - todayTime < 15 * 24 * 60 * 60 * 1000) {
                        autoStatus = 'Yaklaşan Bitiş';
                    }
                }

                // Update selected project in DB
                const idx = localDb.projeler.findIndex(p => p.id === selectedProjectId);
                if (idx !== -1) {
                    localDb.projeler[idx] = {
                        ...localDb.projeler[idx],
                        code: validated.code,
                        name: validated.name,
                        category: editCategory,
                        owner: editOwner,
                        startDate: editStart,
                        endDate: editEnd,
                        progress: editProgress,
                        status: autoStatus,
                        risk: editRisk,
                        budget: editBudget,
                        description: editDesc
                    };
                    saveData(localDb);
                    showToast('Proje başarıyla güncellendi.', 'success');
                    renderProjelerData(false);
                    openProjelerDrawer(selectedProjectId);
                }
            });
        }

        // Form Submit handler
        const form = document.getElementById('projeler-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const formId = document.getElementById('projeler-form-id').value;
                const formCode = document.getElementById('projeler-form-code').value;
                const formName = document.getElementById('projeler-form-name').value;
                const formCategory = document.getElementById('projeler-form-category').value;
                const formOwner = document.getElementById('projeler-form-owner').value;
                const formStartDate = document.getElementById('projeler-form-start-date').value;
                const formEndDate = document.getElementById('projeler-form-end-date').value;
                const formProgress = parseInt(document.getElementById('projeler-form-progress').value) || 0;
                const formRisk = document.getElementById('projeler-form-risk').value;
                const formBudget = document.getElementById('projeler-form-budget').value;
                const formDescription = document.getElementById('projeler-form-description').value;

                const localDb = getData();
                const validated = validateProjectEntity(formCode, formName, localDb.projeler, formId ? parseInt(formId) : null);
                if (!validated) return;

                // Automatically calculate status based on progress and dates
                let autoStatus = 'Devam Ediyor';
                if (formProgress >= 100) {
                    autoStatus = 'Tamamlandı';
                } else {
                    const todayTime = new Date().getTime();
                    const endTime = new Date(formEndDate).getTime();
                    if (endTime < todayTime) {
                        autoStatus = 'Geciken';
                    } else if (endTime - todayTime < 15 * 24 * 60 * 60 * 1000) {
                        autoStatus = 'Yaklaşan Bitiş'; // 15 days threshold
                    }
                }

                if (formId) {
                    // Update mode
                    const idx = localDb.projeler.findIndex(p => p.id === parseInt(formId));
                    if (idx !== -1) {
                        localDb.projeler[idx] = {
                            ...localDb.projeler[idx],
                            code: validated.code,
                            name: validated.name,
                            category: formCategory,
                            owner: formOwner,
                            startDate: formStartDate,
                            endDate: formEndDate,
                            progress: formProgress,
                            status: autoStatus,
                            risk: formRisk,
                            budget: formBudget,
                            description: formDescription
                        };
                        saveData(localDb);
                        showToast('Proje başarıyla güncellendi.', 'success');
                    }
                } else {
                    // Create mode
                    const newId = localDb.projeler.length > 0 ? Math.max(...localDb.projeler.map(p => p.id)) + 1 : 1;
                    const newProject = {
                        id: newId,
                        code: validated.code,
                        name: validated.name,
                        category: formCategory,
                        owner: formOwner,
                        startDate: formStartDate,
                        endDate: formEndDate,
                        progress: formProgress,
                        status: autoStatus,
                        risk: formRisk,
                        budget: formBudget,
                        description: formDescription
                    };
                    localDb.projeler.unshift(newProject);
                    saveData(localDb);
                    showToast('Proje başarıyla eklendi.', 'success');
                    selectedProjectId = newId;
                }

                closeProjelerModal();
                renderProjelerData();
                if (selectedProjectId) {
                    openProjelerDrawer(selectedProjectId);
                }
            });
        }
    };

    // Render Grid and Statistics data
    window.renderProjelerData = function(autoSelect = true) {
        const db = getData();

        // Seed data if missing
        if (!db.projeler || db.projeler.length === 0) {
            db.projeler = [...defaultProjeler];
            saveData(db);
        }

        // Apply filters
        let list = [...db.projeler];
        if (searchFilterVal) {
            const query = searchFilterVal.toLowerCase().trim();
            list = list.filter(p => 
                p.code.toLowerCase().includes(query) || 
                p.name.toLowerCase().includes(query) ||
                p.owner.toLowerCase().includes(query)
            );
        }
        if (statusFilterVal !== "Tümü") {
            list = list.filter(p => p.status === statusFilterVal);
        }
        if (categoryFilterVal !== "Tümü") {
            list = list.filter(p => p.category === categoryFilterVal);
        }

        // Update statistics cards
        updateProjelerStats();

        // Initialize or update PremiumGrid instance
        if (!window.projelerGrid) {
            window.projelerGrid = new PremiumGrid({
                containerId: 'projeler-tbody',
                paginationId: 'projeler-pagination',
                statsId: 'projeler-pagination-stats',
                gridType: 'projeler',
                pageSize: projelerPageSize,
                selectedId: selectedProjectId,
                columns: [
                    {
                        key: 'code',
                        label: 'Kod',
                        type: 'text',
                        editable: true,
                        required: true,
                        style: 'font-family: monospace; font-size: 12px; font-weight: 600; color: #64748b;'
                    },
                    {
                        key: 'name',
                        label: 'Proje Adı',
                        type: 'text',
                        editable: true,
                        required: true,
                        style: 'font-weight: 600; color: #0f172a;'
                    },
                    {
                        key: 'category',
                        label: 'Kategori',
                        type: 'select',
                        editable: true,
                        options: ['BT Projeleri', 'Uyum Projeleri', 'Süreç İyileştirme'],
                        render: (val) => val || '-'
                    },
                    {
                        key: 'owner',
                        label: 'Proje Sahibi',
                        type: 'select',
                        editable: true,
                        options: () => {
                            const db = getData();
                            return (db.kullanicilar || []).map(u => u.name);
                        }
                    },
                    {
                        key: 'endDate',
                        label: 'Bitiş Tarihi',
                        type: 'date',
                        editable: true,
                        required: true,
                        render: (val) => {
                            if (!val) return '-';
                            const date = new Date(val);
                            if (isNaN(date.getTime())) return val;
                            return date.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
                        }
                    },
                    {
                        key: 'progress',
                        label: 'İlerleme',
                        type: 'number',
                        editable: true,
                        render: (val) => {
                            const percent = val !== undefined ? val : 0;
                            return `
                                <div class="projeler-progress-container">
                                    <div class="projeler-progress-bar-bg">
                                        <div class="projeler-progress-bar-fill" style="width: ${percent}%;"></div>
                                    </div>
                                    <span class="projeler-progress-text">${percent}%</span>
                                </div>
                            `;
                        }
                    },
                    {
                        key: 'status',
                        label: 'Durum',
                        type: 'select',
                        editable: true,
                        options: ['Devam Ediyor', 'Tamamlandı', 'Yaklaşan Bitiş', 'Geciken'],
                        badgeClass: (val) => {
                            const norm = String(val).toLowerCase().replace(/\s+/g, '-');
                            return 'projeler-badge ' + (
                                norm.includes('devam') ? 'devam-ediyor' :
                                norm.includes('tamam') ? 'tamamlandı' :
                                norm.includes('yaklaşan') ? 'yaklasan-bitis' : 'geciken'
                            );
                        },
                        render: (val) => {
                            const badgeClass = String(val).toLowerCase().replace(/\s+/g, '-').includes('devam') ? 'devam-ediyor' :
                                               String(val).toLowerCase().replace(/\s+/g, '-').includes('tamam') ? 'tamamlandı' :
                                               String(val).toLowerCase().replace(/\s+/g, '-').includes('yaklaşan') ? 'yaklasan-bitis' : 'geciken';
                            return `
                                <span class="projeler-badge ${badgeClass}">
                                    <span>${val}</span>
                                </span>
                            `;
                        }
                    }
                ],
                onSave: (rowData, isNew) => {
                    const localDb = getData();
                    const progress = parseInt(rowData.progress) || 0;
                    
                    let autoStatus = rowData.status;
                    if (progress >= 100) {
                        autoStatus = 'Tamamlandı';
                    }

                    if (isNew) {
                        const newId = localDb.projeler.length > 0 ? Math.max(...localDb.projeler.map(p => p.id)) + 1 : 1;
                        localDb.projeler.unshift({
                            id: newId,
                            code: rowData.code,
                            name: rowData.name,
                            category: rowData.category,
                            owner: rowData.owner,
                            startDate: new Date().toISOString().split('T')[0],
                            endDate: rowData.endDate,
                            progress: progress,
                            status: autoStatus,
                            risk: 'Orta',
                            budget: '₺0',
                            description: ''
                        });
                        showToast('Proje başarıyla eklendi.', 'success');
                    } else {
                        const idx = localDb.projeler.findIndex(p => p.id === rowData.id);
                        if (idx !== -1) {
                            localDb.projeler[idx] = {
                                ...localDb.projeler[idx],
                                code: rowData.code,
                                name: rowData.name,
                                category: rowData.category,
                                owner: rowData.owner,
                                endDate: rowData.endDate,
                                progress: progress,
                                status: autoStatus
                            };
                            showToast('Proje başarıyla güncellendi.', 'success');
                        }
                    }
                    saveData(localDb);
                    renderProjelerData();
                },
                onDelete: (id) => {
                    const localDb = getData();
                    localDb.projeler = localDb.projeler.filter(p => p.id !== id);
                    saveData(localDb);
                    closeProjelerDrawer();
                    showToast('Proje başarıyla silindi.', 'success');
                    renderProjelerData();
                },
                onRowClick: (id, row) => {
                    openProjelerDrawer(id);
                }
            });
        }

        window.projelerGrid.setSelectedId(selectedProjectId);
        window.projelerGrid.setData(list);

        // Auto select first row if active
        if (autoSelect && !selectedProjectId && list.length > 0) {
            const first = list[0];
            selectedProjectId = first.id;
            window.projelerGrid.setSelectedId(first.id);
            openProjelerDrawer(first.id);
        }

        if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('projeler-tbody') });
        }
    };
})();
