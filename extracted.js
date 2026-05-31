
    // Mock Data Store - Initialized dynamically and stored in localStorage
    const MOCK_DATA = {
      suppliers: [
        { id: 1, rank: 1, name: "ABC Makine Ltd.", category: "Makine & Ekipman", city: "İstanbul", approvalStatus: "Onaylı", score: 96.5, trend: [88, 90, 92, 91, 94, 96.5], lastAudit: "12.05.2024", status: "Aktif" },
        { id: 2, rank: 2, name: "XYZ Elektronik A.Ş.", category: "Elektronik", city: "Ankara", approvalStatus: "Onaylı", score: 94.1, trend: [85, 87, 86, 89, 92, 94.1], lastAudit: "08.05.2024", status: "Aktif" },
        { id: 3, rank: 3, name: "Kalite Parça San. ve Tic. Ltd.", category: "Otomotiv", city: "Bursa", approvalStatus: "Onaylı", score: 92.3, trend: [89, 88, 90, 89, 91, 92.3], lastAudit: "15.05.2024", status: "Aktif" },
        { id: 4, rank: 4, name: "Tekno Endüstri A.Ş.", category: "Endüstriyel", city: "Kocaeli", approvalStatus: "Onaylı", score: 90.4, trend: [82, 85, 84, 88, 89, 90.4], lastAudit: "20.04.2024", status: "Aktif" },
        { id: 5, rank: 5, name: "Mekanik Sistemler Ltd.", category: "Makine & Ekipman", city: "İzmir", approvalStatus: "Beklemede", score: 89.7, trend: [80, 82, 85, 84, 87, 89.7], lastAudit: "", status: "Aktif" },
        { id: 6, rank: 6, name: "Global Metal San. A.Ş.", category: "Otomotiv", city: "Manisa", approvalStatus: "Pasif", score: 58.2, trend: [64, 62, 60, 59, 58, 58.2], lastAudit: "10.03.2024", status: "Pasif" },
        { id: 7, rank: 7, name: "Precision Tools Ltd.", category: "Endüstriyel", city: "Konya", approvalStatus: "Onaylı", score: 72.6, trend: [76, 75, 73, 74, 72, 72.6], lastAudit: "05.04.2024", status: "Aktif" },
        { id: 8, rank: 8, name: "Lojistik Partner A.Ş.", category: "Hizmet", city: "İstanbul", approvalStatus: "Beklemede", score: 82.1, trend: [78, 80, 79, 81, 82, 82.1], lastAudit: "22.02.2024", status: "Aktif" },
        { id: 9, rank: 9, name: "Tekstil Dünyası Ltd.", category: "Tekstil", city: "Denizli", approvalStatus: "Onaylı", score: 65.4, trend: [68, 67, 65, 66, 64, 65.4], lastAudit: "18.01.2024", status: "Aktif" },
        { id: 10, rank: 10, name: "Gıda Lojistik A.Ş.", category: "Hizmet", city: "Mersin", approvalStatus: "Pasif", score: 44.8, trend: [50, 48, 47, 46, 45, 44.8], lastAudit: "", status: "Pasif" }
      ],
      kpis: {
        totalSuppliers: 128,
        activeSuppliers: 112,
        passiveSuppliers: 16,
        avgScore: 84.7,
        avgScoreTrend: "+5.6",
        totalAudits: 24,
        plannedAudits: 10,
        completedAudits: 14,
        totalNcs: 36,
        openNcs: 18,
        closedNcs: 18,
        deliveryRate: "92,4%",
        deliveryRateTrend: "+3.2%"
      },
      distribution: [
        { label: "90 - 100 (Mükemmel)", count: 45, percentage: 35, color: "#10b981" },
        { label: "75 - 89 (İyi)", count: 50, percentage: 39, color: "#1e6ffd" },
        { label: "60 - 74 (Orta)", count: 20, percentage: 16, color: "#f59e0b" },
        { label: "0 - 59 (Zayıf)", count: 13, percentage: 10, color: "#ef4444" }
      ],
      trend: {
        labels: ["Ara 2023", "Oca 2024", "Şub 2024", "Mar 2024", "Nis 2024", "May 2024"],
        data: [66, 72, 80, 77, 81, 91]
      },
      criteria: [
        { name: "Zamanında Teslimat", score: 92.4, color: "#10b981" },
        { name: "Kalite", score: 88.7, color: "#1e6ffd" },
        { name: "Fiyat", score: 81.3, color: "#f59e0b" },
        { name: "Hizmet", score: 85.6, color: "#8b5cf6" },
        { name: "Dokümantasyon", score: 78.9, color: "#14b8a6" }
      ],
      audits: [
        { id: 1, date: "05", month: "Haz", year: "2024", supplier: "ABC Makine Ltd.", type: "Düzenli Denetim", auditor: "Mehmet Demir", status: "Planlandı" },
        { id: 2, date: "07", month: "Haz", year: "2024", supplier: "XYZ Elektronik A.Ş.", type: "Süreç Denetimi", auditor: "Ayşe Kara", status: "Planlandı" },
        { id: 3, date: "12", month: "Haz", year: "2024", supplier: "Kalite Parça San. ve Tic. Ltd.", type: "Sistem Denetimi", auditor: "Ali Yılmaz", status: "Planlandı" }
      ],
      ncs: [
        { id: 1, supplier: "ABC Makine Ltd.", description: "Kaynak İzlenebilirliği Eksikliği", category: "Kalite", date: "29.05.2024", severity: "Yüksek" },
        { id: 2, supplier: "Tekno Endüstri A.Ş.", description: "İş Güvenliği Talimatı Eksik", category: "İSG", date: "27.05.2024", severity: "Orta" },
        { id: 3, supplier: "XYZ Elektronik A.Ş.", description: "Sertifika Geçerlilik Süresi Doldu", category: "Dokümantasyon", date: "25.05.2024", severity: "Orta" },
        { id: 4, supplier: "Mekanik Sistemler Ltd.", description: "Teslimat Gecikmesi", category: "Teslimat", date: "24.05.2024", severity: "Düşük" }
      ],
      uygunsuzluklar: [
        // 8 Açık NCs
        { id: 1, ncNo: "NC-2024-001", supplierId: 1, title: "Kaynak İzlenebilirliği Eksikliği", description: "Kaynak atölyesinde kullanılan test parça etiketlerinin kayıp olduğu gözlemlendi.", category: "Kalite", severity: "Yüksek", source: "Proses Denetimi", date: "2024-05-29", targetDate: "2024-06-15", status: "Açık", responsible: "İlker Demir", closedDate: "" },
        { id: 2, ncNo: "NC-2024-002", supplierId: 3, title: "Ölçüm Cihazı Kalibrasyon Hatası", description: "C-12 nolu kumpasın kalibrasyon etiket süresinin geçtiği ve üretimde kullanıldığı saptandı.", category: "Kalite", severity: "Yüksek", source: "Ürün Denetimi", date: "2024-05-22", targetDate: "2024-06-05", status: "Açık", responsible: "İlker Demir", closedDate: "" },
        { id: 3, ncNo: "NC-2024-003", supplierId: 7, title: "Çeyreklik Kalite Raporu Eksik", description: "2024 Q1 dönemine ait tedarikçi kalite performans raporunun satın almaya teslim edilmediği saptandı.", category: "Dokümantasyon", severity: "Düşük", source: "Sistem Denetimi", date: "2024-05-15", targetDate: "2024-06-15", status: "Açık", responsible: "Fatma Şahin", closedDate: "" },
        { id: 4, ncNo: "NC-2024-004", supplierId: 2, title: "ESD Topraklama Testleri Eksik", description: "Elektronik kart dizgi alanında topraklama testlerinin yapılmadığı saptandı.", category: "Kalite", severity: "Yüksek", source: "Proses Denetimi", date: "2024-05-05", targetDate: "2024-05-25", status: "Açık", responsible: "İlker Demir", closedDate: "" },
        { id: 5, ncNo: "NC-2024-005", supplierId: 5, title: "Girdi Hammadde Kimyasal Analiz Raporu Eksik", description: "Malzeme sevkiyatıyla birlikte gelmesi gereken analiz sertifikalarının bulunmadığı görüldü.", category: "Dokümantasyon", severity: "Orta", source: "Giriş Kalite Muayene", date: "2024-05-11", targetDate: "2024-05-26", status: "Açık", responsible: "Fatma Şahin", closedDate: "" },
        { id: 6, ncNo: "NC-2024-006", supplierId: 1, title: "Kritik Hammadde Giriş Test Hatası", description: "ABC Makine Ltd. tarafından tedarik edilen sac metal numunelerinde mikroyapı analizi sunulamadı.", category: "Kalite", severity: "Orta", source: "Giriş Kalite Muayene", date: "2024-05-09", targetDate: "2024-05-24", status: "Açık", responsible: "İlker Demir", closedDate: "" },
        { id: 7, ncNo: "NC-2024-007", supplierId: 4, title: "Forklift Bakım Kartı Yetersiz", description: "Depoda aktif kullanılan forkliftlerin periyodik kontrol etiketlerinin güncel olmadığı görüldü.", category: "İSG", severity: "Orta", source: "Proses Denetimi", date: "2024-05-07", targetDate: "2024-05-22", status: "Açık", responsible: "Elif Aksoy", closedDate: "" },
        { id: 8, ncNo: "NC-2024-008", supplierId: 6, title: "Geri Kazanım Alanı Etiketleme Hatası", description: "Tehlikesiz atıkların ayrıştırıldığı konteynerlerin üzerindeki etiketlerin deforme olduğu saptandı.", category: "İSG", severity: "Düşük", source: "Sistem Denetimi", date: "2024-05-04", targetDate: "2024-05-19", status: "Açık", responsible: "Elif Aksoy", closedDate: "" },

        // 10 Düzeltici Faaliyette (CAPA) NCs
        { id: 9, ncNo: "NC-2024-009", supplierId: 4, title: "İş Güvenliği Talimatı Eksik", description: "Pres atölyesi girişinde bulunması gereken kişisel koruyucu donanım levhasının asılmadığı tespit edildi.", category: "İSG", severity: "Orta", source: "Proses Denetimi", date: "2024-05-27", targetDate: "2024-06-20", status: "Düzeltici Faaliyette", responsible: "Elif Aksoy", closedDate: "" },
        { id: 10, ncNo: "NC-2024-010", supplierId: 2, title: "Sertifika Geçerlilik Süresi Doldu", description: "Çevre Yönetim Sistemi sertifikasının geçerlilik süresinin 2 ay önce dolduğu belirlendi.", category: "Dokümantasyon", severity: "Orta", source: "Sistem Denetimi", date: "2024-05-25", targetDate: "2024-06-30", status: "Düzeltici Faaliyette", responsible: "Fatma Şahin", closedDate: "" },
        { id: 11, ncNo: "NC-2024-011", supplierId: 6, title: "Kimyasal Atık Depolama Uygunsuzluğu", description: "Atık kimyasal varillerinin sızdırmazlık paleti üzerine konulmadığı raporlandı.", category: "İSG", severity: "Yüksek", source: "Proses Denetimi", date: "2024-05-18", targetDate: "2024-06-10", status: "Düzeltici Faaliyette", responsible: "Elif Aksoy", closedDate: "" },
        { id: 12, ncNo: "NC-2024-012", supplierId: 8, title: "Lojistik Sevkiyat Hasarları", description: "Palet ambalajlama kalitesinin standartların altında kalması sonucu ürün çizilmeleri saptandı.", category: "Teslimat", severity: "Orta", source: "Giriş Kalite Muayene", date: "2024-05-02", targetDate: "2024-05-25", status: "Düzeltici Faaliyette", responsible: "Can Yılmaz", closedDate: "" },
        { id: 13, ncNo: "NC-2024-013", supplierId: 9, title: "Numune Onay Formu Bulunmuyor", description: "Gelen tekstil ürün grubu için master numune onay formunun güncel kopyası sunulamadı.", category: "Dokümantasyon", severity: "Düşük", source: "Sistem Denetimi", date: "2024-04-28", targetDate: "2024-05-18", status: "Düzeltici Faaliyette", responsible: "Fatma Şahin", closedDate: "" },
        { id: 14, ncNo: "NC-2024-014", supplierId: 3, title: "Kaynak Parametreleri Kalifikasyonu Eksik", description: "Üretimde kullanılan robotik kaynak parametrelerinin WPS onay belgesi doğrulanmadı.", category: "Kalite", severity: "Yüksek", source: "Ürün Denetimi", date: "2024-04-26", targetDate: "2024-05-15", status: "Düzeltici Faaliyette", responsible: "İlker Demir", closedDate: "" },
        { id: 15, ncNo: "NC-2024-015", supplierId: 5, title: "Kumlama Prosesi Toz Emme Arızası", description: "Kumlama kabininde yer alan toz filtrelerinin tıkalı olması sonucu toz salınımı saptandı.", category: "İSG", severity: "Yüksek", source: "Proses Denetimi", date: "2024-04-24", targetDate: "2024-05-09", status: "Düzeltici Faaliyette", responsible: "Elif Aksoy", closedDate: "" },
        { id: 16, ncNo: "NC-2024-016", supplierId: 1, title: "Profil Doğrusallık Tolerans Aşımı", description: "ABC Makine Ltd. tarafından üretilen profillerde mikron bazında doğrusallık sapması ölçüldü.", category: "Kalite", severity: "Orta", source: "Ürün Denetimi", date: "2024-04-22", targetDate: "2024-05-12", status: "Düzeltici Faaliyette", responsible: "İlker Demir", closedDate: "" },
        { id: 17, ncNo: "NC-2024-017", supplierId: 7, title: "Mastarların Kalibrasyon Doğrulaması", description: "Torkmetrenin günlük kalibrasyon doğrulama kayıt kartının boş bırakıldığı görüldü.", category: "Dokümantasyon", severity: "Orta", source: "Proses Denetimi", date: "2024-04-18", targetDate: "2024-05-03", status: "Düzeltici Faaliyette", responsible: "Can Yılmaz", closedDate: "" },
        { id: 18, ncNo: "NC-2024-018", supplierId: 2, title: "Montaj Bölümü Acil Stop Butonu", description: "Montaj bandında yer alan acil durdurma butonunun mekanik olarak takılı kaldığı görüldü.", category: "İSG", severity: "Yüksek", source: "Proses Denetimi", date: "2024-04-15", targetDate: "2024-04-30", status: "Düzeltici Faaliyette", responsible: "Elif Aksoy", closedDate: "" },

        // 6 Kapatıldı NCs
        { id: 19, ncNo: "NC-2024-019", supplierId: 5, title: "Malzeme Giriş Kontrol Gecikmesi", description: "Gelen ham maddelerin kabul kontrol süresinin 48 saati aştığı ve depoda bekletildiği gözlendi.", category: "Teslimat", severity: "Düşük", source: "Giriş Kalite Muayene", date: "2024-05-24", targetDate: "2024-06-10", status: "Kapatıldı", responsible: "Can Yılmaz", closedDate: "2024-06-02" },
        { id: 20, ncNo: "NC-2024-020", supplierId: 8, title: "Sevkiyat Etiketlerinde Hata", description: "Son 3 sevkiyatta palet etiketlerindeki barkodların okunamaması nedeniyle mal kabul aşamasında aksaklıklar yaşandı.", category: "Teslimat", severity: "Orta", source: "Giriş Kalite Muayene", date: "2024-05-12", targetDate: "2024-05-30", status: "Kapatıldı", responsible: "Ahmet Yılmaz", closedDate: "2024-05-28" },
        { id: 21, ncNo: "NC-2024-021", supplierId: 1, title: "Montaj Hattı Aydınlatma Yetersizliği", description: "Montaj hattı 3. istasyonunda ışık şiddetinin standartların (500 lux) altında kaldığı ölçüldü.", category: "İSG", severity: "Düşük", source: "Proses Denetimi", date: "2024-05-10", targetDate: "2024-05-25", status: "Kapatıldı", responsible: "Elif Aksoy", closedDate: "2024-05-22" },
        { id: 22, ncNo: "NC-2024-022", supplierId: 9, title: "Paketleme Kutularında Mukavemet Zafiyeti", description: "Gelen karton kutuların nem emmesi nedeniyle taşıma esnasında ezilmeler ve ürün hasarı oluştuğu görüldü.", category: "Kalite", severity: "Orta", source: "Ürün Denetimi", date: "2024-05-08", targetDate: "2024-05-28", status: "Kapatıldı", responsible: "Can Yılmaz", closedDate: "2024-05-26" },
        { id: 23, ncNo: "NC-2024-023", supplierId: 4, title: "Acil Çıkış Kapısı Kilitleme Problemi", description: "Depo acil çıkış kapısının önüne malzeme istiflendiği ve geçişin kısmen engellendiği tespit edildi.", category: "İSG", severity: "Yüksek", source: "Proses Denetimi", date: "2024-05-02", targetDate: "2024-05-15", status: "Kapatıldı", responsible: "Elif Aksoy", closedDate: "2024-05-12" },
        { id: 24, ncNo: "NC-2024-024", supplierId: 5, title: "Girdi Kontrol Test Raporu Eksik", description: "Çelik şaft malzemesi sevkiyatıyla birlikte gelmesi gereken akma ve mukavemet test sertifikalarının bulunmadığı görüldü.", category: "Dokümantasyon", severity: "Orta", source: "Giriş Kalite Muayene", date: "2024-04-28", targetDate: "2024-05-15", status: "Kapatıldı", responsible: "Fatma Şahin", closedDate: "2024-05-14" }
      ]
    };

    // Initialize LocalStorage Data Store
    function initDataStore() {
      if (!localStorage.getItem('supplier_audit_app_data')) {
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(MOCK_DATA));
      }
    }
    
    function getData() {
      const stored = localStorage.getItem('supplier_audit_app_data');
      if (!stored) return MOCK_DATA;
      
      try {
        const data = JSON.parse(stored);
        let migrated = false;
        
        if (data && data.suppliers && Array.isArray(data.suppliers)) {
          data.suppliers.forEach(s => {
            if (s.approvalStatus === undefined) {
              const original = MOCK_DATA.suppliers.find(m => m.id === s.id);
              s.approvalStatus = original ? original.approvalStatus : 'Onaylı';
              migrated = true;
            }
            if (s.status === undefined) {
              const original = MOCK_DATA.suppliers.find(m => m.id === s.id);
              s.status = original ? original.status : 'Aktif';
              migrated = true;
            }
          });
        }
        
        if (!data.uygunsuzluklar || !Array.isArray(data.uygunsuzluklar) || data.uygunsuzluklar.length < 20) {
          data.uygunsuzluklar = JSON.parse(JSON.stringify(MOCK_DATA.uygunsuzluklar));
          migrated = true;
        }
        
        if (migrated) {
          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        }
        return data;
      } catch (e) {
        return MOCK_DATA;
      }
    }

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
    const viewUygunsuzluklar = document.getElementById('view-uygunsuzluklar');
    const viewPlaceholder = document.getElementById('view-placeholder');
    const placeholderIcon = document.getElementById('placeholder-icon');
    const placeholderTitle = document.getElementById('placeholder-title');
    const placeholderDesc = document.getElementById('placeholder-desc');

    // Chart Handles
    let doughnutChartInstance = null;
    let lineChartInstance = null;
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
      'denetim-takvimi': { title: 'Denetim Takvimi', subtitle: 'Planlanan ve tamamlanan denetim takvim süreçleri', icon: 'calendar' },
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
      'ayarlar': { title: 'Ayarlar', subtitle: 'Kriter ağırlıkları, kullanıcı izinleri ve sistem konfigürasyonu', icon: 'settings' }
    };

    // State Router (Pure client SPA view switcher)
    function navigateToView(viewName) {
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
      if (viewDashboard) viewDashboard.classList.remove('active-view');
      if (viewTedarikciler) viewTedarikciler.classList.remove('active-view');
      if (viewOzet) viewOzet.classList.remove('active-view');
      if (viewKriter) viewKriter.classList.remove('active-view');
      if (viewKarne) viewKarne.classList.remove('active-view');
      if (viewDenetimListesi) viewDenetimListesi.classList.remove('active-view');
      if (viewDenetimPlani) viewDenetimPlani.classList.remove('active-view');
      if (viewDenetimRaporu) viewDenetimRaporu.classList.remove('active-view');
      if (viewUygunsuzluklar) viewUygunsuzluklar.classList.remove('active-view');
      if (viewPlaceholder) viewPlaceholder.classList.remove('active-view');

      // Route Dispatching
      if (viewName === 'dashboard') {
        viewDashboard.classList.add('active-view');
        pageMainTitle.textContent = viewMeta.dashboard.title;
        pageMainSubtitle.textContent = viewMeta.dashboard.subtitle;
        renderDashboardData();
      } else if (viewName === 'tedarikciler') {
        viewTedarikciler.classList.add('active-view');
        pageMainTitle.textContent = viewMeta.tedarikciler.title;
        pageMainSubtitle.textContent = viewMeta.tedarikciler.subtitle;
        renderTedarikcilerData();
      } else if (viewName === 'performans-ozeti') {
        viewOzet.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['performans-ozeti'].title;
        pageMainSubtitle.textContent = viewMeta['performans-ozeti'].subtitle;
        renderOzetData();
      } else if (viewName === 'kriter-performanslari') {
        viewKriter.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['kriter-performanslari'].title;
        pageMainSubtitle.textContent = viewMeta['kriter-performanslari'].subtitle;
        renderKriterData();
      } else if (viewName === 'tedarikci-karneleri') {
        viewKarne.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['tedarikci-karneleri'].title;
        pageMainSubtitle.textContent = viewMeta['tedarikci-karneleri'].subtitle;
        renderKarneData();
      } else if (viewName === 'denetim-listesi') {
        viewDenetimListesi.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['denetim-listesi'].title;
        pageMainSubtitle.textContent = viewMeta['denetim-listesi'].subtitle;
        renderDenetimListData();
      } else if (viewName === 'denetim-plani') {
        viewDenetimPlani.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['denetim-plani'].title;
        pageMainSubtitle.textContent = viewMeta['denetim-plani'].subtitle;
        renderDenetimPlanData();
      } else if (viewName === 'denetim-raporlari') {
        viewDenetimRaporu.classList.add('active-view');
        pageMainTitle.textContent = viewMeta['denetim-raporlari'].title;
        pageMainSubtitle.textContent = viewMeta['denetim-raporlari'].subtitle;
        renderDenetimRaporData();
      } else if (viewName === 'uygunsuzluklar' || viewName === 'duzeltici-faaliyetler') {
        if (viewUygunsuzluklar) {
          viewUygunsuzluklar.classList.add('active-view');
          if (viewName === 'duzeltici-faaliyetler') {
            pageMainTitle.textContent = viewMeta['duzeltici-faaliyetler'].title;
            pageMainSubtitle.textContent = viewMeta['duzeltici-faaliyetler'].subtitle;
            const statusFilter = document.getElementById('uyg-filter-status');
            if (statusFilter) statusFilter.value = 'Düzeltici Faaliyette';
          } else {
            pageMainTitle.textContent = viewMeta.uygunsuzluklar.title;
            pageMainSubtitle.textContent = viewMeta.uygunsuzluklar.subtitle;
          }
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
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
        if (doughnutChartInstance) doughnutChartInstance.resize();
        if (lineChartInstance) lineChartInstance.resize();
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

    // Helper: Build SVG Sparklines dynamically for the best UI aesthetics
    function generateSparkline(points, width = 70, height = 24) {
      if (!points || points.length < 2) return '';
      const min = Math.min(...points);
      const max = Math.max(...points);
      const range = max - min === 0 ? 1 : max - min;
      
      const xStep = width / (points.length - 1);
      const normalizedPoints = points.map((p, index) => {
        const x = index * xStep;
        const y = height - ((p - min) / range) * (height - 4) - 2; // Keep 2px padding
        return `${x},${y}`;
      });
      
      return `
        <svg class="sparkline-svg" viewBox="0 0 ${width} ${height}">
          <polyline points="${normalizedPoints.join(' ')}"></polyline>
          <!-- Endpoint glowing indicator -->
          <circle cx="${width}" cy="${height - ((points[points.length-1] - min) / range) * (height - 4) - 2}" r="2" fill="var(--success)"></circle>
        </svg>
      `;
    }

    // Dynamic Render of Dashboard Page Data
    function renderDashboardData() {
      const data = getData();

      // Set KPI metric values
      document.getElementById('kpi-total-suppliers').textContent = data.kpis.totalSuppliers;
      document.getElementById('kpi-active-suppliers').textContent = data.kpis.activeSuppliers;
      document.getElementById('kpi-passive-suppliers').textContent = data.kpis.passiveSuppliers;
      document.getElementById('kpi-avg-score').textContent = data.kpis.avgScore.toString().replace('.', ',');
      document.getElementById('kpi-total-audits').textContent = data.kpis.totalAudits;
      document.getElementById('kpi-planned-audits').textContent = data.kpis.plannedAudits;
      document.getElementById('kpi-completed-audits').textContent = data.kpis.completedAudits;
      document.getElementById('kpi-total-ncs').textContent = data.kpis.totalNcs;
      document.getElementById('kpi-open-ncs').textContent = data.kpis.openNcs;
      document.getElementById('kpi-closed-ncs').textContent = data.kpis.closedNcs;
      document.getElementById('kpi-delivery-rate').textContent = data.kpis.deliveryRate;

      // Render Top Suppliers Table
      const topSuppliersBody = document.getElementById('top-suppliers-tbody');
      topSuppliersBody.innerHTML = '';
      data.suppliers.forEach((s) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="td-rank">${s.rank}</td>
          <td class="td-supplier">${s.name}</td>
          <td class="td-category">${s.category}</td>
          <td class="td-score">${s.score.toString().replace('.', ',')}</td>
          <td style="text-align: center; vertical-align: middle;">
            ${generateSparkline(s.trend)}
          </td>
        `;
        topSuppliersBody.appendChild(tr);
      });

      // Render Upcoming Audits List
      const upcomingAuditsList = document.getElementById('upcoming-audits-list');
      upcomingAuditsList.innerHTML = '';
      data.audits.forEach((a) => {
        const item = document.createElement('div');
        item.className = 'audit-item';
        item.innerHTML = `
          <div class="audit-date-box">
            <span class="audit-day">${a.date}</span>
            <span class="audit-month">${a.month}</span>
          </div>
          <div class="audit-info">
            <span class="audit-supplier">${a.supplier}</span>
            <div class="audit-meta">
              <span>${a.type}</span>
              <span class="audit-bullet"></span>
              <span>Denetçi: ${a.auditor}</span>
            </div>
          </div>
          <span class="badge planned">Planlandı</span>
        `;
        upcomingAuditsList.appendChild(item);
      });

      // Render Recent Non-Conformances List
      const recentNcsList = document.getElementById('recent-ncs-list');
      recentNcsList.innerHTML = '';
      data.ncs.forEach((nc) => {
        const severityClass = nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Orta' ? 'medium' : 'low');
        const item = document.createElement('div');
        item.className = 'nc-item';
        item.innerHTML = `
          <div class="nc-content">
            <span class="nc-title">${nc.supplier} - ${nc.description}</span>
            <div class="nc-meta">
              <span>${nc.category}</span>
              <span class="audit-bullet"></span>
              <span>${nc.date}</span>
            </div>
          </div>
          <span class="badge ${severityClass}">${nc.severity}</span>
        `;
        recentNcsList.appendChild(item);
      });

      // Render Performance Criteria List (Progress Bars)
      const criteriaListContainer = document.getElementById('criteria-list-container');
      criteriaListContainer.innerHTML = '';
      data.criteria.forEach((c) => {
        const item = document.createElement('div');
        item.className = 'criteria-item';
        item.innerHTML = `
          <div class="criteria-info">
            <span class="criteria-name">${c.name}</span>
            <span class="criteria-value">${c.score.toString().replace('.', ',')}%</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: 0%; background-color: ${c.color};"></div>
          </div>
        `;
        criteriaListContainer.appendChild(item);
        
        // Trigger animation reflow to create dynamic animated progress bar entry
        setTimeout(() => {
          item.querySelector('.progress-bar-fill').style.width = `${c.score}%`;
        }, 100);
      });

      // Render Dynamic Custom Doughnut Chart Legend
      const legendContainer = document.getElementById('doughnut-legend-container');
      legendContainer.innerHTML = '';
      data.distribution.forEach((item) => {
        const legendItem = document.createElement('div');
        legendItem.className = 'doughnut-legend-item';
        legendItem.innerHTML = `
          <div class="legend-label-group">
            <div class="legend-color-dot" style="background-color: ${item.color};"></div>
            <span class="legend-label">${item.label}</span>
          </div>
          <div class="legend-values">
            <span>${item.count}</span>
            <span class="legend-percentage">(${item.percentage}%)</span>
          </div>
        `;
        legendContainer.appendChild(legendItem);
      });

      // Init ChartJS Charts
      initDoughnutChart(data.distribution, data.kpis.totalSuppliers);
      initLineTrendChart(data.trend);

      // Re-trigger Lucide Icons instantiation
      lucide.createIcons();
    }

    // Chart.js Doughnut rendering
    function initDoughnutChart(distributionData, totalCount) {
      const ctx = document.getElementById('doughnut-distribution').getContext('2d');
      
      if (doughnutChartInstance) {
        doughnutChartInstance.destroy();
      }

      const labels = distributionData.map(d => d.label);
      const dataValues = distributionData.map(d => d.count);
      const backgroundColors = distributionData.map(d => d.color);

      // Custom center text plugin for Chart.js
      const centerTextPlugin = {
        id: 'centerText',
        afterDraw(chart) {
          const { ctx, chartArea: { left, right, top, bottom, width, height } } = chart;
          ctx.save();
          
          // Render value number
          ctx.font = '700 24px "Inter", sans-serif';
          ctx.fillStyle = '#1e293b';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const centerX = left + width / 2;
          const centerY = top + height / 2;
          ctx.fillText(totalCount.toString(), centerX, centerY - 6);
          
          // Render label
          ctx.font = '500 11px "Inter", sans-serif';
          ctx.fillStyle = '#64748b';
          ctx.fillText('Tedarikçi', centerX, centerY + 14);
          ctx.restore();
        }
      };

      doughnutChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: labels,
          datasets: [{
            data: dataValues,
            backgroundColor: backgroundColors,
            borderWidth: 3,
            borderColor: '#ffffff',
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '76%',
          plugins: {
            legend: {
              display: false // We use custom high fidelity HTML legend instead
            },
            tooltip: {
              enabled: true,
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              padding: 10,
              cornerRadius: 6,
              boxWidth: 8,
              boxHeight: 8,
              boxPadding: 4,
              borderColor: '#e2e8f0',
              borderWidth: 1
            }
          }
        },
        plugins: [centerTextPlugin]
      });
    }

    // Chart.js Line Trend chart rendering
    function initLineTrendChart(trendData) {
      const ctx = document.getElementById('line-trend-chart').getContext('2d');

      if (lineChartInstance) {
        lineChartInstance.destroy();
      }

      // Create a smooth gradient fill for the premium line area
      const gradient = ctx.createLinearGradient(0, 0, 0, 220);
      gradient.addColorStop(0, 'rgba(30, 111, 253, 0.25)');
      gradient.addColorStop(1, 'rgba(30, 111, 253, 0.00)');

      lineChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
          labels: trendData.labels,
          datasets: [{
            label: 'Ortalama Performans Puanı',
            data: trendData.data,
            fill: true,
            backgroundColor: gradient,
            borderColor: '#1e6ffd',
            borderWidth: 3,
            tension: 0.4, // Smooth curved line
            pointBackgroundColor: '#1e6ffd',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointHoverBorderWidth: 3
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'bottom',
              labels: {
                boxWidth: 16,
                boxHeight: 3,
                useBorderRadius: true,
                borderRadius: 2,
                font: {
                  family: 'Inter',
                  size: 11,
                  weight: '500'
                },
                color: '#64748b'
              }
            },
            tooltip: {
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              padding: 10,
              cornerRadius: 6,
              borderColor: '#e2e8f0',
              borderWidth: 1,
              callbacks: {
                label: function(context) {
                  return ` Ortalama Puan: ${context.raw.toString().replace('.', ',')}`;
                }
              }
            }
          },
          scales: {
            y: {
              min: 0,
              max: 100,
              ticks: {
                stepSize: 20,
                color: '#94a3b8',
                font: {
                  family: 'Inter',
                  size: 11
                }
              },
              grid: {
                color: '#f1f5f9'
              },
              border: {
                dash: [4, 4],
                color: 'transparent'
              }
            },
            x: {
              ticks: {
                color: '#94a3b8',
                font: {
                  family: 'Inter',
                  size: 11
                }
              },
              grid: {
                display: false
              },
              border: {
                color: 'transparent'
              }
            }
          }
        }
      });
    }

    // ==========================================
    // Tedarikçiler Dynamic Rendering & Actions  
    // ==========================================
    let supplierCurrentPage = 1;
    let supplierLimitPerPage = 10;

    function renderTedarikcilerData() {
      const data = getData();
      
      // Update KPIs based on total store data
      const totalCount = data.suppliers.length;
      const activeCount = data.suppliers.filter(s => s.status === 'Aktif').length;
      const approvedCount = data.suppliers.filter(s => s.approvalStatus === 'Onaylı').length;
      const pendingCount = data.suppliers.filter(s => s.approvalStatus === 'Beklemede').length;
      const passiveCount = data.suppliers.filter(s => s.approvalStatus === 'Pasif').length;
      const newCount = 5; // Fixed mockup value for new suppliers
      
      document.getElementById('t-kpi-total').textContent = totalCount;
      document.getElementById('t-kpi-active').textContent = activeCount;
      document.getElementById('t-kpi-approved').textContent = approvedCount;
      document.getElementById('t-kpi-pending').textContent = pendingCount;
      document.getElementById('t-kpi-passive').textContent = passiveCount;
      document.getElementById('t-kpi-new').textContent = newCount;
      
      // Fetch filter inputs
      const searchQuery = document.getElementById('supplier-search-input').value.toLowerCase().trim();
      const selectedCategory = document.getElementById('supplier-filter-category').value;
      const selectedApproval = document.getElementById('supplier-filter-approval').value;
      const selectedStatus = document.getElementById('supplier-filter-status').value;
      const selectedScore = document.getElementById('supplier-filter-score').value;
      
      // Filter list
      let filtered = data.suppliers.filter(s => {
        // Search matches
        const matchesSearch = !searchQuery || 
          s.name.toLowerCase().includes(searchQuery) ||
          s.category.toLowerCase().includes(searchQuery) ||
          s.city.toLowerCase().includes(searchQuery);
          
        // Category matches
        const matchesCategory = selectedCategory === 'Tümü' || s.category === selectedCategory;
        
        // Approval Status matches
        const matchesApproval = selectedApproval === 'Tümü' || s.approvalStatus === selectedApproval;
        
        // Status matches
        const matchesStatus = selectedStatus === 'Tümü' || s.status === selectedStatus;
        
        // Score matches
        let matchesScore = true;
        if (selectedScore !== 'Tümü') {
          if (selectedScore === 'mükemmel') matchesScore = s.score >= 90;
          else if (selectedScore === 'iyi') matchesScore = s.score >= 75 && s.score < 90;
          else if (selectedScore === 'orta') matchesScore = s.score >= 60 && s.score < 75;
          else if (selectedScore === 'zayıf') matchesScore = s.score < 60;
        }
        
        return matchesSearch && matchesCategory && matchesApproval && matchesStatus && matchesScore;
      });
      
      // Pagination calculations
      const totalFiltered = filtered.length;
      const maxPage = Math.max(1, Math.ceil(totalFiltered / supplierLimitPerPage));
      
      if (supplierCurrentPage > maxPage) {
        supplierCurrentPage = maxPage;
      }
      
      const startIndex = (supplierCurrentPage - 1) * supplierLimitPerPage;
      const endIndex = Math.min(startIndex + supplierLimitPerPage, totalFiltered);
      const paginatedData = filtered.slice(startIndex, endIndex);
      
      // Render info text
      const infoText = totalFiltered === 0 
        ? "Sonuç bulunamadı" 
        : `${startIndex + 1} - ${endIndex} / ${totalFiltered} tedarikçi listeleniyor`;
      document.getElementById('pagination-info-text').textContent = infoText;
      
      // Render pagination buttons
      const paginationContainer = document.getElementById('pagination-buttons-container');
      paginationContainer.innerHTML = '';
      
      // Prev Button
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = `pagination-btn ${supplierCurrentPage === 1 ? 'disabled' : ''}`;
      prevBtn.innerHTML = '<i data-lucide="chevron-left" style="width: 16px; height: 16px;"></i>';
      prevBtn.addEventListener('click', () => {
        if (supplierCurrentPage > 1) {
          supplierCurrentPage--;
          renderTedarikcilerData();
        }
      });
      paginationContainer.appendChild(prevBtn);
      
      // Page pills
      for (let i = 1; i <= maxPage; i++) {
        if (maxPage > 5 && Math.abs(i - supplierCurrentPage) > 2 && i !== 1 && i !== maxPage) {
          // Add ellipses if many pages
          if (i === 2 || i === maxPage - 1) {
            const dots = document.createElement('span');
            dots.textContent = '...';
            dots.style.padding = '0 6px';
            dots.style.color = 'var(--text-muted)';
            paginationContainer.appendChild(dots);
          }
          continue;
        }
        
        const pageBtn = document.createElement('button');
        pageBtn.type = 'button';
        pageBtn.className = `pagination-btn ${i === supplierCurrentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => {
          supplierCurrentPage = i;
          renderTedarikcilerData();
        });
        paginationContainer.appendChild(pageBtn);
      }
      
      // Next Button
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = `pagination-btn ${supplierCurrentPage === maxPage ? 'disabled' : ''}`;
      nextBtn.innerHTML = '<i data-lucide="chevron-right" style="width: 16px; height: 16px;"></i>';
      nextBtn.addEventListener('click', () => {
        if (supplierCurrentPage < maxPage) {
          supplierCurrentPage++;
          renderTedarikcilerData();
        }
      });
      paginationContainer.appendChild(nextBtn);
      
      // Render Table Rows
      const tbody = document.getElementById('tedarikciler-tbody');
      tbody.innerHTML = '';
      
      if (totalFiltered === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 8px; justify-content: center;">
              <i data-lucide="search" style="width: 32px; height: 32px; color: var(--text-light);"></i>
              <span style="font-weight: 500;">Arama kriterlerine uygun tedarikçi bulunamadı.</span>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      } else {
        paginatedData.forEach(s => {
          const initials = s.name.substring(0, 2);
          const tr = document.createElement('tr');
          
          // Star ratings generator
          let starCount = 1;
          if (s.score >= 90) starCount = 5;
          else if (s.score >= 80) starCount = 4;
          else if (s.score >= 70) starCount = 3;
          else if (s.score >= 60) starCount = 2;
          
          let starsHTML = '<div class="stars-container">';
          for (let i = 1; i <= 5; i++) {
            if (i <= starCount) {
              starsHTML += '<i data-lucide="star" style="fill: #f59e0b; stroke: #f59e0b; width: 13px; height: 13px;"></i>';
            } else {
              starsHTML += '<i data-lucide="star" style="fill: #e2e8f0; stroke: #cbd5e1; width: 13px; height: 13px;"></i>';
            }
          }
          starsHTML += '</div>';
          
          // Badges classes
          let approvalBadgeClass = s.approvalStatus === 'Onaylı' ? 'active-status' : (s.approvalStatus === 'Beklemede' ? 'pending-status' : 'passive-status');
          let scoreBadgeColor = s.score >= 90 ? 'var(--success)' : (s.score >= 75 ? 'var(--primary)' : (s.score >= 60 ? 'var(--orange)' : 'var(--danger)'));
          let scoreBg = s.score >= 90 ? 'var(--success-light)' : (s.score >= 75 ? 'var(--primary-light)' : (s.score >= 60 ? 'var(--warning-light)' : 'var(--danger-light)'));
          
          tr.innerHTML = `
            <td style="padding: 12px 20px;">
              <div style="display: flex; align-items: center; gap: 12px;">
                <div class="supplier-avatar">${initials}</div>
                <div style="display: flex; flex-direction: column;">
                  <span style="font-weight: 600; color: var(--text-main); font-size: 13.5px;">${s.name}</span>
                  <span style="font-size: 11px; color: var(--text-muted);">ID: SUP-${s.id.toString().padStart(4, '0')}</span>
                </div>
              </div>
            </td>
            <td style="font-size: 13px; color: var(--text-main); font-weight: 500;">${s.category}</td>
            <td style="font-size: 13px; color: var(--text-muted);">${s.city}</td>
            <td>
              <span class="badge ${approvalBadgeClass}">${s.approvalStatus}</span>
            </td>
            <td>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="score-badge" style="background-color: ${scoreBg}; color: ${scoreBadgeColor};">${s.score.toString().replace('.', ',')}</span>
                ${starsHTML}
              </div>
            </td>
            <td style="font-size: 13px; color: var(--text-muted);">${s.lastAudit || '-'}</td>
            <td style="text-align: center;">
              <div style="display: inline-flex; align-items: center; font-size: 12px; font-weight: 600; color: ${s.status === 'Aktif' ? 'var(--success)' : 'var(--text-muted)'};">
                <span class="status-dot ${s.status === 'Aktif' ? 'active' : 'passive'}"></span>
                <span>${s.status}</span>
              </div>
            </td>
            <td>
              <div class="action-btn-group">
                <button class="table-action-btn view-details" data-id="${s.id}" title="İncele">
                  <i data-lucide="eye" style="width: 14px; height: 14px;"></i>
                </button>
                <button class="table-action-btn edit-details" data-id="${s.id}" title="Düzenle">
                  <i data-lucide="pencil" style="width: 14px; height: 14px;"></i>
                </button>
                <button class="table-action-btn delete delete-details" data-id="${s.id}" title="Sil">
                  <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
              </div>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }
      
      // Bind inline actions
      document.querySelectorAll('.delete-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = parseInt(btn.getAttribute('data-id'));
          deleteSupplier(id);
        });
      });

      document.querySelectorAll('.view-details, .edit-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = parseInt(btn.getAttribute('data-id'));
          alert(`Tedarikçi Detayları (${id}) postgresql entegrasyonu aşamasında dinamikleştirilecektir.`);
        });
      });

      lucide.createIcons();
    }

    // Delete Supplier from Store
    function deleteSupplier(id) {
      if (confirm('Bu tedarikçiyi silmek istediğinize emin misiniz?')) {
        const data = getData();
        data.suppliers = data.suppliers.filter(s => s.id !== id);
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        renderTedarikcilerData();
      }
    }

    // Setup Tedarikçiler Page Events
    function initTedarikcilerEvents() {
      // Inputs event listeners
      document.getElementById('supplier-search-input').addEventListener('input', () => {
        supplierCurrentPage = 1;
        renderTedarikcilerData();
      });
      
      const filterSelectors = [
        'supplier-filter-category',
        'supplier-filter-approval',
        'supplier-filter-status',
        'supplier-filter-score'
      ];
      
      filterSelectors.forEach(id => {
        document.getElementById(id).addEventListener('change', () => {
          supplierCurrentPage = 1;
          renderTedarikcilerData();
        });
      });
      
      // Limit selection change
      document.getElementById('pagination-limit-select').addEventListener('change', (e) => {
        supplierLimitPerPage = parseInt(e.target.value);
        supplierCurrentPage = 1;
        renderTedarikcilerData();
      });
      
      // Clear filters
      document.getElementById('supplier-clear-filters-btn').addEventListener('click', () => {
        document.getElementById('supplier-search-input').value = '';
        document.getElementById('supplier-filter-category').value = 'Tümü';
        document.getElementById('supplier-filter-approval').value = 'Tümü';
        document.getElementById('supplier-filter-status').value = 'Tümü';
        document.getElementById('supplier-filter-score').value = 'Tümü';
        supplierCurrentPage = 1;
        renderTedarikcilerData();
      });
      
      // Modal Open/Close Event Listeners
      const modal = document.getElementById('add-supplier-modal');
      const openModalBtn = document.getElementById('add-supplier-btn');
      const closeModalBtn = document.getElementById('close-modal-btn');
      const cancelModalBtn = document.getElementById('cancel-modal-btn');
      const addForm = document.getElementById('add-supplier-form');
      
      openModalBtn.addEventListener('click', () => {
        // Reset form inputs
        addForm.reset();
        // Set today's date as default for son denetim
        document.getElementById('s-audit').value = new Date().toISOString().split('T')[0];
        modal.classList.add('active');
      });
      
      function closeModal() {
        modal.classList.remove('active');
      }
      
      closeModalBtn.addEventListener('click', closeModal);
      cancelModalBtn.addEventListener('click', closeModal);
      
      // Form Submit
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('s-name').value.trim();
        const category = document.getElementById('s-category').value;
        const city = document.getElementById('s-city').value.trim();
        const approval = document.getElementById('s-approval').value;
        const score = parseFloat(document.getElementById('s-score').value) || 0;
        const status = document.getElementById('s-status').value;
        const auditVal = document.getElementById('s-audit').value;
        
        let lastAudit = '';
        if (auditVal) {
          const dateObj = new Date(auditVal);
          const day = dateObj.getDate().toString().padStart(2, '0');
          const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
          const year = dateObj.getFullYear();
          lastAudit = `${day}.${month}.${year}`;
        }
        
        const data = getData();
        const nextId = data.suppliers.length > 0 ? Math.max(...data.suppliers.map(s => s.id)) + 1 : 1;
        
        const newSupplier = {
          id: nextId,
          rank: nextId,
          name: name,
          category: category,
          city: city,
          approvalStatus: approval,
          score: score,
          trend: [score - 5, score - 2, score], // Sparkline trend mockup
          lastAudit: lastAudit,
          status: status
        };
        
        data.suppliers.unshift(newSupplier); // Insert at beginning of list
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        
        closeModal();
        renderTedarikcilerData();
      });

      // Excel export simulation
      document.getElementById('export-excel-btn').addEventListener('click', () => {
        alert('Tedarikçi listesi Excel (.xlsx) formatında başarıyla dışa aktarıldı (Simüle Edildi).');
      });
    }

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
                  label: function(context) {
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
            afterDraw: function(chart) {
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
                  label: function(context) {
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
            <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; color: var(--text-main); margin-bottom: 4px;">
              <span>${c.name}</span>
              <span style="font-weight: 700; color: ${c.color};">${c.score.toFixed(1).replace('.', ',')}%</span>
            </div>
            <div style="height: 5px; background-color: #f1f5f9; border-radius: 2.5px; overflow: hidden;">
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
            <td style="padding: 10px 8px; font-weight: 600; color: var(--text-main);">${c.name}</td>
            <td style="text-align: center; color: var(--text-muted);">${c.count}</td>
            <td style="text-align: center; font-weight: 700; color: var(--primary);">%${c.score.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center;">
              <span class="trend-pill ${pillClass}" style="font-size: 10.5px; padding: 2px 6px;">
                <i data-lucide="${icon}" style="width: 11px; height: 11px;"></i>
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
            <div style="display: flex; align-items: center; gap: 10px;">
              <span class="ranking-badge ${badgeClass}">${idx + 1}</span>
              <div style="display: flex; flex-direction: column;">
                <span style="font-weight: 600; color: var(--text-main); font-size: 12.5px;">${s.name}</span>
                <span style="font-size: 11px; color: var(--text-muted);">${s.category}</span>
              </div>
            </div>
            <span style="font-weight: 700; color: var(--success); font-size: 13px;">${s.score.toFixed(1).replace('.', ',')}</span>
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
            ? `<span class="trend-pill neutral" style="font-size: 10.5px; padding: 2px 6px;">Veri Yok</span>`
            : `<span class="trend-pill negative" style="font-size: 10.5px; padding: 2px 6px;">↓ ${s.change.replace('-', '')}</span>`;
          div.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
              <div class="ranking-badge other" style="background-color: var(--danger-light); color: var(--danger);">
                <i data-lucide="alert-triangle" style="width: 12px; height: 12px;"></i>
              </div>
              <div style="display: flex; flex-direction: column;">
                <span style="font-weight: 600; color: var(--text-main); font-size: 12.5px;">${s.name}</span>
                <span style="font-size: 11px; color: var(--text-muted);">${s.category} - Skor: ${s.score.toFixed(1).replace('.', ',')}</span>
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
            <td style="padding: 10px 8px; font-weight: 600; color: var(--text-main);">${c.name}</td>
            <td style="color: var(--text-muted);">${c.group}</td>
            <td style="text-align: center; font-weight: 500;">%${c.weight}</td>
            <td style="text-align: center; font-weight: 700; color: var(--primary);">%${c.avg.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center; color: var(--text-muted);">%${c.prev.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center;">
              <span class="trend-pill positive" style="font-size: 10px; padding: 2px 4px;">
                <i data-lucide="trending-up" style="width: 10px; height: 10px;"></i>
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
            <div style="display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 600; color: var(--text-main); margin-bottom: 2px;">
              <span>${c.name}</span>
              <span>%${c.avg.toFixed(1).replace('.', ',')}</span>
            </div>
            <div style="height: 5px; background-color: #f1f5f9; border-radius: 2.5px; overflow: hidden;">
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
              <td colspan="10" style="text-align: center; padding: 40px; color: var(--text-muted);">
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
              <td style="padding: 12px 14px; font-weight: 600; color: var(--text-main);">${m.name}</td>
              ${tdScores}
              <td style="text-align: center;">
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
          prevBtn.innerHTML = '<i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i>';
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
          nextBtn.innerHTML = '<i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>';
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
          logoEl.innerHTML = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' style='width: 100%; height: 100%;'><rect width='100' height='100' rx='6' fill='%23eff6ff'/><text x='50%' y='55%' font-family='sans-serif' font-weight='700' font-size='32' fill='%231e6ffd' text-anchor='middle' alignment-baseline='middle'>${initials}</text></svg>`;
        }
      }

      // 2. Render Header details
      document.getElementById('karne-info-category').textContent = supplier.category;
      
      const approvalBadgeEl = document.getElementById('karne-info-approval');
      const badgeClass = supplier.approvalStatus === 'Onaylı' ? 'active-status' : (supplier.approvalStatus === 'Pasif' ? 'passive-status' : 'pending-status');
      approvalBadgeEl.innerHTML = `<span class="badge ${badgeClass}" style="font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 4px;">${supplier.approvalStatus}</span>`;
      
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
                  label: function(context) {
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
            <td style="padding: 8px 6px; font-weight: 600; color: var(--text-main);">${c.name}</td>
            <td style="text-align: center; color: var(--text-muted); font-size: 11.5px;">${c.weight}</td>
            <td>
              <div style="height: 6px; background-color: #f1f5f9; border-radius: 3px; overflow: hidden; width: 100%;">
                <div style="width: ${c.score}%; height: 100%; background-color: ${c.color}; border-radius: 3px;"></div>
              </div>
            </td>
            <td style="text-align: center; font-weight: 700; color: var(--success); font-size: 12px;">${c.score.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center; font-weight: 600; color: var(--text-main);">${weighted.toFixed(1).replace('.', ',')}</td>
            <td style="text-align: center; color: var(--text-muted);">${prevScoreVal.toFixed(1).replace('.', ',')}</td>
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
          <td style="padding: 10px 6px; font-weight: 700; color: var(--text-main);">Toplam</td>
          <td style="text-align: center; font-weight: 700; color: var(--text-main);">100</td>
          <td></td>
          <td style="text-align: center; font-weight: 800; color: var(--success); font-size: 12.5px;">${supplier.score.toFixed(1).replace('.', ',')}</td>
          <td style="text-align: center; font-weight: 700; color: var(--text-main);">-</td>
          <td style="text-align: center; font-weight: 600; color: var(--text-muted);">${totalPrevScore.toFixed(1).replace('.', ',')}</td>
          <td style="text-align: center; font-weight: 700; color: var(--success); font-size: 12px;">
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
              <li><i data-lucide="check" style="width: 14px; height: 14px; color: var(--success); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> Kalite performansı hedefin üzerinde</li>
              <li><i data-lucide="check" style="width: 14px; height: 14px; color: var(--success); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> Teslimat sürekliliği yüksek</li>
              <li><i data-lucide="check" style="width: 14px; height: 14px; color: var(--success); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> Hizmet ve destek kalitesi çok iyi</li>
            `;
          }
          if (weakList) {
            weakList.innerHTML = `
              <li><i data-lucide="alert-triangle" style="width: 14px; height: 14px; color: var(--orange); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> Fiyat rekabetçiliğinde iyileştirme alanı var</li>
              <li><i data-lucide="alert-triangle" style="width: 14px; height: 14px; color: var(--orange); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> Sürdürülebilirlik performansı geliştirilebilir</li>
            `;
          }
        } else {
          const sortedSubScores = [...subScores].sort((a, b) => b.score - a.score);
          if (strongList) {
            strongList.innerHTML = '';
            sortedSubScores.slice(0, 3).forEach(s => {
              const li = document.createElement('li');
              li.innerHTML = `<i data-lucide="check" style="width: 14px; height: 14px; color: var(--success); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> ${s.name} performansı hedefin üzerinde`;
              strongList.appendChild(li);
            });
          }
          if (weakList) {
            weakList.innerHTML = '';
            sortedSubScores.slice(-2).forEach(s => {
              const li = document.createElement('li');
              li.innerHTML = `<i data-lucide="alert-triangle" style="width: 14px; height: 14px; color: var(--orange); display: inline-block; vertical-align: middle; margin-right: 6px;"></i> ${s.name} performansı geliştirilebilir`;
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
              <td style="padding: 10px 14px; font-weight: 600; color: var(--text-main);">${d.name}</td>
              <td style="color: var(--text-muted);">${d.desc}</td>
              <td style="color: var(--text-muted);">${d.method}</td>
              <td style="text-align: center; font-weight: 500;">${d.target}</td>
              <td style="text-align: center; font-weight: 600;">${d.actual}</td>
              <td style="text-align: center; font-weight: 700; color: var(--primary);">${d.score.replace('.', ',')}</td>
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

    // ==========================================
    // Denetim Listesi Dynamic Rendering & Actions
    // ==========================================
    let denetimCurrentPage = 1;
    let denetimLimit = 10;
    
    // Exact audit records database matching the screenshot
    const AUDIT_RECORDS_DB = [
      { dnmNo: "DNM-2024-032", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Mehmet Kaya", planDate: "02.05.2024", actDate: "03.05.2024", status: "Tamamlandı", ncRate: "6,4%", score: 92.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-031", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Ayşe Demir", planDate: "02.05.2024", actDate: "Devam Ediyor", status: "Devam Ediyor", ncRate: "12,0%", score: 88.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-030", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Mehmet Kaya", planDate: "08.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-029", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Ayşe Demir", planDate: "10.05.2024", actDate: "10.05.2024", status: "Tamamlandı", ncRate: "8,1%", score: 90.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-028", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Can Yılmaz", planDate: "15.05.2024", actDate: "16.05.2024", status: "Tamamlandı", ncRate: "5,3%", score: 93.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-027", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Elif Aksoy", planDate: "17.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-026", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Mehmet Kaya", planDate: "20.05.2024", actDate: "21.05.2024", status: "Tamamlandı", ncRate: "7,6%", score: 91.0, scoreColor: "var(--success)" },
      { dnmNo: "DNM-2024-025", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", typeClass: "primary-light", auditor: "Ayşe Demir", planDate: "22.05.2024", actDate: "Devam Ediyor", status: "Devam Ediyor", ncRate: "14,2%", score: 85.0, scoreColor: "var(--warning)" },
      { dnmNo: "DNM-2024-024", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Ürün Denetimi", typeClass: "info-light", auditor: "Can Yılmaz", planDate: "25.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" },
      { dnmNo: "DNM-2024-023", supplier: "PlastikForm A.Ş.", logoInitials: "PF", type: "Sistem Denetimi", typeClass: "teal-light", auditor: "Elif Aksoy", planDate: "28.05.2024", actDate: "-", status: "Planlandı", ncRate: "-", score: null, scoreColor: "var(--text-muted)" }
    ];

    function renderDenetimListData() {
      // 1. Get current filters
      const searchQuery = document.getElementById('denetim-search-input').value.toLowerCase();
      const filterStatus = document.getElementById('denetim-filter-status').value;
      const filterType = document.getElementById('denetim-filter-type').value;
      const filterAuditor = document.getElementById('denetim-filter-auditor').value;
      const filterDate = document.getElementById('denetim-filter-date').value;

      // 2. Perform Filtering
      let filtered = AUDIT_RECORDS_DB.filter(a => {
        const matchesQuery = a.dnmNo.toLowerCase().includes(searchQuery) || 
                             a.supplier.toLowerCase().includes(searchQuery) || 
                             a.auditor.toLowerCase().includes(searchQuery);
                             
        const matchesStatus = filterStatus === 'Tümü' || a.status === filterStatus;
        const matchesType = filterType === 'Tümü' || a.type === filterType;
        const matchesAuditor = filterAuditor === 'Tümü' || a.auditor === filterAuditor;
        const matchesDate = filterDate === 'Tümü' || a.planDate.includes('.' + filterDate + '.');
        
        return matchesQuery && matchesStatus && matchesType && matchesAuditor && matchesDate;
      });

      // 3. Pagination limits
      const totalFiltered = filtered.length;
      const maxPage = Math.ceil(totalFiltered / denetimLimit) || 1;
      if (denetimCurrentPage > maxPage) denetimCurrentPage = maxPage;
      
      const startIdx = (denetimCurrentPage - 1) * denetimLimit;
      const endIdx = startIdx + denetimLimit;
      const paginated = filtered.slice(startIdx, endIdx);

      // 4. Render Table Rows
      const tbody = document.getElementById('denetim-tbody');
      tbody.innerHTML = '';

      if (totalFiltered === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="10" style="text-align: center; padding: 40px; color: var(--text-muted);">
              Arama kriterlerine uyan denetim kaydı bulunamadı.
            </td>
          </tr>
        `;
      } else {
        paginated.forEach(a => {
          const tr = document.createElement('tr');
          tr.style.borderBottom = '1px solid var(--border-color)';
          tr.style.height = '52px';
          
          // Badge colors
          let badgeClass = 'badge planned';
          if (a.status === 'Tamamlandı') badgeClass = 'badge completed';
          else if (a.status === 'Devam Ediyor') badgeClass = 'badge low';

          // Score Badge
          let scoreHtml = '-';
          if (a.score) {
            const circleColor = a.score >= 90 ? 'var(--success)' : (a.score >= 70 ? 'var(--primary)' : 'var(--danger)');
            scoreHtml = `
              <span style="display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 20px; border-radius: 4px; border: 1.5px solid ${circleColor}; font-size: 11px; font-weight: 800; color: ${circleColor};">
                ${a.score.toFixed(1).replace('.', ',')}
              </span>
            `;
          }
          
          // Type Badge Colors
          let typePillStyle = 'background-color: var(--primary-light); color: var(--primary);';
          if (a.type === 'Ürün Denetimi') typePillStyle = 'background-color: var(--info-light); color: var(--info);';
          else if (a.type === 'Sistem Denetimi') typePillStyle = 'background-color: var(--teal-light); color: var(--teal);';

          // Audit type pill HTML
          const typePillHtml = `<span style="padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 600; ${typePillStyle}">${a.type}</span>`;

          // Generate dynamic SVG initials logo or ABC logo
          let logoHtml = '';
          if (a.supplier === 'ABC Makine Ltd.') {
            logoHtml = `<div style="width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; overflow: hidden; background: white; flex-shrink: 0;"><img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'>ABC</text></svg>" style="width: 100%; height: 100%; object-fit: contain;"/></div>`;
          } else {
            logoHtml = `<div style="width: 24px; height: 24px; border-radius: 50%; background: #eff6ff; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: var(--primary); flex-shrink: 0;">${a.logoInitials}</div>`;
          }

          // Auditor Initial Photo / Avatar
          const auditorInitials = a.auditor.split(' ').map(n => n[0]).join('').toUpperCase();
          const auditorHtml = `
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="width: 20px; height: 20px; border-radius: 50%; background: #cbd5e1; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: #475569; flex-shrink: 0;">${auditorInitials}</div>
              <span style="font-weight: 500;">${a.auditor}</span>
            </div>
          `;

          tr.innerHTML = `
            <td style="padding: 12px 8px; font-weight: 600; color: var(--primary);">${a.dnmNo}</td>
            <td>
              <div style="display: flex; align-items: center; gap: 8px;">
                ${logoHtml}
                <span style="font-weight: 600; color: var(--text-main);">${a.supplier}</span>
              </div>
            </td>
            <td>${typePillHtml}</td>
            <td>${auditorHtml}</td>
            <td style="text-align: center; color: var(--text-muted);">${a.planDate}</td>
            <td style="text-align: center; color: var(--text-muted); font-weight: ${a.actDate === 'Devam Ediyor' ? '600' : '400'}; color: ${a.actDate === 'Devam Ediyor' ? 'var(--primary)' : ''};">${a.actDate}</td>
            <td style="text-align: center;"><span class="${badgeClass}" style="font-size: 11px; padding: 4px 10px; border-radius: 50px;">${a.status}</span></td>
            <td style="text-align: center; font-weight: 600; color: var(--text-main);">${a.ncRate}</td>
            <td style="text-align: center;">${scoreHtml}</td>
            <td style="text-align: center;">
              <div style="display: inline-flex; align-items: center; gap: 6px;">
                <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${a.dnmNo} denetim detayı görüntüleniyor...')"><i data-lucide="eye" style="width: 14px; height: 14px;"></i></button>
                <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${a.dnmNo} raporu indiriliyor...')"><i data-lucide="download" style="width: 14px; height: 14px;"></i></button>
                <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${a.dnmNo} takvimi düzenleniyor...')"><i data-lucide="calendar" style="width: 14px; height: 14px;"></i></button>
              </div>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }

      // 5. Update pagination info
      const paginationInfo = document.getElementById('denetim-pagination-info');
      if (paginationInfo) {
        const toNum = Math.min(endIdx, totalFiltered);
        paginationInfo.textContent = totalFiltered > 0 ? `${startIdx + 1} - ${toNum} / ${totalFiltered} denetim` : '0 denetim';
      }

      // 6. Populate Pagination buttons
      const pagBtns = document.getElementById('denetim-pagination-buttons');
      if (pagBtns) {
        pagBtns.innerHTML = '';
        
        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `pagination-btn ${denetimCurrentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i>';
        prevBtn.addEventListener('click', () => {
          if (denetimCurrentPage > 1) {
            denetimCurrentPage--;
            renderDenetimListData();
          }
        });
        pagBtns.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= maxPage; i++) {
          const btn = document.createElement('button');
          btn.className = `pagination-btn ${denetimCurrentPage === i ? 'active' : ''}`;
          btn.textContent = i;
          btn.addEventListener('click', () => {
            denetimCurrentPage = i;
            renderDenetimListData();
          });
          pagBtns.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `pagination-btn ${denetimCurrentPage === maxPage ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>';
        nextBtn.addEventListener('click', () => {
          if (denetimCurrentPage < maxPage) {
            denetimCurrentPage++;
            renderDenetimListData();
          }
        });
        pagBtns.appendChild(nextBtn);
      }

      // 7. Trigger Lucide Icons instantiation
      lucide.createIcons();
    }

    function initDenetimEvents() {
      // Input event listener
      const searchInput = document.getElementById('denetim-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Selector event listeners
      const filters = [
        'denetim-filter-status',
        'denetim-filter-type',
        'denetim-filter-auditor',
        'denetim-filter-date'
      ];
      filters.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            denetimCurrentPage = 1;
            renderDenetimListData();
          });
        }
      });

      // Limit Select
      const limitSelect = document.getElementById('denetim-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          denetimLimit = parseInt(e.target.value) || 10;
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Clear Filters Button
      const clearBtn = document.getElementById('denetim-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          document.getElementById('denetim-search-input').value = '';
          document.getElementById('denetim-filter-status').value = 'Tümü';
          document.getElementById('denetim-filter-type').value = 'Tümü';
          document.getElementById('denetim-filter-auditor').value = 'Tümü';
          document.getElementById('denetim-filter-date').value = 'Tümü';
          denetimCurrentPage = 1;
          renderDenetimListData();
        });
      }

      // Add audit and export buttons triggers
      const yeniBtn = document.getElementById('btn-yeni-denetim');
      if (yeniBtn) {
        yeniBtn.addEventListener('click', () => {
          alert('Yeni Denetim Planlama sihirbazı başlatıldı (Simüle Edildi).');
        });
      }

      const exportBtn = document.getElementById('btn-denetim-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Denetim listesi raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }

      const viewAllBtn = document.getElementById('denetim-bottom-view-all');
      if (viewAllBtn) {
        viewAllBtn.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Son gerçekleştirilen tüm denetimlerin rapor detay havuzu açılıyor...');
        });
      }
    }

    // ==========================================
    // Denetim Planı Dynamic Rendering & Actions
    // ==========================================
    let planCurrentPage = 1;
    let planLimit = 8;

    // Exact audit plans database representing the exact records from your design screenshot (24 items total)
    const PLANS_DB = [
      { planNo: "PLN-2024-024", name: "2024 Yıllık Süreç Denetim Planı", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-023", name: "1. Çeyrek Ürün Denetim Planı", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Devam Ediyor", progress: 75 },
      { planNo: "PLN-2024-022", name: "2. Çeyrek Süreç Denetim Planı", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", category: "Metal", period: "Haziran 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-021", name: "Yıllık Sistem Denetim Planı", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", category: "Metal", period: "Ağustos 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-020", name: "2024 Yıllık Ürün Denetim Planı", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Ürün Denetimi", category: "Makine & Ekipman", period: "Temmuz 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-019", name: "2. Çeyrek Süreç Denetim Planı", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", category: "Metal", period: "Haziran 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-018", name: "Yıllık Tedarikçi Denetim Planı", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Sistem Denetimi", category: "Makine & Ekipman", period: "Eylül 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-017", name: "2024 Yıllık Süreç Denetim Planı", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Mayıs 2024", year: "2024", status: "Gecikmiş", progress: 20 },
      { planNo: "PLN-2024-016", name: "Saha İSG & Çevre Denetim Planı", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Sistem Denetimi", category: "Elektronik", period: "Haziran 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-015", name: "Lojistik Performans Denetimi", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Ağustos 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-014", name: "Boya Proses Yeterlilik Denetimi", supplier: "Global Metal San. A.Ş.", logoInitials: "GM", type: "Süreç Denetimi", category: "Metal", period: "Temmuz 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-013", name: "Kablo Gruplama Ürün Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-012", name: "Sac Metal Şekillendirme Denetimi", supplier: "Kalite Parça San. ve Tic. Ltd.", logoInitials: "KP", type: "Süreç Denetimi", category: "Metal", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-011", name: "Yıllık Kalibrasyon Sistem Denetimi", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Sistem Denetimi", category: "Makine & Ekipman", period: "Eylül 2024", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-010", name: "PCB Montaj Ürün Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Ürün Denetimi", category: "Elektronik", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-009", name: "Döküm Proses Denetimi", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-008", name: "Giriş Kalite Muayene Denetimi", supplier: "Mekanik Sistemler Ltd.", logoInitials: "MS", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Temmuz 2024", year: "2024", status: "Devam Ediyor", progress: 80 },
      { planNo: "PLN-2024-007", name: "Depolama Şartları Denetimi", supplier: "Lojistik Partner A.Ş.", logoInitials: "LP", type: "Süreç Denetimi", category: "Lojistik", period: "Ağustos 2024", year: "2024", status: "Devam Ediyor", progress: 50 },
      { planNo: "PLN-2024-006", name: "İkincil Parça Proses Denetimi", supplier: "Beta Elektrik San. Ltd.", logoInitials: "BE", type: "Süreç Denetimi", category: "Elektronik", period: "Haziran 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-005", name: "ISO 27001 Bilgi Güvenliği Denetimi", supplier: "Tekno Endüstri A.Ş.", logoInitials: "TE", type: "Sistem Denetimi", category: "Metal", period: "Eylül 2024", year: "2024", status: "Devam Ediyor", progress: 90 },
      { planNo: "PLN-2024-004", name: "CNC Talaşlı İmalat Denetimi", supplier: "ABC Makine Ltd.", logoInitials: "ABC", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Mayıs 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-003", name: "Plastik Enjeksiyon Proses Denetimi", supplier: "PlastikForm A.Ş.", logoInitials: "PF", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Nisan 2024", year: "2024", status: "Tamamlandı", progress: 100 },
      { planNo: "PLN-2024-002", name: "ESD Önlemleri Sistem Denetimi", supplier: "XYZ Elektronik A.Ş.", logoInitials: "XYZ", type: "Sistem Denetimi", category: "Elektronik", period: "Sonraki", year: "2024", status: "Planlandı", progress: 0 },
      { planNo: "PLN-2024-001", name: "Yıllık Tedarikçi Kalite Denetimi", supplier: "Precision Tools Ltd.", logoInitials: "PT", type: "Süreç Denetimi", category: "Makine & Ekipman", period: "Sonraki", year: "2024", status: "Gecikmiş", progress: 10 }
    ];

    function renderPlanCalendar() {
      const months = [
        { name: "Mayıs 2024", count: 0, items: [] },
        { name: "Haziran 2024", count: 0, items: [] },
        { name: "Temmuz 2024", count: 0, items: [] },
        { name: "Ağustos 2024", count: 0, items: [] },
        { name: "Eylül 2024", count: 0, items: [] },
        { name: "Sonraki Dönem", count: 0, items: [] }
      ];

      // Group all plans by period
      PLANS_DB.forEach(p => {
        let monthObj = null;
        if (p.period === "Mayıs 2024") monthObj = months[0];
        else if (p.period === "Haziran 2024") monthObj = months[1];
        else if (p.period === "Temmuz 2024") monthObj = months[2];
        else if (p.period === "Ağustos 2024") monthObj = months[3];
        else if (p.period === "Eylül 2024") monthObj = months[4];
        else monthObj = months[5];

        monthObj.count++;
        monthObj.items.push(p);
      });

      const calContainer = document.getElementById('plan-calendar-columns');
      if (!calContainer) return;
      calContainer.innerHTML = '';

      months.forEach(m => {
        const col = document.createElement('div');
        col.style.background = '#fafbfc';
        col.style.border = '1px solid var(--border-color)';
        col.style.borderRadius = 'var(--radius-lg)';
        col.style.padding = '14px';
        col.style.display = 'flex';
        col.style.flexDirection = 'column';
        col.style.gap = '10px';
        col.style.minHeight = '140px';

        col.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--border-color); padding-bottom: 8px;">
            <span style="font-size: 11.5px; font-weight: 700; color: var(--text-main);">${m.name}</span>
            <span style="font-size: 9.5px; font-weight: 600; background: #e2e8f0; color: #475569; padding: 2px 6px; border-radius: 20px;">${m.count} Plan</span>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;" class="cal-items-wrapper">
          </div>
        `;

        const wrapper = col.querySelector('.cal-items-wrapper');
        
        // Render up to 2 items
        const visibleItems = m.items.slice(0, 2);
        visibleItems.forEach(item => {
          const itemEl = document.createElement('div');
          itemEl.style.background = 'white';
          itemEl.style.border = '1px solid var(--border-color)';
          itemEl.style.borderRadius = 'var(--radius-md)';
          itemEl.style.padding = '8px 10px';
          itemEl.style.display = 'flex';
          itemEl.style.alignItems = 'center';
          itemEl.style.justifyContent = 'space-between';
          itemEl.style.boxShadow = '0 1px 2px rgba(0,0,0,0.02)';

          // Indicator color (completed = check icon in green, ongoing/planned = clock in orange)
          let indicatorIcon = 'check-circle';
          let indicatorColor = 'var(--success)';
          if (item.status === 'Planlandı' || item.status === 'Gecikmiş' || item.status === 'Devam Ediyor') {
            indicatorIcon = 'clock';
            indicatorColor = 'var(--orange)';
          }

          itemEl.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 2px; overflow: hidden; width: calc(100% - 20px);">
              <span style="font-size: 10.5px; font-weight: 700; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.supplier}</span>
              <span style="font-size: 9px; color: var(--text-muted);">${item.type}</span>
            </div>
            <i data-lucide="${indicatorIcon}" style="width: 13px; height: 13px; color: ${indicatorColor}; flex-shrink: 0;"></i>
          `;
          wrapper.appendChild(itemEl);
        });

        // Add link if there are remaining items
        if (m.items.length > 2) {
          const remainingCount = m.items.length - 2;
          const link = document.createElement('a');
          link.href = '#';
          link.style.fontSize = '10px';
          link.style.fontWeight = '600';
          link.style.color = 'var(--primary)';
          link.style.textDecoration = 'none';
          link.style.marginTop = '4px';
          link.textContent = `Diğer ${remainingCount} plan...`;
          link.addEventListener('click', (e) => {
            e.preventDefault();
            alert(`${m.name} dönemindeki tüm (${m.count}) denetim planları listeleniyor.`);
          });
          wrapper.appendChild(link);
        }

        calContainer.appendChild(col);
      });
    }

    function renderPlanCharts(filteredData) {
      // 1. Compute Plan Distribution
      let completed = 0, ongoing = 0, planned = 0, delayed = 0;
      filteredData.forEach(p => {
        if (p.status === 'Tamamlandı') completed++;
        else if (p.status === 'Devam Ediyor') ongoing++;
        else if (p.status === 'Planlandı') planned++;
        else if (p.status === 'Gecikmiş') delayed++;
      });
      const total = filteredData.length;

      // Render legend for Distribution
      const distLegend = document.getElementById('plan-distribution-legend');
      if (distLegend) {
        distLegend.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #10b981;"></span>Tamamlandı</span>
            <span style="font-weight: 700; color: var(--text-main);">${completed} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((completed/total)*100) : 0})</span></span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #3b82f6;"></span>Devam Ediyor</span>
            <span style="font-weight: 700; color: var(--text-main);">${ongoing} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((ongoing/total)*100) : 0})</span></span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #f97316;"></span>Planlandı</span>
            <span style="font-weight: 700; color: var(--text-main);">${planned} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((planned/total)*100) : 0})</span></span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #ef4444;"></span>Gecikmiş</span>
            <span style="font-weight: 700; color: var(--text-main);">${delayed} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((delayed/total)*100) : 0})</span></span>
          </div>
        `;
      }

      if (planDistributionDoughnutInstance) planDistributionDoughnutInstance.destroy();
      const distEl = document.getElementById('plan-distribution-doughnut');
      if (distEl) {
        const distCtx = distEl.getContext('2d');
        planDistributionDoughnutInstance = new Chart(distCtx, {
          type: 'doughnut',
          data: {
            labels: ['Tamamlandı', 'Devam Ediyor', 'Planlandı', 'Gecikmiş'],
            datasets: [{
              data: [completed, ongoing, planned, delayed],
              backgroundColor: ['#10b981', '#3b82f6', '#f97316', '#ef4444'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // 2. Compute Monthly Distribution
      let mMay = 0, mHaz = 0, mTem = 0, mAgu = 0, mEyl = 0, mSonraki = 0;
      filteredData.forEach(p => {
        if (p.period === 'Mayıs 2024') mMay++;
        else if (p.period === 'Haziran 2024') mHaz++;
        else if (p.period === 'Temmuz 2024') mTem++;
        else if (p.period === 'Ağustos 2024') mAgu++;
        else if (p.period === 'Eylül 2024') mEyl++;
        else mSonraki++;
      });

      if (planMonthlyBarInstance) planMonthlyBarInstance.destroy();
      const monthlyEl = document.getElementById('plan-monthly-bar');
      if (monthlyEl) {
        const monthlyCtx = monthlyEl.getContext('2d');
        planMonthlyBarInstance = new Chart(monthlyCtx, {
          type: 'bar',
          data: {
            labels: ['May 24', 'Haz 24', 'Tem 24', 'Ağu 24', 'Eyl 24', 'Sonraki'],
            datasets: [{
              data: [mMay, mHaz, mTem, mAgu, mEyl, mSonraki],
              backgroundColor: '#3b82f6',
              borderRadius: 4,
              barThickness: 16
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: {
                beginAtZero: true,
                ticks: { stepSize: 2, color: '#94a3b8', font: { size: 9 } },
                grid: { color: '#f1f5f9' },
                border: { display: false }
              },
              x: {
                ticks: { color: '#94a3b8', font: { size: 9 } },
                grid: { display: false },
                border: { display: false }
              }
            }
          }
        });
      }

      // 3. Compute Audit Type Distribution
      let tSurec = 0, tUrun = 0, tSistem = 0;
      filteredData.forEach(p => {
        if (p.type === 'Süreç Denetimi') tSurec++;
        else if (p.type === 'Ürün Denetimi') tUrun++;
        else if (p.type === 'Sistem Denetimi') tSistem++;
      });

      const typeLegend = document.getElementById('plan-type-legend');
      if (typeLegend) {
        typeLegend.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #3b82f6;"></span>Süreç Denetimi</span>
            <span style="font-weight: 700; color: var(--text-main);">${tSurec} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((tSurec/total)*100) : 0})</span></span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #10b981;"></span>Ürün Denetimi</span>
            <span style="font-weight: 700; color: var(--text-main);">${tUrun} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((tUrun/total)*100) : 0})</span></span>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="display: inline-flex; align-items: center; gap: 6px;"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: #f59e0b;"></span>Sistem Denetimi</span>
            <span style="font-weight: 700; color: var(--text-main);">${tSistem} <span style="font-weight: 500; color: var(--text-muted); font-size: 10.5px;">(%${total > 0 ? Math.round((tSistem/total)*100) : 0})</span></span>
          </div>
        `;
      }

      if (planTypeDoughnutInstance) planTypeDoughnutInstance.destroy();
      const typeEl = document.getElementById('plan-type-doughnut');
      if (typeEl) {
        const typeCtx = typeEl.getContext('2d');
        planTypeDoughnutInstance = new Chart(typeCtx, {
          type: 'doughnut',
          data: {
            labels: ['Süreç Denetimi', 'Ürün Denetimi', 'Sistem Denetimi'],
            datasets: [{
              data: [tSurec, tUrun, tSistem],
              backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }
    }

    function renderDenetimPlanData() {
      // 1. Get current filters
      const searchQuery = document.getElementById('plan-search-input').value.toLowerCase();
      const filterStatus = document.getElementById('plan-filter-status').value;
      const filterYear = document.getElementById('plan-filter-year').value;
      const filterPeriod = document.getElementById('plan-filter-period').value;
      const filterType = document.getElementById('plan-filter-type').value;
      const filterCategory = document.getElementById('plan-filter-category').value;

      // 2. Perform Filtering
      let filtered = PLANS_DB.filter(p => {
        const matchesQuery = p.planNo.toLowerCase().includes(searchQuery) || 
                             p.name.toLowerCase().includes(searchQuery) || 
                             p.supplier.toLowerCase().includes(searchQuery);
                             
        const matchesStatus = filterStatus === 'Tümü' || p.status === filterStatus;
        const matchesYear = p.year === filterYear;
        const matchesPeriod = filterPeriod === 'Tümü' || p.period === filterPeriod;
        const matchesType = filterType === 'Tümü' || p.type === filterType;
        const matchesCategory = filterCategory === 'Tümü' || p.category === filterCategory;
        
        return matchesQuery && matchesStatus && matchesYear && matchesPeriod && matchesType && matchesCategory;
      });

      // 3. Pagination limits
      const totalFiltered = filtered.length;
      const maxPage = Math.ceil(totalFiltered / planLimit) || 1;
      if (planCurrentPage > maxPage) planCurrentPage = maxPage;
      
      const startIdx = (planCurrentPage - 1) * planLimit;
      const endIdx = startIdx + planLimit;
      const paginated = filtered.slice(startIdx, endIdx);

      // 4. Render Table Rows
      const tbody = document.getElementById('plan-tbody');
      if (tbody) {
        tbody.innerHTML = '';

        if (totalFiltered === 0) {
          tbody.innerHTML = `
            <tr>
              <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">
                Arama kriterlerine uyan denetim planı bulunamadı.
              </td>
            </tr>
          `;
        } else {
          paginated.forEach(p => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border-color)';
            tr.style.height = '52px';
            
            // Badge colors
            let badgeClass = 'badge planned';
            if (p.status === 'Tamamlandı') badgeClass = 'badge completed';
            else if (p.status === 'Devam Ediyor') badgeClass = 'badge low';
            else if (p.status === 'Gecikmiş') badgeClass = 'badge passive';

            // Type Badge Colors
            let typePillStyle = 'background-color: var(--primary-light); color: var(--primary);';
            if (p.type === 'Ürün Denetimi') typePillStyle = 'background-color: var(--info-light); color: var(--info);';
            else if (p.type === 'Sistem Denetimi') typePillStyle = 'background-color: var(--teal-light); color: var(--teal);';

            const typePillHtml = `<span style="padding: 4px 10px; border-radius: 50px; font-size: 11px; font-weight: 600; ${typePillStyle}">${p.type}</span>`;

            // Generate initials logo or ABC logo
            let logoHtml = '';
            if (p.supplier === 'ABC Makine Ltd.') {
              logoHtml = `<div style="width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; overflow: hidden; background: white; flex-shrink: 0;"><img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='35' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><circle cx='65' cy='50' r='18' fill='%23ef4444' opacity='0.85'/><text x='50%' y='85%' font-family='sans-serif' font-weight='900' font-size='15' fill='%231e293b' text-anchor='middle'>ABC</text></svg>" style="width: 100%; height: 100%; object-fit: contain;"/></div>`;
            } else {
              logoHtml = `<div style="width: 24px; height: 24px; border-radius: 50%; background: #eff6ff; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: var(--primary); flex-shrink: 0;">${p.logoInitials}</div>`;
            }

            // Progress Bar color
            let progressColor = 'var(--primary)';
            if (p.status === 'Tamamlandı') progressColor = 'var(--success)';
            else if (p.status === 'Gecikmiş') progressColor = 'var(--danger)';

            tr.innerHTML = `
              <td style="padding: 12px 6px; font-weight: 600; color: var(--primary);">${p.planNo}</td>
              <td style="font-weight: 600; color: var(--text-main);">${p.name}</td>
              <td>
                <div style="display: flex; align-items: center; gap: 8px;">
                  ${logoHtml}
                  <span style="font-weight: 600; color: var(--text-main);">${p.supplier}</span>
                </div>
              </td>
              <td>${typePillHtml}</td>
              <td style="text-align: center; color: var(--text-muted);">${p.period}</td>
              <td style="text-align: center;"><span class="${badgeClass}" style="font-size: 11px; padding: 4px 10px; border-radius: 50px;">${p.status}</span></td>
              <td>
                <div style="display: flex; flex-direction: column; gap: 4px;">
                  <span style="font-size: 10.5px; font-weight: 700; color: var(--text-main);">${p.progress}%</span>
                  <div style="height: 4px; background-color: #f1f5f9; border-radius: 2px; overflow: hidden; width: 80px;">
                    <div style="width: ${p.progress}%; height: 100%; background-color: ${progressColor}; border-radius: 2px;"></div>
                  </div>
                </div>
              </td>
              <td style="text-align: center;">
                <div style="display: inline-flex; align-items: center; gap: 6px;">
                  <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${p.planNo} plan detayı görüntüleniyor...')"><i data-lucide="eye" style="width: 14px; height: 14px;"></i></button>
                  <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${p.planNo} planı düzenleniyor...')"><i data-lucide="edit-3" style="width: 14px; height: 14px;"></i></button>
                  <button class="btn" style="padding: 4px; background: transparent; border: none; color: var(--text-muted); cursor: pointer;" onclick="alert('${p.planNo} diğer işlemler...')"><i data-lucide="more-horizontal" style="width: 14px; height: 14px;"></i></button>
                </div>
              </td>
            `;
            tbody.appendChild(tr);
          });
        }
      }

      // 5. Update pagination info
      const paginationInfo = document.getElementById('plan-pagination-info');
      if (paginationInfo) {
        const toNum = Math.min(endIdx, totalFiltered);
        paginationInfo.textContent = totalFiltered > 0 ? `${startIdx + 1} - ${toNum} / ${totalFiltered} plan` : '0 plan';
      }

      // 6. Populate Pagination buttons
      const pagBtns = document.getElementById('plan-pagination-buttons');
      if (pagBtns) {
        pagBtns.innerHTML = '';
        
        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `pagination-btn ${planCurrentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i>';
        prevBtn.addEventListener('click', () => {
          if (planCurrentPage > 1) {
            planCurrentPage--;
            renderDenetimPlanData();
          }
        });
        pagBtns.appendChild(prevBtn);

        // Page Numbers
        for (let i = 1; i <= maxPage; i++) {
          const btn = document.createElement('button');
          btn.className = `pagination-btn ${planCurrentPage === i ? 'active' : ''}`;
          btn.textContent = i;
          btn.addEventListener('click', () => {
            planCurrentPage = i;
            renderDenetimPlanData();
          });
          pagBtns.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `pagination-btn ${planCurrentPage === maxPage ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>';
        nextBtn.addEventListener('click', () => {
          if (planCurrentPage < maxPage) {
            planCurrentPage++;
            renderDenetimPlanData();
          }
        });
        pagBtns.appendChild(nextBtn);
      }

      // 7. Render charts and bottom calendar
      renderPlanCharts(filtered);
      renderPlanCalendar();

      // 8. Trigger Lucide Icons instantiation
      lucide.createIcons();
    }

    function initDenetimPlanEvents() {
      // Input event listener
      const searchInput = document.getElementById('plan-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Selector event listeners
      const filters = [
        'plan-filter-status',
        'plan-filter-year',
        'plan-filter-period',
        'plan-filter-type',
        'plan-filter-category'
      ];
      filters.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            planCurrentPage = 1;
            renderDenetimPlanData();
          });
        }
      });

      // Limit Select
      const limitSelect = document.getElementById('plan-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          planLimit = parseInt(e.target.value) || 8;
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Clear Filters Button
      const clearBtn = document.getElementById('plan-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          document.getElementById('plan-search-input').value = '';
          document.getElementById('plan-filter-status').value = 'Tümü';
          document.getElementById('plan-filter-year').value = '2024';
          document.getElementById('plan-filter-period').value = 'Tümü';
          document.getElementById('plan-filter-type').value = 'Tümü';
          document.getElementById('plan-filter-category').value = 'Tümü';
          planCurrentPage = 1;
          renderDenetimPlanData();
        });
      }

      // Add buttons triggers
      const yeniBtn = document.getElementById('btn-yeni-denetim-plani');
      if (yeniBtn) {
        yeniBtn.addEventListener('click', () => {
          alert('Yeni Denetim Planı sihirbazı başlatıldı (Simüle Edildi).');
        });
      }

      const exportBtn = document.getElementById('btn-denetim-plani-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Denetim plan raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }
    }

    // Render and manage charts inside Denetim Raporu Page
    function renderDenetimRaporData() {
      // Initialize Overall Score Gauge Chart
      if (raporGaugeChartInstance) {
        raporGaugeChartInstance.destroy();
      }
      
      const gaugeCtx = document.getElementById('rapor-gauge-canvas');
      if (gaugeCtx) {
        raporGaugeChartInstance = new Chart(gaugeCtx.getContext('2d'), {
          type: 'doughnut',
          data: {
            datasets: [{
              data: [92, 8],
              backgroundColor: ['#10b981', '#f1f5f9'],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '80%',
            rotation: 0,
            circumference: 360,
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false }
            }
          }
        });
      }

      // Initialize Non-conformance distribution doughnut
      if (raporNcDoughnutInstance) {
        raporNcDoughnutInstance.destroy();
      }
      
      const ncCtx = document.getElementById('rapor-nc-doughnut');
      if (ncCtx) {
        raporNcDoughnutInstance = new Chart(ncCtx.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Major', 'Minör', 'Gözlem'],
            datasets: [{
              data: [1, 3, 2],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // Refresh lucide icons
      lucide.createIcons();
    }

    function initDenetimRaporEvents() {
      // Navigation sub-tabs interactivity or helper routines can be attached here
    }

    // --- UYGUNSUZLUKLAR (NC) CONTROLLER & ENGINE ---
    let uygCurrentPage = 1;
    let uygLimit = 6;

    function renderUygunsuzluklarData() {
      const data = getData();
      const ncsList = data.uygunsuzluklar || [];
      const suppliers = data.suppliers || [];

      // 1. Populate Supplier Selects if empty
      const filterSupplierSelect = document.getElementById('uyg-filter-supplier');
      const modalSupplierSelect = document.getElementById('modal-uyg-supplier');
      
      if (filterSupplierSelect && filterSupplierSelect.options.length <= 1) {
        suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.name;
          opt.textContent = s.name;
          filterSupplierSelect.appendChild(opt);
        });
      }
      
      if (modalSupplierSelect && modalSupplierSelect.options.length === 0) {
        suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = s.name;
          modalSupplierSelect.appendChild(opt);
        });
      }

      // 2. Read Filters
      const searchVal = (document.getElementById('uyg-filter-search')?.value || '').trim().toLowerCase();
      const statusVal = document.getElementById('uyg-filter-status')?.value || 'Tümü';
      const severityVal = document.getElementById('uyg-filter-severity')?.value || 'Tümü';
      const categoryVal = document.getElementById('uyg-filter-category')?.value || 'Tümü';
      const supplierVal = document.getElementById('uyg-filter-supplier')?.value || 'Tümü';
      const sourceVal = document.getElementById('uyg-filter-source')?.value || 'Tümü';

      // 3. Apply Filtering
      const filtered = ncsList.filter(nc => {
        const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || '';
        
        // Search filter
        if (searchVal) {
          const inNo = nc.ncNo.toLowerCase().includes(searchVal);
          const inTitle = nc.title.toLowerCase().includes(searchVal);
          const inDesc = nc.description.toLowerCase().includes(searchVal);
          const inSupp = supplierName.toLowerCase().includes(searchVal);
          if (!inNo && !inTitle && !inDesc && !inSupp) return false;
        }

        // Status filter
        if (statusVal !== 'Tümü' && nc.status !== statusVal) return false;

        // Severity filter
        if (severityVal !== 'Tümü') {
          if (severityVal === 'Yüksek' && nc.severity !== 'Yüksek') return false;
          if (severityVal === 'Orta' && nc.severity !== 'Orta') return false;
          if (severityVal === 'Düşük' && nc.severity !== 'Düşük') return false;
        }

        // Category filter
        if (categoryVal !== 'Tümü' && nc.category !== categoryVal) return false;

        // Supplier filter
        if (supplierVal !== 'Tümü' && supplierName !== supplierVal) return false;

        // Source filter
        if (sourceVal !== 'Tümü' && nc.source !== sourceVal) return false;

        return true;
      });

      // 4. Update KPI Metrics
      const totalCount = filtered.length;
      const openCount = filtered.filter(x => x.status === 'Açık').length;
      const ongoingCount = filtered.filter(x => x.status === 'Düzeltici Faaliyette').length;
      const closedCount = filtered.filter(x => x.status === 'Kapatıldı').length;

      // Calculate Average Closure Time
      let avgTimeStr = '14.2 Gün';
      const closedNcs = filtered.filter(x => x.status === 'Kapatıldı' && x.closedDate && x.date);
      if (closedNcs.length > 0) {
        let totalDays = 0;
        closedNcs.forEach(x => {
          const d1 = new Date(x.date);
          const d2 = new Date(x.closedDate);
          const diffTime = Math.abs(d2 - d1);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          totalDays += diffDays;
        });
        avgTimeStr = `${(totalDays / closedNcs.length).toFixed(1)} Gün`;
      }

      document.getElementById('uyg-kpi-total').textContent = totalCount;
      document.getElementById('uyg-kpi-open').textContent = openCount;
      document.getElementById('uyg-kpi-ongoing').textContent = ongoingCount;
      document.getElementById('uyg-kpi-closed').textContent = closedCount;
      document.getElementById('uyg-kpi-avg-time').textContent = avgTimeStr;

      // Update Bottom summary counters
      document.getElementById('summary-opened').textContent = `${filtered.filter(x => {
        const d = new Date(x.date);
        return d.getMonth() === 4; // May
      }).length} NC`;
      document.getElementById('summary-closed').textContent = `${closedNcs.length} NC`;
      document.getElementById('summary-avg-time').textContent = avgTimeStr;
      
      // Calculate delayeds
      const today = new Date();
      const delayedCount = filtered.filter(x => {
        if (x.status === 'Kapatıldı') return false;
        const target = new Date(x.targetDate);
        return target < today;
      }).length;
      document.getElementById('summary-overdue').textContent = `${delayedCount} NC`;

      // 5. Pagination Logic
      const totalPages = Math.max(1, Math.ceil(totalCount / uygLimit));
      if (uygCurrentPage > totalPages) uygCurrentPage = totalPages;

      const startIndex = (uygCurrentPage - 1) * uygLimit;
      const paginated = filtered.slice(startIndex, startIndex + uygLimit);

      // Render Pagination Footer
      const infoSpan = document.getElementById('uyg-pagination-info');
      if (infoSpan) {
        infoSpan.textContent = totalCount > 0 
          ? `Toplam ${totalCount} kayıttan ${startIndex + 1} - ${Math.min(startIndex + uygLimit, totalCount)} arası gösteriliyor`
          : 'Kayıt bulunamadı';
      }

      const pagContainer = document.getElementById('uyg-pagination-buttons');
      if (pagContainer) {
        pagContainer.innerHTML = '';
        
        // Prev button
        const prevBtn = document.createElement('button');
        prevBtn.className = `btn btn-secondary`;
        prevBtn.style.padding = '4px 8px';
        prevBtn.style.minWidth = 'auto';
        prevBtn.innerHTML = '<i data-lucide="chevron-left" style="width: 14px; height: 14px;"></i>';
        prevBtn.disabled = uygCurrentPage === 1;
        prevBtn.addEventListener('click', () => {
          if (uygCurrentPage > 1) {
            uygCurrentPage--;
            renderUygunsuzluklarData();
          }
        });
        pagContainer.appendChild(prevBtn);

        // Numeric buttons
        for (let i = 1; i <= totalPages; i++) {
          const btn = document.createElement('button');
          btn.className = `btn ${i === uygCurrentPage ? 'btn-primary' : 'btn-secondary'}`;
          btn.style.padding = '4px 10px';
          btn.style.minWidth = '30px';
          btn.textContent = i;
          btn.addEventListener('click', () => {
            uygCurrentPage = i;
            renderUygunsuzluklarData();
          });
          pagContainer.appendChild(btn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = `btn btn-secondary`;
        nextBtn.style.padding = '4px 8px';
        nextBtn.style.minWidth = 'auto';
        nextBtn.innerHTML = '<i data-lucide="chevron-right" style="width: 14px; height: 14px;"></i>';
        nextBtn.disabled = uygCurrentPage === totalPages;
        nextBtn.addEventListener('click', () => {
          if (uygCurrentPage < totalPages) {
            uygCurrentPage++;
            renderUygunsuzluklarData();
          }
        });
        pagContainer.appendChild(nextBtn);
      }

      // 6. Draw Table Rows
      const tbody = document.getElementById('uyg-tbody');
      tbody.innerHTML = '';

      paginated.forEach(nc => {
        const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || 'Bilinmeyen Tedarikçi';
        
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid var(--border-color)';
        tr.style.height = '48px';
        tr.style.transition = 'background-color 0.2s';
        tr.onmouseover = () => tr.style.backgroundColor = '#f8fafc';
        tr.onmouseout = () => tr.style.backgroundColor = 'transparent';

        // Badge styling mapping
        const severityClass = nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Orta' ? 'medium' : 'low');
        const severityLabel = nc.severity === 'Yüksek' ? 'Major' : (nc.severity === 'Orta' ? 'Minör' : 'Gözlem');
        
        let statusBadgeClass = 'planned';
        if (nc.status === 'Açık') statusBadgeClass = 'high';
        else if (nc.status === 'Düzeltici Faaliyette') statusBadgeClass = 'medium';
        else if (nc.status === 'Kapatıldı') statusBadgeClass = 'success';

        // Date formatter helpers
        const formatDate = (str) => {
          if (!str) return '-';
          const parts = str.split('-');
          if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
          return str;
        };

        tr.innerHTML = `
          <td style="padding: 10px 8px; font-weight: 700; color: var(--primary);">${nc.ncNo}</td>
          <td style="padding: 10px 8px; font-weight: 600; color: var(--text-main); max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${nc.title}\n\n${nc.description}">${nc.title}</td>
          <td style="padding: 10px 8px; color: var(--text-main); font-weight: 500;">${supplierName}</td>
          <td style="padding: 10px 8px; color: var(--text-muted);">${nc.category}</td>
          <td style="padding: 10px 8px; text-align: center;">
            <span class="badge ${severityClass}" style="font-size: 10.5px; padding: 2px 8px; font-weight: 700; width: 65px; display: inline-block;">${severityLabel}</span>
          </td>
          <td style="padding: 10px 8px; color: var(--text-muted); font-size: 11.5px;">${nc.source}</td>
          <td style="padding: 10px 8px; text-align: center; color: var(--text-muted);">${formatDate(nc.date)}</td>
          <td style="padding: 10px 8px; text-align: center; color: var(--text-muted); font-weight: 500;">${formatDate(nc.targetDate)}</td>
          <td style="padding: 10px 8px; text-align: center;">
            <span class="badge ${statusBadgeClass}" style="font-size: 10.5px; padding: 2px 8px; font-weight: 700;">${nc.status}</span>
          </td>
          <td style="padding: 10px 8px; color: var(--text-main); font-weight: 500;">${nc.responsible}</td>
          <td style="padding: 10px 8px; text-align: center;">
            <button type="button" class="btn btn-secondary delete-nc-btn" data-id="${nc.id}" style="padding: 4px; min-width: auto; background: transparent; border: none; color: var(--danger); cursor: pointer;" title="Sil">
              <i data-lucide="trash-2" style="width: 15px; height: 15px;"></i>
            </button>
          </td>
        `;

        // Bind delete action
        tr.querySelector('.delete-nc-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          const targetId = parseInt(e.currentTarget.getAttribute('data-id'));
          if (confirm(`${nc.ncNo} referanslı uygunsuzluk kaydını kalıcı olarak silmek istediğinize emin misiniz?`)) {
            const currentStore = getData();
            currentStore.uygunsuzluklar = currentStore.uygunsuzluklar.filter(x => x.id !== targetId);
            localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
            renderUygunsuzluklarData();
          }
        });

        tbody.appendChild(tr);
      });

      // 7. Render Activity Feed (Recent 4 Items)
      const feedContainer = document.getElementById('uyg-activity-feed');
      if (feedContainer) {
        feedContainer.innerHTML = '';
        const sorted = [...ncsList].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 4);
        
        sorted.forEach(nc => {
          const supplierName = suppliers.find(s => s.id === nc.supplierId)?.name || 'Bilinmeyen Tedarikçi';
          const severityClass = nc.severity === 'Yüksek' ? 'high' : (nc.severity === 'Orta' ? 'medium' : 'low');
          const severityLabel = nc.severity === 'Yüksek' ? 'Major' : (nc.severity === 'Orta' ? 'Minör' : 'Gözlem');
          
          const item = document.createElement('div');
          item.className = 'nc-item';
          item.style.padding = '8px 12px';
          item.style.border = '1px solid var(--border-color)';
          item.style.borderRadius = 'var(--radius-md)';
          item.style.backgroundColor = '#f8fafc';
          item.style.display = 'flex';
          item.style.justifyContent = 'space-between';
          item.style.alignItems = 'center';
          item.style.gap = '8px';

          item.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0;">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${supplierName} - ${nc.title}</span>
              <div style="display: flex; align-items: center; gap: 6px; font-size: 10px; color: var(--text-muted);">
                <span>${nc.category}</span>
                <span style="width: 3px; height: 3px; border-radius: 50%; background-color: var(--text-muted);"></span>
                <span>${nc.ncNo}</span>
                <span style="width: 3px; height: 3px; border-radius: 50%; background-color: var(--text-muted);"></span>
                <span>${nc.date.split('-').reverse().join('.')}</span>
              </div>
            </div>
            <span class="badge ${severityClass}" style="font-size: 9.5px; padding: 2px 6px; font-weight: 700;">${severityLabel}</span>
          `;
          feedContainer.appendChild(item);
        });
      }

      // 8. Render Dynamic Charts
      renderUygunsuzluklarCharts(filtered);

      // 9. Re-instantiate Lucide Icons
      lucide.createIcons();
    }

    function renderUygunsuzluklarCharts(filteredData) {
      // -- Chart 1: Category Distribution --
      let catCounts = { 'Kalite': 0, 'İSG': 0, 'Dokümantasyon': 0, 'Teslimat': 0 };
      filteredData.forEach(nc => {
        if (catCounts[nc.category] !== undefined) catCounts[nc.category]++;
      });
      const catTotal = Object.values(catCounts).reduce((a,b) => a+b, 0);

      // Render legend for categories
      const catLegend = document.getElementById('uyg-type-legend-container');
      if (catLegend) {
        catLegend.innerHTML = Object.entries(catCounts).map(([label, count]) => {
          const color = label === 'Kalite' ? '#1e6ffd' : (label === 'İSG' ? '#ef4444' : (label === 'Dokümantasyon' ? '#f59e0b' : '#10b981'));
          const pct = catTotal > 0 ? Math.round((count/catTotal)*100) : 0;
          return `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
              <span style="display: inline-flex; align-items: center; gap: 6px; font-weight: 500; color: var(--text-muted);"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${label}</span>
              <span style="font-weight: 700; color: var(--text-main);">${count} <span style="font-weight: 500; color: var(--text-muted); font-size: 10px;">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygTypeDoughnutInstance) uygTypeDoughnutInstance.destroy();
      const catEl = document.getElementById('uyg-type-doughnut');
      if (catEl) {
        uygTypeDoughnutInstance = new Chart(catEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: Object.keys(catCounts),
            datasets: [{
              data: Object.values(catCounts),
              backgroundColor: ['#1e6ffd', '#ef4444', '#f59e0b', '#10b981'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // -- Chart 2: Severity Distribution --
      let sevCounts = { 'Yüksek': 0, 'Orta': 0, 'Düşük': 0 };
      filteredData.forEach(nc => {
        if (sevCounts[nc.severity] !== undefined) sevCounts[nc.severity]++;
      });
      const sevTotal = Object.values(sevCounts).reduce((a,b) => a+b, 0);

      // Render legend for severity
      const sevLegend = document.getElementById('uyg-severity-legend-container');
      if (sevLegend) {
        sevLegend.innerHTML = Object.entries(sevCounts).map(([label, count]) => {
          const color = label === 'Yüksek' ? '#ef4444' : (label === 'Orta' ? '#f59e0b' : '#3b82f6');
          const displayLabel = label === 'Yüksek' ? 'Major' : (label === 'Orta' ? 'Minör' : 'Gözlem');
          const pct = sevTotal > 0 ? Math.round((count/sevTotal)*100) : 0;
          return `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
              <span style="display: inline-flex; align-items: center; gap: 6px; font-weight: 500; color: var(--text-muted);"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${displayLabel}</span>
              <span style="font-weight: 700; color: var(--text-main);">${count} <span style="font-weight: 500; color: var(--text-muted); font-size: 10px;">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygSeverityDoughnutInstance) uygSeverityDoughnutInstance.destroy();
      const sevEl = document.getElementById('uyg-severity-doughnut');
      if (sevEl) {
        uygSeverityDoughnutInstance = new Chart(sevEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: ['Major (Yüksek)', 'Minör (Orta)', 'Gözlem (Düşük)'],
            datasets: [{
              data: [sevCounts['Yüksek'], sevCounts['Orta'], sevCounts['Düşük']],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }

      // -- Chart 3: Status Distribution --
      let statCounts = { 'Açık': 0, 'Düzeltici Faaliyette': 0, 'Kapatıldı': 0 };
      filteredData.forEach(nc => {
        if (statCounts[nc.status] !== undefined) statCounts[nc.status]++;
      });
      const statTotal = Object.values(statCounts).reduce((a,b) => a+b, 0);

      // Render legend for status
      const statLegend = document.getElementById('uyg-status-legend-container');
      if (statLegend) {
        statLegend.innerHTML = Object.entries(statCounts).map(([label, count]) => {
          const color = label === 'Açık' ? '#ef4444' : (label === 'Düzeltici Faaliyette' ? '#f97316' : '#10b981');
          const pct = statTotal > 0 ? Math.round((count/statTotal)*100) : 0;
          return `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2px;">
              <span style="display: inline-flex; align-items: center; gap: 6px; font-weight: 500; color: var(--text-muted);"><span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${color};"></span>${label}</span>
              <span style="font-weight: 700; color: var(--text-main);">${count} <span style="font-weight: 500; color: var(--text-muted); font-size: 10px;">(%${pct})</span></span>
            </div>
          `;
        }).join('');
      }

      if (uygStatusDoughnutInstance) uygStatusDoughnutInstance.destroy();
      const statEl = document.getElementById('uyg-status-doughnut');
      if (statEl) {
        uygStatusDoughnutInstance = new Chart(statEl.getContext('2d'), {
          type: 'doughnut',
          data: {
            labels: Object.keys(statCounts),
            datasets: [{
              data: Object.values(statCounts),
              backgroundColor: ['#ef4444', '#f97316', '#10b981'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
              legend: { display: false },
              tooltip: { enabled: true }
            }
          }
        });
      }
    }

    function initUygunsuzluklarEvents() {
      // 1. Selector Change Listeners
      const filterIds = [
        'uyg-filter-status',
        'uyg-filter-severity',
        'uyg-filter-category',
        'uyg-filter-supplier',
        'uyg-filter-source'
      ];
      filterIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            uygCurrentPage = 1;
            renderUygunsuzluklarData();
          });
        }
      });

      // 2. Search Box keyup event
      const searchBox = document.getElementById('uyg-filter-search');
      if (searchBox) {
        searchBox.addEventListener('input', () => {
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 3. Satır Limiti selector
      const limitSelect = document.getElementById('uyg-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', (e) => {
          uygLimit = parseInt(e.target.value) || 6;
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 4. Clear Filters Button
      const clearBtn = document.getElementById('btn-uyg-clear-filters');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          if (document.getElementById('uyg-filter-search')) document.getElementById('uyg-filter-search').value = '';
          if (document.getElementById('uyg-filter-status')) document.getElementById('uyg-filter-status').value = 'Tümü';
          if (document.getElementById('uyg-filter-severity')) document.getElementById('uyg-filter-severity').value = 'Tümü';
          if (document.getElementById('uyg-filter-category')) document.getElementById('uyg-filter-category').value = 'Tümü';
          if (document.getElementById('uyg-filter-supplier')) document.getElementById('uyg-filter-supplier').value = 'Tümü';
          if (document.getElementById('uyg-filter-source')) document.getElementById('uyg-filter-source').value = 'Tümü';
          uygCurrentPage = 1;
          renderUygunsuzluklarData();
        });
      }

      // 5. Excel Export simulation
      const exportBtn = document.getElementById('btn-uyg-export');
      if (exportBtn) {
        exportBtn.addEventListener('click', () => {
          alert('Uygunsuzluk ve Düzeltici Aksiyon Takip Raporu Excel formatında dışa aktarıldı (Simüle Edildi).');
        });
      }

      // 6. Creation Modal Opening and Closing
      const modal = document.getElementById('add-uygunsuzluk-modal');
      const openModalBtn = document.getElementById('btn-yeni-uygunsuzluk');
      const closeModalBtn = document.getElementById('close-uyg-modal-btn');
      const cancelModalBtn = document.getElementById('cancel-uyg-modal-btn');
      const addForm = document.getElementById('add-uygunsuzluk-form');

      const openModal = () => {
        if (!modal) return;
        
        // Auto-set date fields to reasonable values
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        
        const targetDate = new Date();
        targetDate.setDate(today.getDate() + 15);
        const tyyyy = targetDate.getFullYear();
        const tmm = String(targetDate.getMonth() + 1).padStart(2, '0');
        const tdd = String(targetDate.getDate()).padStart(2, '0');

        if (document.getElementById('modal-uyg-date')) {
          document.getElementById('modal-uyg-date').value = `${yyyy}-${mm}-${dd}`;
        }
        if (document.getElementById('modal-uyg-target')) {
          document.getElementById('modal-uyg-target').value = `${tyyyy}-${tmm}-${tdd}`;
        }

        modal.style.opacity = '1';
        modal.style.pointerEvents = 'auto';
        modal.querySelector('.modal-card').style.transform = 'translateY(0)';
      };

      const closeModal = () => {
        if (!modal) return;
        modal.style.opacity = '0';
        modal.style.pointerEvents = 'none';
        modal.querySelector('.modal-card').style.transform = 'translateY(-20px)';
        if (addForm) addForm.reset();
      };

      if (openModalBtn) openModalBtn.addEventListener('click', openModal);
      if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
      if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);
      
      // Close modal on overlay click
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal();
        });
      }

      // Form submission
      if (addForm) {
        addForm.addEventListener('submit', (e) => {
          e.preventDefault();

          const supplierId = parseInt(document.getElementById('modal-uyg-supplier').value);
          const category = document.getElementById('modal-uyg-category').value;
          const description = document.getElementById('modal-uyg-description').value;
          const severity = document.getElementById('modal-uyg-severity').value;
          const source = document.getElementById('modal-uyg-source').value;
          const date = document.getElementById('modal-uyg-date').value;
          const targetDate = document.getElementById('modal-uyg-target').value;
          const responsible = document.getElementById('modal-uyg-responsible').value;
          const status = document.getElementById('modal-uyg-status').value;

          // Simple Title deduction
          const title = description.length > 30 ? description.substring(0, 30) + '...' : description;

          const currentStore = getData();
          const ncsList = currentStore.uygunsuzluklar || [];

          // Generate NC Serial Number
          const maxId = ncsList.reduce((max, x) => x.id > max ? x.id : max, 0);
          const nextId = maxId + 1;
          const serialStr = String(nextId).padStart(3, '0');
          const ncNo = `NC-2024-${serialStr}`;

          const newNc = {
            id: nextId,
            ncNo: ncNo,
            supplierId: supplierId,
            title: title,
            description: description,
            category: category,
            severity: severity,
            source: source,
            date: date,
            targetDate: targetDate,
            status: status,
            responsible: responsible,
            closedDate: status === 'Kapatıldı' ? date : ""
          };

          ncsList.push(newNc);
          currentStore.uygunsuzluklar = ncsList;
          
          localStorage.setItem('supplier_audit_app_data', JSON.stringify(currentStore));
          closeModal();
          
          // Re-render
          renderUygunsuzluklarData();
          
          alert(`${ncNo} numaralı yeni uygunsuzluk kaydı başarıyla oluşturuldu.`);
        });
      }
    }

    // App Initialization Core
    window.addEventListener('DOMContentLoaded', () => {
      initDataStore();
      renderDashboardData();
      initTedarikcilerEvents();
      initOzetEvents();
      initKriterEvents();
      initKarneEvents();
      initDenetimEvents();
      initDenetimPlanEvents();
      initDenetimRaporEvents();
      initUygunsuzluklarEvents();
    });
  