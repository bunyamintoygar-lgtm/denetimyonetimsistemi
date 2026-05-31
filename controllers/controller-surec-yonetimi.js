// ==========================================
// CONTROLLER MODULE: controller-surec-yonetimi
// ==========================================

(function() {
    let surecActiveTab = 'surecler';
    let selectedSurecId = null;
    let surecActiveDrawerTab = 'genel';
    let surecEventsInitialized = false;

    let sureclerPageSize = 10;
    let surecKategoriPageSize = 10;
    let surecSahipPageSize = 10;

    // Helper: validation
    function validateSurecEntity(code, name, list, excludeId) {
        if (!code || !code.trim() || !name || !name.trim()) {
            showToast('Kod ve Ad alanları zorunludur.', 'error');
            return null;
        }
        const duplicate = list.some(x => x.code.trim().toLowerCase() === code.trim().toLowerCase() && x.id !== excludeId);
        if (duplicate) {
            showToast('Bu kod zaten kullanılmaktadır.', 'error');
            return null;
        }
        return { code: code.trim(), name: name.trim() };
    }

    // Default Seed Data
    const defaultSurecler = [
        { id: 1, code: 'SUR-001', name: 'Bilgi Güvenliği Yönetimi', kategori: 'Yönetim Süreçleri', sahip: 'Mehmet Kaya', durum: 'Aktif', aciklama: 'ISO 27001 gereksinimlerine göre bilgi güvenliği yönetim süreçlerinin yürütülmesi.', guncelleyen: 'Ahmet Yılmaz', updated: '20.05.2024 14:30', oncelik: 'Yüksek', varliklar: 'Kurumsal Sunucular, KVKK Veritabanı', departmanlar: 'Bilgi Teknolojileri, Hukuk' },
        { id: 2, code: 'SUR-002', name: 'Satınalma ve Tedarikçi Yönetimi', kategori: 'Destek Süreçleri', sahip: 'Zeynep Arslan', durum: 'Aktif', aciklama: 'Tedarikçi seçimi, değerlendirmesi ve satınalma süreçlerinin operasyonel yönetimi.', guncelleyen: 'Ayşe Demir', updated: '18.05.2024 10:15', oncelik: 'Orta', varliklar: 'ERP Sistemi, Tedarikçi Portal Veritabanı', departmanlar: 'Satınalma, Finans' },
        { id: 3, code: 'SUR-003', name: 'Müşteri İlişkileri Yönetimi', kategori: 'Operasyonel Süreçler', sahip: 'Ahmet Yılmaz', durum: 'Aktif', aciklama: 'Müşteri taleplerinin alınması, tekliflendirme ve sözleşme süreçleri.', guncelleyen: 'Zeynep Arslan', updated: '15.05.2024 11:20', oncelik: 'Yüksek', varliklar: 'CRM Sistemi, Müşteri Veritabanı', departmanlar: 'Satış, Pazarlama' },
        { id: 4, code: 'SUR-004', name: 'İnsan Kaynakları Yönetimi', kategori: 'Destek Süreçleri', sahip: 'Ayşe Demir', durum: 'Aktif', aciklama: 'İşe alım, eğitim planlama ve çalışan memnuniyeti süreçleri.', guncelleyen: 'Mehmet Kaya', updated: '12.05.2024 09:40', oncelik: 'Düşük', varliklar: 'İK Portal Sunucusu, Bordro Veritabanı', departmanlar: 'İnsan Kaynakları' },
        { id: 5, code: 'SUR-005', name: 'Üretim ve Planlama', kategori: 'Operasyonel Süreçler', sahip: 'Ali Demir', durum: 'Aktif', aciklama: 'Üretim kaynaklarının planlanması ve iş emirlerinin yönetimi.', guncelleyen: 'Ali Demir', updated: '10.05.2024 16:15', oncelik: 'Kritik', varliklar: 'MES Üretim Sistemi, Hammadde Stok Sunucusu', departmanlar: 'Üretim, Lojistik' }
    ];

    const defaultKategoriler = [
        { id: 1, code: 'SK-001', name: 'Yönetim Süreçleri', aciklama: 'Kurumsal stratejik yönetim and liderlik süreçleri.', durum: 'Aktif' },
        { id: 2, code: 'SK-002', name: 'Operasyonel Süreçler', aciklama: 'Değer üreten temel operasyonel iş süreçleri.', durum: 'Aktif' },
        { id: 3, code: 'SK-003', name: 'Destek Süreçleri', aciklama: 'Operasyonel süreçleri destekleyen ikincil süreçler.', durum: 'Aktif' }
    ];

    const defaultSahipler = [
        { id: 1, name: 'Mehmet Kaya', email: 'mehmet.kaya@abc.com.tr', departman: 'Bilgi Teknolojileri', surecSayisi: 2, durum: 'Aktif' },
        { id: 2, name: 'Zeynep Arslan', email: 'zeynep.arslan@abc.com.tr', departman: 'Satınalma', surecSayisi: 1, durum: 'Aktif' },
        { id: 3, name: 'Ahmet Yılmaz', email: 'ahmet.yilmaz@abc.com.tr', departman: 'Pazarlama', surecSayisi: 1, durum: 'Aktif' },
        { id: 4, name: 'Ayşe Demir', email: 'ayse.demir@abc.com.tr', departman: 'İnsan Kaynakları', surecSayisi: 1, durum: 'Aktif' },
        { id: 5, name: 'Ali Demir', email: 'ali.demir@abc.com.tr', departman: 'Üretim', surecSayisi: 1, durum: 'Aktif' }
    ];

    const defaultIsAkislari = [
        { id: 1, surecId: 1, name: 'ISO 27001 Risk Değerlendirme Akışı' },
        { id: 2, surecId: 1, name: 'Bilgi Güvenliği İhlal Bildirim Akışı' },
        { id: 3, surecId: 2, name: 'Tedarikçi Seçim ve Onay Akışı' },
        { id: 4, surecId: 2, name: 'Sözleşme Revizyon Akışı' },
        { id: 5, surecId: 3, name: 'Müşteri Memnuniyeti Anket Akışı' }
    ];

    const defaultDokumanlar = [
        { id: 1, surecId: 1, name: 'ISO 27001 Bilgi Güvenliği Politikası', type: 'Prosedür' },
        { id: 2, surecId: 1, name: 'BGYS Risk Analizi Raporu Şablonu', type: 'Form' },
        { id: 3, surecId: 2, name: 'Satınalma ve Tedarikçi Değerlendirme Prosedürü', type: 'Prosedür' },
        { id: 4, surecId: 2, name: 'Tedarikçi Gizlilik Sözleşmesi (NDA) Taslağı', type: 'Sözleşme' },
        { id: 5, surecId: 3, name: 'Müşteri Geri Bildirim ve Şikayet Prosedürü', type: 'Prosedür' }
    ];

    window.openSurecDrawer = function(id) {
        selectedSurecId = id;
        const db = getData();
        const surec = db.surecler.find(s => s.id === id);
        if (!surec) return;

        const drawer = document.getElementById('surec-drawer-detail');
        if (drawer) {
            drawer.classList.remove('hidden');
            drawer.classList.add('open');
        }

        // Show view mode container, hide edit mode container
        const viewContainer = document.getElementById('surec-drawer-view-container');
        const editContainer = document.getElementById('surec-drawer-edit-container');
        if (viewContainer) viewContainer.classList.remove('sh-hidden');
        if (editContainer) editContainer.classList.add('sh-hidden');

        // Highlight selected row in grid
        document.querySelectorAll('#surec-table-tbody-surecler .premium-grid-row').forEach(row => {
            if (row.getAttribute('data-id') === String(id)) {
                row.classList.add('selected');
            } else {
                row.classList.remove('selected');
            }
        });

        // Set values in drawer
        document.getElementById('surec-detail-hero-title').textContent = surec.name;
        document.getElementById('surec-detail-hero-code').textContent = surec.code;

        document.getElementById('surec-detail-aciklama').textContent = surec.aciklama || '-';
        document.getElementById('surec-detail-kategorisi').textContent = surec.kategori || '-';
        document.getElementById('surec-detail-sahip').textContent = surec.sahip || '-';
        document.getElementById('surec-detail-oncelik').textContent = surec.oncelik || 'Yüksek';
        document.getElementById('surec-detail-varliklar').textContent = surec.varliklar || '-';
        document.getElementById('surec-detail-departmanlar').textContent = surec.departmanlar || '-';
        document.getElementById('surec-detail-guncelleyen').textContent = surec.guncelleyen || '-';
        document.getElementById('surec-detail-updated').textContent = surec.updated || '-';

        // Populate Edit Mode inputs
        const editName = document.getElementById('surec-drawer-edit-name');
        const editCode = document.getElementById('surec-drawer-edit-code');
        const editAciklama = document.getElementById('surec-drawer-edit-aciklama');
        const editKategori = document.getElementById('surec-drawer-edit-kategori');
        const editSahip = document.getElementById('surec-drawer-edit-sahip');
        const editOncelik = document.getElementById('surec-drawer-edit-oncelik');
        const editDurum = document.getElementById('surec-drawer-edit-durum');
        const editVarliklar = document.getElementById('surec-drawer-edit-varliklar');
        const editDepartmanlar = document.getElementById('surec-drawer-edit-departmanlar');

        if (editName) editName.value = surec.name || '';
        if (editCode) editCode.value = surec.code || '';
        if (editAciklama) editAciklama.value = surec.aciklama || '';
        
        if (editKategori) {
            editKategori.innerHTML = (db.surecKategorileri || []).map(k => `<option value="${k.name}">${k.name}</option>`).join('');
            editKategori.value = surec.kategori || '';
        }
        if (editSahip) {
            editSahip.innerHTML = (db.surecSahipleri || []).map(s => `<option value="${s.name}">${s.name}</option>`).join('');
            editSahip.value = surec.sahip || '';
        }
        if (editOncelik) editOncelik.value = surec.oncelik || 'Yüksek';
        if (editDurum) editDurum.value = surec.durum || 'Aktif';
        if (editVarliklar) editVarliklar.value = surec.varliklar || '';
        if (editDepartmanlar) editDepartmanlar.value = surec.departmanlar || '';

        // Reset drawer tab to active drawer tab
        const activeTabBtn = document.querySelector(`#surec-drawer-detail .varlik-drawer-tab-btn[data-drawer-tab="${surecActiveDrawerTab}"]`);
        if (activeTabBtn) {
            document.querySelectorAll('#surec-drawer-detail .varlik-drawer-tab-btn').forEach(b => b.classList.remove('active'));
            activeTabBtn.classList.add('active');
        }
        document.querySelectorAll('#surec-drawer-detail .varlik-drawer-tab-content').forEach(c => c.classList.add('sh-hidden'));
        const activeContent = document.getElementById('surec-drawer-content-' + surecActiveDrawerTab);
        if (activeContent) activeContent.classList.remove('sh-hidden');

        if (surecActiveDrawerTab === 'is-akislar') {
            renderIsAkislariData();
        } else if (surecActiveDrawerTab === 'dokumanlar') {
            renderSurecDokumanlarData();
        }
    };

    window.closeSurecDrawer = function() {
        selectedSurecId = null;
        const drawer = document.getElementById('surec-drawer-detail');
        if (drawer) {
            drawer.classList.add('hidden');
            drawer.classList.remove('open');
        }
        const viewContainer = document.getElementById('surec-drawer-view-container');
        const editContainer = document.getElementById('surec-drawer-edit-container');
        if (viewContainer) viewContainer.classList.remove('sh-hidden');
        if (editContainer) editContainer.classList.add('sh-hidden');

        document.querySelectorAll('#surec-table-tbody-surecler .premium-grid-row').forEach(row => {
            row.classList.remove('selected');
        });
    };

    window.initSurecYonetimiEvents = function() {
        if (surecEventsInitialized) return;
        surecEventsInitialized = true;

        // Tab Switching
        const tabs = document.querySelectorAll('#view-surec-yonetimi .varlik-tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const targetTab = tab.getAttribute('data-surec-tab');
                surecActiveTab = targetTab;

                document.querySelectorAll('#view-surec-yonetimi .varlik-sub-view').forEach(view => {
                    view.classList.add('sh-hidden');
                });

                const activeView = document.getElementById('surec-tab-content-' + targetTab);
                if (activeView) activeView.classList.remove('sh-hidden');

                // Close drawer on tab change
                closeSurecDrawer();

                renderSurecYonetimiData();
            });
        });

        // Drawer Tabs
        const drawerTabBtns = document.querySelectorAll('#surec-drawer-detail .varlik-drawer-tab-btn');
        drawerTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                drawerTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const tabName = btn.getAttribute('data-drawer-tab');
                 surecActiveDrawerTab = tabName;
                document.querySelectorAll('#surec-drawer-detail .varlik-drawer-tab-content').forEach(c => {
                    c.classList.add('sh-hidden');
                });

                const activeContent = document.getElementById('surec-drawer-content-' + tabName);
                if (activeContent) activeContent.classList.remove('sh-hidden');

                if (tabName === 'is-akislar') {
                    renderIsAkislariData();
                } else if (tabName === 'dokumanlar') {
                    renderSurecDokumanlarData();
                }
            });
        });

        // Add Workflow Button Click
        const addWorkflowBtn = document.getElementById('surec-btn-add-is-akisi');
        if (addWorkflowBtn) {
            addWorkflowBtn.addEventListener('click', () => {
                if (window.isAkislariGrid) {
                    window.isAkislariGrid.insertRow();
                }
            });
        }

        // Add Document Button Click
        const addDokumanBtn = document.getElementById('surec-btn-add-dokuman');
        if (addDokumanBtn) {
            addDokumanBtn.addEventListener('click', () => {
                if (window.surecDokumanGrid) {
                    window.surecDokumanGrid.insertRow();
                }
            });
        }

        // Edit Button Click
        const editBtn = document.getElementById('surec-drawer-edit-btn');
        if (editBtn) {
            editBtn.addEventListener('click', () => {
                const viewContainer = document.getElementById('surec-drawer-view-container');
                const editContainer = document.getElementById('surec-drawer-edit-container');
                if (viewContainer && editContainer) {
                    viewContainer.classList.add('sh-hidden');
                    editContainer.classList.remove('sh-hidden');
                }
            });
        }

        // Cancel Button Click
        const cancelBtn = document.getElementById('surec-drawer-btn-cancel');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                const viewContainer = document.getElementById('surec-drawer-view-container');
                const editContainer = document.getElementById('surec-drawer-edit-container');
                if (viewContainer && editContainer) {
                    viewContainer.classList.remove('sh-hidden');
                    editContainer.classList.add('sh-hidden');
                }
            });
        }

        // Save Button Click
        const saveBtn = document.getElementById('surec-drawer-btn-save');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                if (!selectedSurecId) return;
                const db = getData();
                const surec = db.surecler.find(s => s.id === selectedSurecId);
                if (!surec) return;

                const nameVal = document.getElementById('surec-drawer-edit-name').value;
                const codeVal = document.getElementById('surec-drawer-edit-code').value;
                const aciklamaVal = document.getElementById('surec-drawer-edit-aciklama').value;
                const kategoriVal = document.getElementById('surec-drawer-edit-kategori').value;
                const sahipVal = document.getElementById('surec-drawer-edit-sahip').value;
                const oncelikVal = document.getElementById('surec-drawer-edit-oncelik').value;
                const durumVal = document.getElementById('surec-drawer-edit-durum').value;
                const varliklarVal = document.getElementById('surec-drawer-edit-varliklar').value;
                const departmanlarVal = document.getElementById('surec-drawer-edit-departmanlar').value;

                const validated = validateSurecEntity(codeVal, nameVal, db.surecler, selectedSurecId);
                if (!validated) return;

                surec.name = validated.name;
                surec.code = validated.code;
                surec.aciklama = aciklamaVal;
                surec.kategori = kategoriVal;
                surec.sahip = sahipVal;
                surec.oncelik = oncelikVal;
                surec.durum = durumVal;
                surec.varliklar = varliklarVal;
                surec.departmanlar = departmanlarVal;
                surec.guncelleyen = 'Sistem';
                surec.updated = new Date().toLocaleString('tr-TR');

                saveData(db);
                showToast('Süreç bilgileri başarıyla güncellendi.', 'success');

                const viewContainer = document.getElementById('surec-drawer-view-container');
                const editContainer = document.getElementById('surec-drawer-edit-container');
                if (viewContainer && editContainer) {
                    viewContainer.classList.remove('sh-hidden');
                    editContainer.classList.add('sh-hidden');
                }

                renderSurecYonetimiData();
                openSurecDrawer(selectedSurecId);
            });
        }
    };

    window.renderSurecYonetimiData = function() {
        const db = getData();

        // Migration step: copy old nested surecYonetimi structures to root if they exist
        if (db.surecYonetimi) {
            if (db.surecYonetimi.surecler && (!db.surecler || db.surecler.length === 0)) {
                db.surecler = db.surecYonetimi.surecler;
            }
            if (db.surecYonetimi.kategoriler && (!db.surecKategorileri || db.surecKategorileri.length === 0)) {
                db.surecKategorileri = db.surecYonetimi.kategoriler;
            }
            if (db.surecYonetimi.sahipler && (!db.surecSahipleri || db.surecSahipleri.length === 0)) {
                db.surecSahipleri = db.surecYonetimi.sahipler;
            }
            if (db.surecYonetimi.isAkislari && (!db.surecIsAkislari || db.surecIsAkislari.length === 0)) {
                db.surecIsAkislari = db.surecYonetimi.isAkislari;
            }
            if (db.surecYonetimi.dokumanlar && (!db.surecDokumanlar || db.surecDokumanlar.length === 0)) {
                db.surecDokumanlar = db.surecYonetimi.dokumanlar;
            }
            delete db.surecYonetimi;
            saveData(db);
        }

        // Check/Seed data structure
        if (db.surecler === undefined || db.surecler === null) {
            db.surecler = [...defaultSurecler];
        }
        if (db.surecKategorileri === undefined || db.surecKategorileri === null) {
            db.surecKategorileri = [...defaultKategoriler];
        }
        if (db.surecSahipleri === undefined || db.surecSahipleri === null) {
            db.surecSahipleri = [...defaultSahipler];
        }
        if (db.surecIsAkislari === undefined || db.surecIsAkislari === null) {
            db.surecIsAkislari = [...defaultIsAkislari];
        }
        if (db.surecDokumanlar === undefined || db.surecDokumanlar === null) {
            db.surecDokumanlar = [...defaultDokumanlar];
        }

        // Save back seeded state
        saveData(db);

        // Cleanup any test edits with '(Düzenlendi)' or similar suffixes
        let databaseChanged = false;
        if (db.surecler) {
            db.surecler.forEach(s => {
                if (s.name && (s.name.includes('(Düzenlendi)') || s.name.includes('(Duzenlendi)') || s.name.includes('(düzenlendi)') || s.name.includes('(duzenlendi)'))) {
                    s.name = s.name.replace(/\s*\(D[üu]zenlendi\)/gi, '');
                    databaseChanged = true;
                }
            });
        }
        if (databaseChanged) {
            saveData(db);
        }

        // Render tab contents
        if (surecActiveTab === 'surecler') {
            if (!window.surecGrid) {
                window.surecGrid = new PremiumGrid({
                    containerId: 'surec-table-tbody-surecler',
                    paginationId: 'surec-pagination-surecler',
                    statsId: 'surec-pagination-stats',
                    gridType: 'surecler',
                    pageSize: sureclerPageSize,
                    selectedId: selectedSurecId,
                    columns: [
                        {
                            key: 'code',
                            label: 'Kod',
                            type: 'text',
                            editable: true,
                            required: true,
                            className: 'sh-question-code',
                            defaultValue: () => {
                                const list = getData().surecler || [];
                                const maxId = list.length > 0 ? Math.max(...list.map(s => s.id)) + 1 : 1;
                                return 'SUR-' + String(maxId).padStart(3, '0');
                            }
                        },
                        {
                            key: 'name',
                            label: 'Süreç Adı',
                            type: 'text',
                            editable: true,
                            required: true,
                            style: 'font-weight: 600;'
                        },
                        {
                            key: 'kategori',
                            label: 'Kategori',
                            type: 'select',
                            editable: true,
                            options: () => {
                                return (getData().surecKategorileri || []).map(k => k.name);
                            },
                            defaultValue: () => {
                                const list = getData().surecKategorileri || [];
                                return list.length > 0 ? list[0].name : '';
                            }
                        },
                        {
                            key: 'sahip',
                            label: 'Süreç Sahibi',
                            type: 'select',
                            editable: true,
                            options: () => {
                                return (getData().surecSahipleri || []).map(s => s.name);
                            },
                            defaultValue: () => {
                                const list = getData().surecSahipleri || [];
                                return list.length > 0 ? list[0].name : '';
                            }
                        }
                    ],
                    onSave: (rowData, isNew) => {
                        const localDb = getData();
                        const validated = validateSurecEntity(rowData.code, rowData.name, localDb.surecler, isNew ? null : rowData.id);
                        if (!validated) {
                            window.surecGrid.render();
                            return;
                        }

                        if (isNew) {
                            const newId = localDb.surecler.length > 0 ? Math.max(...localDb.surecler.map(s => s.id)) + 1 : 1;
                            const newProcess = {
                                id: newId,
                                code: validated.code,
                                name: validated.name,
                                kategori: rowData.kategori || (localDb.surecKategorileri[0] ? localDb.surecKategorileri[0].name : ''),
                                sahip: rowData.sahip || (localDb.surecSahipleri[0] ? localDb.surecSahipleri[0].name : ''),
                                durum: rowData.durum || 'Aktif',
                                aciklama: rowData.aciklama || '',
                                guncelleyen: 'Sistem',
                                updated: new Date().toLocaleString('tr-TR')
                            };
                            localDb.surecler.unshift(newProcess);
                            saveData(localDb);
                            showToast('Süreç başarıyla eklendi.', 'success');
                            selectedSurecId = newId;
                            window.surecGrid.setSelectedId(newId);
                            renderSurecYonetimiData();
                            openSurecDrawer(newId);
                        } else {
                            const idx = localDb.surecler.findIndex(s => s.id === rowData.id);
                            if (idx !== -1) {
                                const orig = localDb.surecler[idx];
                                localDb.surecler[idx] = {
                                    ...orig,
                                    code: validated.code,
                                    name: validated.name,
                                    kategori: rowData.kategori,
                                    sahip: rowData.sahip,
                                    durum: rowData.durum,
                                    guncelleyen: 'Sistem',
                                    updated: new Date().toLocaleString('tr-TR')
                                };
                                saveData(localDb);
                                showToast('Süreç başarıyla güncellendi.', 'success');
                                selectedSurecId = rowData.id;
                                window.surecGrid.setSelectedId(rowData.id);
                                renderSurecYonetimiData();
                                openSurecDrawer(rowData.id);
                            }
                        }
                    },
                    onDelete: (id) => {
                        const localDb = getData();
                        localDb.surecler = localDb.surecler.filter(s => s.id !== id);
                        saveData(localDb);
                        closeSurecDrawer();
                        showToast('Süreç başarıyla silindi.', 'success');
                        renderSurecYonetimiData();
                    },
                    onRowClick: (id, row) => {
                        openSurecDrawer(id);
                    }
                });
            }

            window.surecGrid.setSelectedId(selectedSurecId);
            window.surecGrid.setData(db.surecler);

            // Auto select first row if none selected
            if (!selectedSurecId && db.surecler.length > 0) {
                const first = db.surecler[0];
                selectedSurecId = first.id;
                window.surecGrid.setSelectedId(first.id);
                openSurecDrawer(first.id);
            }

            if (window.lucide) {
                window.lucide.createIcons({ node: document.getElementById('surec-table-tbody-surecler') });
            }
        } 
        else if (surecActiveTab === 'kategoriler') {
            if (!window.surecKategoriGrid) {
                window.surecKategoriGrid = new PremiumGrid({
                    containerId: 'surec-table-tbody-kategoriler',
                    paginationId: 'surec-pagination-kategoriler',
                    statsId: 'surec-kategori-pagination-stats',
                    gridType: 'surec-kategorileri',
                    pageSize: surecKategoriPageSize,
                    columns: [
                        {
                            key: 'code',
                            label: 'Kategori Kodu',
                            type: 'text',
                            editable: true,
                            required: true,
                            className: 'sh-question-code',
                            defaultValue: () => {
                                const list = getData().surecKategorileri || [];
                                const maxId = list.length > 0 ? Math.max(...list.map(k => k.id)) + 1 : 1;
                                return 'SK-' + String(maxId).padStart(3, '0');
                            }
                        },
                        {
                            key: 'name',
                            label: 'Kategori Adı',
                            type: 'text',
                            editable: true,
                            required: true,
                            style: 'font-weight: 600;'
                        },
                        {
                            key: 'aciklama',
                            label: 'Açıklama',
                            type: 'text',
                            editable: true
                        },
                        {
                            key: 'durum',
                            label: 'Durum',
                            type: 'badge',
                            editable: true,
                            options: ['Aktif', 'Pasif'],
                            badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv'
                        }
                    ],
                    onSave: (rowData, isNew) => {
                        const localDb = getData();
                        const validated = validateSurecEntity(rowData.code, rowData.name, localDb.surecKategorileri, isNew ? null : rowData.id);
                        if (!validated) {
                            window.surecKategoriGrid.render();
                            return;
                        }

                        if (isNew) {
                            const newId = localDb.surecKategorileri.length > 0 ? Math.max(...localDb.surecKategorileri.map(k => k.id)) + 1 : 1;
                            const newCat = {
                                id: newId,
                                code: validated.code,
                                name: validated.name,
                                aciklama: rowData.aciklama || '',
                                durum: rowData.durum || 'Aktif'
                            };
                            localDb.surecKategorileri.push(newCat);
                            saveData(localDb);
                            showToast('Kategori başarıyla eklendi.', 'success');
                        } else {
                            const idx = localDb.surecKategorileri.findIndex(k => k.id === rowData.id);
                            if (idx !== -1) {
                                const oldCat = localDb.surecKategorileri[idx];
                                // Cascade rename
                                if (oldCat.name !== validated.name) {
                                    localDb.surecler.forEach(s => {
                                        if (s.kategori === oldCat.name) s.kategori = validated.name;
                                    });
                                }
                                localDb.surecKategorileri[idx] = {
                                    id: rowData.id,
                                    code: validated.code,
                                    name: validated.name,
                                    aciklama: rowData.aciklama,
                                    durum: rowData.durum
                                };
                                saveData(localDb);
                                showToast('Kategori başarıyla güncellendi.', 'success');
                            }
                        }
                        renderSurecYonetimiData();
                    },
                    onDelete: (id) => {
                        const localDb = getData();
                        const cat = localDb.surecKategorileri.find(k => k.id === id);
                        if (cat) {
                            // Check relationship
                            const hasProcesses = localDb.surecler.some(s => s.kategori === cat.name);
                            if (hasProcesses) {
                                showToast('Bu kategoriye bağlı süreçler bulunmaktadır. Önce bunları silmeli veya değiştirmelisiniz.', 'error');
                                return;
                            }
                        }
                        localDb.surecKategorileri = localDb.surecKategorileri.filter(k => k.id !== id);
                        saveData(localDb);
                        showToast('Kategori başarıyla silindi.', 'success');
                        renderSurecYonetimiData();
                    }
                });
            }

            window.surecKategoriGrid.setData(db.surecKategorileri);

            if (window.lucide) {
                window.lucide.createIcons({ node: document.getElementById('surec-table-tbody-kategoriler') });
            }
        } 
        else if (surecActiveTab === 'sahipler') {
            if (!window.surecSahipGrid) {
                window.surecSahipGrid = new PremiumGrid({
                    containerId: 'surec-table-tbody-sahipler',
                    paginationId: 'surec-pagination-sahipler',
                    statsId: 'surec-sahip-pagination-stats',
                    gridType: 'surec-sahipleri',
                    pageSize: surecSahipPageSize,
                    columns: [
                        {
                            key: 'name',
                            label: 'Sahip Adı',
                            type: 'text',
                            editable: true,
                            required: true,
                            style: 'font-weight: 600;'
                        },
                        {
                            key: 'email',
                            label: 'E-Posta',
                            type: 'text',
                            editable: true,
                            required: true
                        },
                        {
                            key: 'departman',
                            label: 'Departman',
                            type: 'select',
                            editable: true,
                            options: () => {
                                const list = getData().departmanlar || [];
                                const defaults = ['Bilgi Teknolojileri', 'Satınalma', 'Pazarlama', 'İnsan Kaynakları', 'Üretim'];
                                const names = list.map(d => d.name);
                                return [...new Set([...names, ...defaults])];
                            },
                            defaultValue: 'Bilgi Teknolojileri'
                        },
                        {
                            key: 'surecSayisi',
                            label: 'Süreç Sayısı',
                            type: 'readonly',
                            render: (val, row) => {
                                const list = getData().surecler || [];
                                return list.filter(s => row && s.sahip === row.name).length;
                            }
                        },
                        {
                            key: 'durum',
                            label: 'Durum',
                            type: 'badge',
                            editable: true,
                            options: ['Aktif', 'Pasif'],
                            badgeClass: (val) => val === 'Aktif' ? 'sh-status--aktif' : 'sh-status--arsiv'
                        }
                    ],
                    onSave: (rowData, isNew) => {
                        const localDb = getData();
                        if (!rowData.name || !rowData.name.trim() || !rowData.email || !rowData.email.trim()) {
                            showToast('Ad ve E-Posta zorunludur.', 'error');
                            window.surecSahipGrid.render();
                            return;
                        }

                        if (isNew) {
                            const newId = localDb.surecSahipleri.length > 0 ? Math.max(...localDb.surecSahipleri.map(s => s.id)) + 1 : 1;
                            const newOwner = {
                                id: newId,
                                name: rowData.name.trim(),
                                email: rowData.email.trim(),
                                departman: rowData.departman || 'Bilgi Teknolojileri',
                                durum: rowData.durum || 'Aktif'
                            };
                            localDb.surecSahipleri.push(newOwner);
                            saveData(localDb);
                            showToast('Süreç sahibi başarıyla eklendi.', 'success');
                        } else {
                            const idx = localDb.surecSahipleri.findIndex(s => s.id === rowData.id);
                            if (idx !== -1) {
                                const oldOwner = localDb.surecSahipleri[idx];
                                // Cascade rename
                                if (oldOwner.name !== rowData.name.trim()) {
                                    localDb.surecler.forEach(s => {
                                        if (s.sahip === oldOwner.name) s.sahip = rowData.name.trim();
                                    });
                                }
                                localDb.surecSahipleri[idx] = {
                                    id: rowData.id,
                                    name: rowData.name.trim(),
                                    email: rowData.email.trim(),
                                    departman: rowData.departman,
                                    durum: rowData.durum
                                };
                                saveData(localDb);
                                showToast('Süreç sahibi başarıyla güncellendi.', 'success');
                            }
                        }
                        renderSurecYonetimiData();
                    },
                    onDelete: (id) => {
                        const localDb = getData();
                        const owner = localDb.surecSahipleri.find(s => s.id === id);
                        if (owner) {
                            // Check relationship
                            const hasProcesses = localDb.surecler.some(s => s.sahip === owner.name);
                            if (hasProcesses) {
                                showToast('Bu süreç sahibine bağlı süreçler bulunmaktadır. Önce bunları silmeli veya değiştirmelisiniz.', 'error');
                                return;
                            }
                        }
                        localDb.surecSahipleri = localDb.surecSahipleri.filter(s => s.id !== id);
                        saveData(localDb);
                        showToast('Süreç sahibi başarıyla silindi.', 'success');
                        renderSurecYonetimiData();
                    }
                });
            }

            window.surecSahipGrid.setData(db.surecSahipleri);

            if (window.lucide) {
                window.lucide.createIcons({ node: document.getElementById('surec-table-tbody-sahipler') });
            }
        }
    };

    window.renderIsAkislariData = function() {
        if (!selectedSurecId) return;

        const db = getData();
        const list = (db.surecIsAkislari || []).filter(wa => wa.surecId === selectedSurecId);

        if (!window.isAkislariGrid) {
            window.isAkislariGrid = new PremiumGrid({
                containerId: 'surec-table-tbody-is-akislar',
                paginationId: 'surec-pagination-is-akislar',
                statsId: 'surec-is-akislar-pagination-stats',
                gridType: 'is-akislar',
                pageSize: 5,
                columns: [
                    {
                        key: 'name',
                        label: 'İş Akışı Adı',
                        type: 'text',
                        editable: true,
                        required: true,
                        style: 'font-weight: 600;'
                    }
                ],
                customActions: [
                    {
                        name: 'open-flow',
                        title: 'İş Akışı Çizimini Aç',
                        class: 'sh-action-btn--primary',
                        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-external-link"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
                        onClick: (id, row) => {
                            if (window.navigateToView) {
                                window.activeWorkflowId = row.id;
                                window.navigateToView('surec-editoru2');
                                showToast(`${row.name} iş akışı şeması editörde açıldı.`, 'success');
                            }
                        }
                    }
                ],
                onSave: (rowData, isNew) => {
                    const localDb = getData();
                    if (!rowData.name || !rowData.name.trim()) {
                        showToast('İş Akışı Adı zorunludur.', 'error');
                        window.isAkislariGrid.render();
                        return;
                    }

                    if (isNew) {
                        const newId = localDb.surecIsAkislari.length > 0 ? Math.max(...localDb.surecIsAkislari.map(a => a.id)) + 1 : 1;
                        const newFlow = {
                            id: newId,
                            surecId: selectedSurecId,
                            name: rowData.name.trim()
                        };
                        localDb.surecIsAkislari.push(newFlow);
                        saveData(localDb);
                        showToast('İş akışı başarıyla eklendi.', 'success');
                    } else {
                        const idx = localDb.surecIsAkislari.findIndex(a => a.id === rowData.id);
                        if (idx !== -1) {
                            localDb.surecIsAkislari[idx].name = rowData.name.trim();
                            saveData(localDb);
                            showToast('İş akışı başarıyla güncellendi.', 'success');
                        }
                    }
                    renderIsAkislariData();
                },
                onDelete: (id) => {
                    const localDb = getData();
                    localDb.surecIsAkislari = localDb.surecIsAkislari.filter(a => a.id !== id);
                    saveData(localDb);
                    showToast('İş akışı başarıyla silindi.', 'success');
                    renderIsAkislariData();
                }
            });
        }

        window.isAkislariGrid.setData(list);

        if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('surec-table-tbody-is-akislar') });
        }
    };

    window.renderSurecDokumanlarData = function() {
        if (!selectedSurecId) return;

        const db = getData();
        const list = (db.surecDokumanlar || []).filter(doc => doc.surecId === selectedSurecId);

        if (!window.surecDokumanGrid) {
            window.surecDokumanGrid = new PremiumGrid({
                containerId: 'surec-table-tbody-surec-dokumanlar',
                paginationId: 'surec-pagination-surec-dokumanlar',
                statsId: 'surec-dokumanlar-pagination-stats',
                gridType: 'surec-dokumanlar',
                pageSize: 5,
                columns: [
                    {
                        key: 'name',
                        label: 'Doküman Adı',
                        type: 'text',
                        editable: true,
                        required: true,
                        style: 'font-weight: 600;'
                    },
                    {
                        key: 'type',
                        label: 'Doküman Tipi',
                        type: 'select',
                        editable: true,
                        required: true,
                        options: ['Prosedür', 'Form', 'Sözleşme', 'Talimat', 'Kılavuz', 'Politika']
                    }
                ],
                onSave: (rowData, isNew) => {
                    const localDb = getData();
                    if (!rowData.name || !rowData.name.trim()) {
                        showToast('Doküman Adı zorunludur.', 'error');
                        window.surecDokumanGrid.render();
                        return;
                    }
                    if (!rowData.type || !rowData.type.trim()) {
                        showToast('Doküman Tipi zorunludur.', 'error');
                        window.surecDokumanGrid.render();
                        return;
                    }

                    if (isNew) {
                        const newId = localDb.surecDokumanlar.length > 0 ? Math.max(...localDb.surecDokumanlar.map(d => d.id)) + 1 : 1;
                        const newDoc = {
                            id: newId,
                            surecId: selectedSurecId,
                            name: rowData.name.trim(),
                            type: rowData.type
                        };
                        localDb.surecDokumanlar.push(newDoc);
                        saveData(localDb);
                        showToast('Doküman başarıyla eklendi.', 'success');
                    } else {
                        const idx = localDb.surecDokumanlar.findIndex(d => d.id === rowData.id);
                        if (idx !== -1) {
                            localDb.surecDokumanlar[idx].name = rowData.name.trim();
                            localDb.surecDokumanlar[idx].type = rowData.type;
                            saveData(localDb);
                            showToast('Doküman başarıyla güncellendi.', 'success');
                        }
                    }
                    renderSurecDokumanlarData();
                },
                onDelete: (id) => {
                    const localDb = getData();
                    localDb.surecDokumanlar = localDb.surecDokumanlar.filter(d => d.id !== id);
                    saveData(localDb);
                    showToast('Doküman başarıyla silindi.', 'success');
                    renderSurecDokumanlarData();
                }
            });
        }

        window.surecDokumanGrid.setData(list);

        if (window.lucide) {
            window.lucide.createIcons({ node: document.getElementById('surec-table-tbody-surec-dokumanlar') });
        }
    };
})();
