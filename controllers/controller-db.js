// ==========================================================================
// DATABASE & REALTIME SYNC CONTROLLER (Centralized Data Layer)
// ==========================================================================

// Supabase Global Config & Client
    const SUPABASE_URL = "https://ilgedbwdxpsmfgufjdfv.supabase.co";
    const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlsZ2VkYndkeHBzbWZndWZqZGZ2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3OTYyNjUzMCwiZXhwIjoyMDk1MjAyNTMwfQ.IWV-xCyE0_YskJgksLAzJhh5NyRA-X52GyMBk55b9bc";
    let ACTIVE_COMPANY_ID = localStorage.getItem('supplier_audit_active_company_id') || "11111111-1111-1111-1111-111111111111"; // Tenant ID, reassignable on switcher

    // Use a unique variable name to prevent conflict with global window.supabase exported by the CDN
    const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

    // Track recently written entities locally to prevent infinite realtime update sync loops
    const recentlyWrittenIds = new Set();

    const originalRpc = supabaseClient.rpc;
    supabaseClient.rpc = function(fnName, params, ...args) {
      if (fnName === 'supplier_audit_save_entity' && params && params.p_id) {
        recentlyWrittenIds.add(params.p_id);
        // Clear after 10 seconds to allow future external updates
        setTimeout(() => recentlyWrittenIds.delete(params.p_id), 10000);
      }
      const promise = originalRpc.call(supabaseClient, fnName, params, ...args);
      return promise.then(result => {
        if (result && result.error) {
          console.error(`Supabase RPC "${fnName}" failed:`, result.error, "for params:", params);
        }
        return result;
      });
    };

    // Inject CSS for SaaS Tenant Switcher
    (function() {
      const switcherStyle = document.createElement('style');
      switcherStyle.innerHTML = `
        .saas-tenant-switcher-card {
          margin: 12px 16px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          position: relative;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 100;
        }
        .saas-tenant-switcher-card:hover {
          background: rgba(255, 255, 255, 0.06);
          border-color: rgba(255, 255, 255, 0.1);
        }
        .saas-tenant-avatar {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: linear-gradient(135deg, #1e6ffd, #3b82f6);
          color: #fff;
          font-weight: 700;
          font-size: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 2px 4px rgba(0,0,0,0.15);
          transition: all 0.3s ease;
        }
        .saas-tenant-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          overflow: hidden;
          text-align: left;
        }
        .saas-tenant-name {
          font-size: 12.5px;
          font-weight: 600;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .saas-tenant-role {
          font-size: 10.5px;
          color: #94a3b8;
          font-weight: 400;
        }
        .saas-tenant-dropdown {
          position: absolute;
          top: 108%;
          left: 0;
          width: 100%;
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-md);
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.5), 0 8px 10px -6px rgba(0,0,0,0.5);
          z-index: 999999;
          display: none;
          flex-direction: column;
          padding: 6px;
          animation: saas-dropdown-fade 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .saas-tenant-dropdown-header {
          font-size: 9.5px;
          font-weight: 700;
          text-transform: uppercase;
          color: #64748b;
          padding: 8px 10px 4px 10px;
          letter-spacing: 0.5px;
          text-align: left;
        }
        .saas-tenant-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: var(--radius-sm);
          color: #e2e8f0;
          font-size: 12px;
          font-weight: 500;
          transition: all 0.15s ease;
          text-align: left;
        }
        .saas-tenant-item:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
        }
        .saas-tenant-item.active {
          background: rgba(30, 111, 253, 0.15);
          color: #60a5fa;
        }
        .saas-tenant-check {
          width: 14px;
          height: 14px;
          margin-left: auto;
          color: #60a5fa;
        }
        @keyframes saas-dropdown-fade {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `;
      document.head.appendChild(switcherStyle);
    })();

    // Dynamic relational mapping for multi-row partitioning
    const RELATIONS = {
      suppliers: "supplier",
      audits: "audit",
      uygunsuzluklar: "uygunsuzluk",
      duzelticiFaaliyetler: "duzeltici",
      riskDegerlendirmeleri: "risk",
      messages: "message",
      systemNotifications: "notification",
      reports: "report",
      schedules: "schedule",
      documents: "document",
      recentDocuments: "recent_document",
      // settingsLogs: "settings_log", // Managed via dedicated supplier_audit_app_log table
      settings: "settings",
      defProducts: "def_products",
      defCategories: "def_categories",
      defApprovalStatuses: "def_approval_statuses",
      defStatuses: "def_statuses",
      defCities: "def_cities",
      defContactLanguages: "def_contact_languages",
      defContactPreferences: "def_contact_preferences",
      defEvalFrequencies: "def_eval_frequencies",
      defPerformanceScores: "def_performance_scores",
      defWizardCategories: "def_wizard_categories",
      defEvaluationScopes: "def_evaluation_scopes",
      defAuditTemplates: "def_audit_templates",
      defAuditTypes: "def_audit_types",
      defAuditStatuses: "def_audit_statuses",
      defNcStatuses: "def_nc_statuses",
      defSeverityLevels: "def_severity_levels",
      defNcCategories: "def_nc_categories",
      defNcTypes: "def_nc_types",
      defPriorityLevels: "def_priority_levels",
      defRiskCategories: "def_risk_categories",
      defRiskSeverities: "def_risk_severities",
      defReviewPeriods: "def_review_periods",
      defReportTypes: "def_report_types",
      defDocumentCategories: "def_document_categories",
      defDocumentTypes: "def_document_types",
      defDocumentStatuses: "def_document_statuses",
      defMessageTags: "def_message_tags",
      defLocations: "def_locations",
      departments: "def_departments",
      roles: "def_roles_list",
      soruHavuzu: "def_audit_question_templates",
      projeler: "projects",
      surecler: "process",
      surecKategorileri: "process_category",
      surecSahipleri: "process_owner",
      surecIsAkislari: "process_workflow",
      surecDokumanlar: "process_document"
    };

    const NAMESPACES = {
      supplier: "00000000-0000-0000-0000-",
      def_departments: "00000000-0000-0000-0027-",
      def_roles_list: "00000000-0000-0000-0028-",
      audit: "00000000-0000-0000-0001-",
      uygunsuzluk: "00000000-0000-0000-0002-",
      duzeltici: "00000000-0000-0000-0003-",
      risk: "00000000-0000-0000-0004-",
      message: "00000000-0000-0000-0005-",
      notification: "00000000-0000-0000-0006-",
      report: "00000000-0000-0000-0007-",
      schedule: "00000000-0000-0000-0008-",
      document: "00000000-0000-0000-0009-",
      recent_document: "00000000-0000-0000-000a-",
      settings_log: "00000000-0000-0000-000b-",
      settings: "00000000-0000-0000-000c-",
      def_categories: "00000000-0000-0000-000d-",
      def_approval_statuses: "00000000-0000-0000-000e-",
      def_statuses: "00000000-0000-0000-000f-",
      def_cities: "00000000-0000-0000-0010-",
      def_contact_languages: "00000000-0000-0000-0011-",
      def_contact_preferences: "00000000-0000-0000-0012-",
      def_eval_frequencies: "00000000-0000-0000-0013-",
      def_performance_scores: "00000000-0000-0000-0014-",
      def_wizard_categories: "00000000-0000-0000-0015-",
      def_evaluation_scopes: "00000000-0000-0000-0016-",
      def_audit_types: "00000000-0000-0000-0017-",
      def_audit_statuses: "00000000-0000-0000-0018-",
      def_nc_statuses: "00000000-0000-0000-0019-",
      def_severity_levels: "00000000-0000-0000-001a-",
      def_nc_categories: "00000000-0000-0000-001b-",
      def_nc_types: "00000000-0000-0000-001c-",
      def_priority_levels: "00000000-0000-0000-001d-",
      def_risk_categories: "00000000-0000-0000-001e-",
      def_risk_severities: "00000000-0000-0000-001f-",
      def_review_periods: "00000000-0000-0000-0020-",
      def_report_types: "00000000-0000-0000-0021-",
      def_document_categories: "00000000-0000-0000-0022-",
      def_document_types: "00000000-0000-0000-0023-",
      def_document_statuses: "00000000-0000-0000-0024-",
      def_message_tags: "00000000-0000-0000-0025-",
      def_locations: "00000000-0000-0000-0026-",
      def_products: "00000000-0000-0000-0029-",
      def_audit_question_templates: "00000000-0000-0000-002a-",
      def_audit_templates: "00000000-0000-0000-002b-",
      projects: "00000000-0000-0000-002c-",
      process: "00000000-0000-0000-002d-",
      process_category: "00000000-0000-0000-002e-",
      process_owner: "00000000-0000-0000-002f-",
      process_workflow: "00000000-0000-0000-0030-",
      process_document: "00000000-0000-0000-0031-"
    };

    function getItemId(item) {
      if (!item) return undefined;
      if (item.id !== undefined) return item.id;
      if (item.dfaNo !== undefined) return item.dfaNo;
      if (item.riskNo !== undefined) return item.riskNo;
      return undefined;
    }

    function getDeterministicUuid(relation, id) {
      const ns = NAMESPACES[relation] || "00000000-0000-0000-ffff-";
      if (id === undefined || id === null) {
        return ns + "000000000000";
      }
      if (typeof id === 'number' || (typeof id === 'string' && /^\d+$/.test(id))) {
        return ns + String(id).padStart(12, '0');
      }
      // Deterministic 12-char hex hash for non-numeric IDs (like dfaNo/riskNo strings)
      const str = String(id);
      let hash = 5381;
      for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) + hash) + str.charCodeAt(i);
      }
      // Convert to unsigned 32-bit integer to avoid negative hex strings (which contain '-')
      hash = hash >>> 0;
      return ns + hash.toString(16).padStart(12, '0');
    }


    // Create elegant loader elements dynamically
    (function() {
      const loaderStyle = document.createElement('style');
      loaderStyle.innerHTML = `
        #supabase-saas-loader {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          z-index: 99999999; color: #fff; font-family: 'Inter', sans-serif;
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.6s;
        }
        .saas-spinner {
          width: 64px; height: 64px;
          border: 4px solid rgba(255,255,255,0.1);
          border-top: 4px solid #1e6ffd;
          border-radius: 50%;
          animation: saas-spin 1s linear infinite;
          margin-bottom: 24px;
          box-shadow: 0 0 20px rgba(30, 111, 253, 0.3);
        }
        .saas-loader-title {
          font-size: 20px; font-weight: 700; margin-bottom: 8px;
          background: linear-gradient(to right, #1e6ffd, #60a5fa, #a5b4fc);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; color: transparent;
        }
        .saas-loader-sub {
          font-size: 14px; color: #94a3b8; font-weight: 400;
        }
        @keyframes saas-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(loaderStyle);
      
      const loaderDiv = document.createElement('div');
      loaderDiv.id = 'supabase-saas-loader';
      loaderDiv.innerHTML = `
        <div class="saas-spinner"></div>
        <div class="saas-loader-title">Supabase Bulut Senkronizasyonu</div>
        <div class="saas-loader-sub">Veritabanı bağlantısı kuruluyor ve veriler eşitleniyor...</div>
      `;
      document.body.appendChild(loaderDiv);
    })();

    // Helper to extract supplier ID from various item fields dynamically
    function getSupplierId(item, suppliers) {
      if (item.supplierId) return item.supplierId;
      const name = item.supplier || item.supplierName;
      if (name) {
        const sup = suppliers.find(s => s.name === name);
        if (sup) return sup.id;
      }
      return null;
    }

    // Global Premium Glassmorphic Toast Notification System
    function showToast(message, type = 'info') {
      let toastContainer = document.getElementById('global-toast-container');
      if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'global-toast-container';
        toastContainer.style.cssText = `
          position: fixed;
          top: 24px;
          right: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          z-index: 99999999;
          font-family: 'Inter', sans-serif;
        `;
        document.body.appendChild(toastContainer);
      }
      
      const toast = document.createElement('div');
      let bgColor = 'rgba(30, 41, 59, 0.85)'; // slate-800 glass
      let icon = 'info';
      let iconColor = '#3b82f6';
      
      if (type === 'success') {
        bgColor = 'rgba(6, 78, 59, 0.85)'; // green-900 glass
        icon = 'check-circle';
        iconColor = '#10b981';
      } else if (type === 'error') {
        bgColor = 'rgba(127, 29, 29, 0.85)'; // red-900 glass
        icon = 'alert-triangle';
        iconColor = '#ef4444';
      }
      
      toast.style.cssText = `
        background: ${bgColor};
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #fff;
        padding: 12px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        gap: 12px;
        transform: translateX(120%);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s;
        opacity: 0;
        min-width: 280px;
        max-width: 400px;
      `;
      
      toast.innerHTML = `
        <div style="color: ${iconColor}; display: flex; align-items: center; justify-content: center;">
          <i data-lucide="${icon}" class="u-0c33baf7"></i>
        </div>
        <div class="u-894bcf72">${message}</div>
        <button class="u-c894e850">
          <i data-lucide="x" class="u-9e595149"></i>
        </button>
      `;
      
      toastContainer.appendChild(toast);
      
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons({ node: toast });
      }
      
      const closeBtn = toast.querySelector('button');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          toast.style.transform = 'translateX(120%)';
          toast.style.opacity = '0';
          setTimeout(() => toast.remove(), 400);
        });
      }
      
      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
      });
      
      setTimeout(() => {
        if (toast.parentNode) {
          toast.style.transform = 'translateX(120%)';
          toast.style.opacity = '0';
          setTimeout(() => toast.remove(), 400);
        }
      }, 4000);
    }
    window.showToast = showToast;

    // Helper to fetch current active language
    function getActiveLanguage() {
      try {
        const stored = localStorage.getItem('supplier_audit_app_data');
        if (!stored) return 'tr';
        const parsed = JSON.parse(stored);
        return (parsed && parsed.settings && parsed.settings.language) || 'tr';
      } catch(e) {
        return 'tr';
      }
    }

    // Dynamic Select Box Hydrator for Multi-Tenant Master Data
    function populateSupplierSelects() {
      const lang = getActiveLanguage();
      const stored = localStorage.getItem('supplier_audit_app_data');
      if (!stored) return;
      try {
        const data = JSON.parse(stored);
        
        const categories = data.defCategories || MOCK_DATA.defCategories || [];
        const approvalStatuses = data.defApprovalStatuses || MOCK_DATA.defApprovalStatuses || [];
        const statuses = data.defStatuses || MOCK_DATA.defStatuses || [];
        const cities = data.defCities || MOCK_DATA.defCities || [];
        const contactLanguages = data.defContactLanguages || MOCK_DATA.defContactLanguages || [];
        const contactPreferences = data.defContactPreferences || MOCK_DATA.defContactPreferences || [];
        const evalFrequencies = data.defEvalFrequencies || MOCK_DATA.defEvalFrequencies || [];
        const performanceScores = data.defPerformanceScores || MOCK_DATA.defPerformanceScores || [];
        
        // 1. Filter Category: supplier-filter-category
        const filterCategorySel = document.getElementById('supplier-filter-category');
        if (filterCategorySel) {
          const selectedVal = filterCategorySel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Kategori: Tümü' : 'Category: All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          categories.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          filterCategorySel.innerHTML = html;
          filterCategorySel.value = selectedVal;
        }
        
        // 2. Filter Approval: supplier-filter-approval
        const filterApprovalSel = document.getElementById('supplier-filter-approval');
        if (filterApprovalSel) {
          const selectedVal = filterApprovalSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Onay Durumu: Tümü' : 'Approval: All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          approvalStatuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          filterApprovalSel.innerHTML = html;
          filterApprovalSel.value = selectedVal;
        }
        
        // 3. Filter Status: supplier-filter-status
        const filterStatusSel = document.getElementById('supplier-filter-status');
        if (filterStatusSel) {
          const selectedVal = filterStatusSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Durum: Tümü' : 'Status: All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          statuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          filterStatusSel.innerHTML = html;
          filterStatusSel.value = selectedVal;
        }
        
        // 4. Modal Category: s-category
        const modalCategorySel = document.getElementById('s-category');
        if (modalCategorySel) {
          const selectedVal = modalCategorySel.value || '';
          let html = '';
          categories.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 1 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalCategorySel.innerHTML = html;
          if (selectedVal) modalCategorySel.value = selectedVal;
        }
        
        // 5. Modal Approval: s-approval
        const modalApprovalSel = document.getElementById('s-approval');
        if (modalApprovalSel) {
          const selectedVal = modalApprovalSel.value || '';
          let html = '';
          approvalStatuses.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalApprovalSel.innerHTML = html;
          if (selectedVal) modalApprovalSel.value = selectedVal;
        }
        
        // 6. Modal Status: s-status
        const modalStatusSel = document.getElementById('s-status');
        if (modalStatusSel) {
          const selectedVal = modalStatusSel.value || '';
          let html = '';
          statuses.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalStatusSel.innerHTML = html;
          if (selectedVal) modalStatusSel.value = selectedVal;
        }

        // 7. Modal City: s-city
        const modalCitySel = document.getElementById('s-city');
        if (modalCitySel) {
          const selectedVal = modalCitySel.value || '';
          let html = '';
          cities.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalCitySel.innerHTML = html;
          if (selectedVal) modalCitySel.value = selectedVal;
        }

        // 8. Filter Performance Score: supplier-filter-score
        const filterScoreSel = document.getElementById('supplier-filter-score');
        if (filterScoreSel) {
          const selectedVal = filterScoreSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Performans Skoru: Tümü' : 'Performance: All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          performanceScores.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.id}">${label}</option>`;
          });
          filterScoreSel.innerHTML = html;
          filterScoreSel.value = selectedVal;
        }

        // 9. Modal Contact Languages: s-contact-lang
        const modalContactLangSel = document.getElementById('s-contact-lang');
        if (modalContactLangSel) {
          const selectedVal = modalContactLangSel.value || '';
          let html = '';
          contactLanguages.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalContactLangSel.innerHTML = html;
          if (selectedVal) modalContactLangSel.value = selectedVal;
        }

        // 10. Modal Contact Preferences: s-contact-pref
        const modalContactPrefSel = document.getElementById('s-contact-pref');
        if (modalContactPrefSel) {
          const selectedVal = modalContactPrefSel.value || '';
          let html = '';
          contactPreferences.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalContactPrefSel.innerHTML = html;
          if (selectedVal) modalContactPrefSel.value = selectedVal;
        }

        // 11. Modal Evaluation Frequency: s-eval-frequency
        const modalEvalFreqSel = document.getElementById('s-eval-frequency');
        if (modalEvalFreqSel) {
          const selectedVal = modalEvalFreqSel.value || '';
          let html = '';
          evalFrequencies.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          modalEvalFreqSel.innerHTML = html;
          if (selectedVal) modalEvalFreqSel.value = selectedVal;
        }

        // 12. Audit Type filters & wizard: denetim-filter-type, plan-filter-type, wz-step1-type
        const auditTypes = data.defAuditTypes || [];
        ['denetim-filter-type', 'plan-filter-type', 'wz-step1-type'].forEach(selId => {
          const el = document.getElementById(selId);
          if (!el) return;
          const isFilter = selId.includes('filter');
          const selectedVal = el.value || (isFilter ? 'Tümü' : '');
          const allLabel = lang === 'tr' ? 'Denetim Türü: Tümü' : 'Audit Type: All';
          let html = isFilter ? `<option value="Tümü">${allLabel}</option>` : '';
          auditTypes.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          el.innerHTML = html;
          el.value = selectedVal;
        });

        // 13. Audit Status filters: denetim-filter-status, plan-filter-status
        const auditStatuses = data.defAuditStatuses || MOCK_DATA.defAuditStatuses || [];
        ['denetim-filter-status', 'plan-filter-status'].forEach(selId => {
          const el = document.getElementById(selId);
          if (!el) return;
          const selectedVal = el.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Durum: Tümü' : 'Status: All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          auditStatuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          el.innerHTML = html;
          el.value = selectedVal;
        });

        // 14. NC Status filters & modal: uyg-filter-status, dfa-filter-status
        const ncStatuses = data.defNcStatuses || MOCK_DATA.defNcStatuses || [];
        ['uyg-filter-status'].forEach(selId => {
          const el = document.getElementById(selId);
          if (!el) return;
          const selectedVal = el.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          ncStatuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          el.innerHTML = html;
          el.value = selectedVal;
        });
        const dfaStatusSel = document.getElementById('dfa-filter-status');
        if (dfaStatusSel) {
          const selectedVal = dfaStatusSel.value || '';
          const placeholder = lang === 'tr' ? 'Durum Seçin' : 'Select Status';
          let html = `<option value="">${placeholder}</option>`;
          ncStatuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          dfaStatusSel.innerHTML = html;
          if (selectedVal) dfaStatusSel.value = selectedVal;
        }

        // 15. Severity Levels: uyg-filter-severity, modal-uyg-severity
        const severityLevels = data.defSeverityLevels || MOCK_DATA.defSeverityLevels || [];
        const uygSeveritySel = document.getElementById('uyg-filter-severity');
        if (uygSeveritySel) {
          const selectedVal = uygSeveritySel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          severityLevels.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          uygSeveritySel.innerHTML = html;
          uygSeveritySel.value = selectedVal;
        }
        const modalSeveritySel = document.getElementById('modal-uyg-severity');
        if (modalSeveritySel) {
          const selectedVal = modalSeveritySel.value || '';
          const placeholder = lang === 'tr' ? 'Seçiniz...' : 'Select...';
          let html = `<option value="">${placeholder}</option>`;
          const severityMap = { 'Majör': lang === 'tr' ? 'Major (Yüksek Kritik)' : 'Major (High Critical)', 'Minör': lang === 'tr' ? 'Minör (Orta Risk)' : 'Minor (Medium Risk)', 'Gözlem': lang === 'tr' ? 'Gözlem (Düşük Risk)' : 'Observation (Low Risk)' };
          severityLevels.forEach(c => {
            const label = severityMap[c.tr] || (c[lang] || c.tr);
            html += `<option value="${c.tr}">${label}</option>`;
          });
          modalSeveritySel.innerHTML = html;
          if (selectedVal) modalSeveritySel.value = selectedVal;
        }

        // 16. NC Categories: uyg-filter-category, modal-uyg-category
        const ncCategories = data.defNcCategories || MOCK_DATA.defNcCategories || [];
        const uygCatSel = document.getElementById('uyg-filter-category');
        if (uygCatSel) {
          const selectedVal = uygCatSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          ncCategories.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.id}">${label}</option>`;
          });
          uygCatSel.innerHTML = html;
          uygCatSel.value = selectedVal;
        }
        const modalNcCatSel = document.getElementById('modal-uyg-category');
        if (modalNcCatSel) {
          const selectedVal = modalNcCatSel.value || '';
          const placeholder = lang === 'tr' ? 'Seçiniz...' : 'Select...';
          let html = `<option value="">${placeholder}</option>`;
          ncCategories.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.id}">${label}</option>`;
          });
          modalNcCatSel.innerHTML = html;
          if (selectedVal) modalNcCatSel.value = selectedVal;
        }

        // 17. NC Types: modal-uyg-type
        const ncTypes = data.defNcTypes || MOCK_DATA.defNcTypes || [];
        const modalNcTypeSel = document.getElementById('modal-uyg-type');
        if (modalNcTypeSel) {
          const selectedVal = modalNcTypeSel.value || '';
          const placeholder = lang === 'tr' ? 'Seçiniz...' : 'Select...';
          let html = `<option value="">${placeholder}</option>`;
          ncTypes.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.id}">${label}</option>`;
          });
          modalNcTypeSel.innerHTML = html;
          if (selectedVal) modalNcTypeSel.value = selectedVal;
        }

        // 18. Priority Levels: dfa-filter-priority
        const priorityLevels = data.defPriorityLevels || MOCK_DATA.defPriorityLevels || [];
        const dfaPrioritySel = document.getElementById('dfa-filter-priority');
        if (dfaPrioritySel) {
          const selectedVal = dfaPrioritySel.value || '';
          const placeholder = lang === 'tr' ? 'Öncelik Seçin' : 'Select Priority';
          let html = `<option value="">${placeholder}</option>`;
          priorityLevels.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          dfaPrioritySel.innerHTML = html;
          if (selectedVal) dfaPrioritySel.value = selectedVal;
        }

        // 19. Risk Categories: add-risk-category
        const riskCategories = data.defRiskCategories || MOCK_DATA.defRiskCategories || [];
        const riskCatSel = document.getElementById('add-risk-category');
        if (riskCatSel) {
          const selectedVal = riskCatSel.value || '';
          let html = '';
          riskCategories.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          riskCatSel.innerHTML = html;
          if (selectedVal) riskCatSel.value = selectedVal;
        }

        // 20. Risk Severities: risk-filter-severity
        const riskSeverities = data.defRiskSeverities || MOCK_DATA.defRiskSeverities || [];
        const riskSeveritySel = document.getElementById('risk-filter-severity');
        if (riskSeveritySel) {
          const selectedVal = riskSeveritySel.value || '';
          const placeholder = lang === 'tr' ? 'Risk Seviyesi (Tümü)' : 'Risk Level (All)';
          let html = `<option value="">${placeholder}</option>`;
          riskSeverities.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          riskSeveritySel.innerHTML = html;
          if (selectedVal) riskSeveritySel.value = selectedVal;
        }

        // 21. Review Periods: add-risk-period
        const reviewPeriods = data.defReviewPeriods || MOCK_DATA.defReviewPeriods || [];
        const reviewPeriodSel = document.getElementById('add-risk-period');
        if (reviewPeriodSel) {
          const selectedVal = reviewPeriodSel.value || '';
          let html = '';
          reviewPeriods.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          reviewPeriodSel.innerHTML = html;
          if (selectedVal) reviewPeriodSel.value = selectedVal;
        }

        // 22. Report Types: raporlar-filter-type, rapor-input-type
        const reportTypes = data.defReportTypes || MOCK_DATA.defReportTypes || [];
        const reportFilterTypeSel = document.getElementById('raporlar-filter-type');
        if (reportFilterTypeSel) {
          const selectedVal = reportFilterTypeSel.value || 'tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="tümü">${allLabel}</option>`;
          reportTypes.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          reportFilterTypeSel.innerHTML = html;
          reportFilterTypeSel.value = selectedVal;
        }
        const reportInputTypeSel = document.getElementById('rapor-input-type');
        if (reportInputTypeSel) {
          const selectedVal = reportInputTypeSel.value || '';
          let html = '';
          reportTypes.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          reportInputTypeSel.innerHTML = html;
          if (selectedVal) reportInputTypeSel.value = selectedVal;
        }

        // 23. Document Categories: filter-dokuman-category, dokuman-input-category
        const documentCategories = data.defDocumentCategories || MOCK_DATA.defDocumentCategories || [];
        const docFilterCatSel = document.getElementById('filter-dokuman-category');
        if (docFilterCatSel) {
          const selectedVal = docFilterCatSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          documentCategories.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          docFilterCatSel.innerHTML = html;
          docFilterCatSel.value = selectedVal;
        }
        const docInputCatSel = document.getElementById('dokuman-input-category');
        if (docInputCatSel) {
          const selectedVal = docInputCatSel.value || '';
          let html = '';
          documentCategories.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          docInputCatSel.innerHTML = html;
          if (selectedVal) docInputCatSel.value = selectedVal;
        }

        // 24. Document Types: filter-dokuman-type, dokuman-input-type
        const documentTypes = data.defDocumentTypes || MOCK_DATA.defDocumentTypes || [];
        const docFilterTypeSel = document.getElementById('filter-dokuman-type');
        if (docFilterTypeSel) {
          const selectedVal = docFilterTypeSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          documentTypes.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          docFilterTypeSel.innerHTML = html;
          docFilterTypeSel.value = selectedVal;
        }
        const docInputTypeSel = document.getElementById('dokuman-input-type');
        if (docInputTypeSel) {
          const selectedVal = docInputTypeSel.value || '';
          let html = '';
          documentTypes.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          docInputTypeSel.innerHTML = html;
          if (selectedVal) docInputTypeSel.value = selectedVal;
        }

        // 25. Document Statuses: filter-dokuman-status, dokuman-input-status
        const documentStatuses = data.defDocumentStatuses || MOCK_DATA.defDocumentStatuses || [];
        const docFilterStatusSel = document.getElementById('filter-dokuman-status');
        if (docFilterStatusSel) {
          const selectedVal = docFilterStatusSel.value || 'Tümü';
          const allLabel = lang === 'tr' ? 'Tümü' : 'All';
          let html = `<option value="Tümü">${allLabel}</option>`;
          documentStatuses.forEach(c => {
            const label = c[lang] || c.tr;
            html += `<option value="${c.tr}">${label}</option>`;
          });
          docFilterStatusSel.innerHTML = html;
          docFilterStatusSel.value = selectedVal;
        }
        const docInputStatusSel = document.getElementById('dokuman-input-status');
        if (docInputStatusSel) {
          const selectedVal = docInputStatusSel.value || '';
          let html = '';
          documentStatuses.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          docInputStatusSel.innerHTML = html;
          if (selectedVal) docInputStatusSel.value = selectedVal;
        }

        // 26. Message Tags: compose-tag
        const messageTags = data.defMessageTags || MOCK_DATA.defMessageTags || [];
        const composeTagSel = document.getElementById('compose-tag');
        if (composeTagSel) {
          const selectedVal = composeTagSel.value || '';
          let html = '';
          messageTags.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.id}" ${selectedAttr}>${label}</option>`;
          });
          composeTagSel.innerHTML = html;
          if (selectedVal) composeTagSel.value = selectedVal;
        }

        // 27. Locations: modal-uyg-location, wz-step1-location
        const locations = data.defLocations || MOCK_DATA.defLocations || [];
        ['modal-uyg-location', 'wz-step1-location'].forEach(selId => {
          const el = document.getElementById(selId);
          if (!el) return;
          const isModal = selId.includes('modal');
          const selectedVal = el.value || '';
          const placeholder = lang === 'tr' ? 'Seçiniz...' : 'Select...';
          let html = isModal ? `<option value="">${placeholder}</option>` : '';
          locations.forEach((c, idx) => {
            const label = c[lang] || c.tr;
            const selectedAttr = (!isModal && idx === 0 && !selectedVal) ? 'selected' : '';
            html += `<option value="${c.tr}" ${selectedAttr}>${label}</option>`;
          });
          el.innerHTML = html;
          if (selectedVal) el.value = selectedVal;
        });

      } catch (e) {
        console.error("populateSupplierSelects failed:", e);
      }
    }

    // Synchronize to Supabase asynchronously (DISABLED - prevents 400 RPC loop)
    let lastState = null;
    let lastLocalSyncTime = 0;
    async function syncToSupabase(newData) {
      if (!lastState) {
        lastState = JSON.parse(JSON.stringify(newData));
        return;
      }

      const parentPromises = [];
      const childPromises = [];
      const singleObjectKeys = ['settings', 'kpis', 'defProducts', 'defCategories', 'defApprovalStatuses', 'defStatuses', 'defCities', 'defContactLanguages', 'defContactPreferences', 'defEvalFrequencies', 'defPerformanceScores', 'defAuditTypes', 'defAuditStatuses', 'defNcStatuses', 'defSeverityLevels', 'defNcCategories', 'defNcTypes', 'defPriorityLevels', 'defRiskCategories', 'defRiskSeverities', 'defReviewPeriods', 'defReportTypes', 'defDocumentCategories', 'defDocumentTypes', 'defDocumentStatuses', 'defMessageTags', 'defLocations', 'roles'];
      
      // Compare and update settings, kpis, and defs
      singleObjectKeys.forEach(key => {
        const relName = RELATIONS[key];
        if (JSON.stringify(newData[key]) !== JSON.stringify(lastState[key])) {
          parentPromises.push(
            supabaseClient.rpc('supplier_audit_save_entity', {
              p_id: getDeterministicUuid(relName, 1),
              p_company_id: ACTIVE_COMPANY_ID,
              p_parent_id: null,
              p_relation_id: relName,
              p_jsonb: newData[key]
            })
          );
        }
      });
      
      // Compare arrays
      for (const [key, relName] of Object.entries(RELATIONS)) {
        if (singleObjectKeys.includes(key)) continue;
        
        const oldArr = lastState[key] || [];
        const newArr = newData[key] || [];
        if (!Array.isArray(oldArr) || !Array.isArray(newArr)) continue;
        
        // Find modified/new items
        newArr.forEach(item => {
          const itemId = getItemId(item);
          const oldItem = oldArr.find(o => getItemId(o) === itemId);
          if (!oldItem || JSON.stringify(oldItem) !== JSON.stringify(item)) {
            let parentId = null;
            const supId = getSupplierId(item, newData.suppliers || []);
            if (supId) {
              parentId = getDeterministicUuid('supplier', supId);
            }
            
            const p = supabaseClient.rpc('supplier_audit_save_entity', {
              p_id: getDeterministicUuid(relName, itemId),
              p_company_id: ACTIVE_COMPANY_ID,
              p_parent_id: parentId,
              p_relation_id: relName,
              p_jsonb: item
            });

            if (relName === 'supplier') {
              parentPromises.push(p);
            } else {
              childPromises.push(p);
            }
          }
        });
        
        // Find deleted items
        oldArr.forEach(item => {
          const itemId = getItemId(item);
          const newItem = newArr.find(n => getItemId(n) === itemId);
          if (!newItem) {
            const p = supabaseClient.rpc('supplier_audit_save_entity', {
              p_id: getDeterministicUuid(relName, itemId),
              p_company_id: ACTIVE_COMPANY_ID,
              p_parent_id: null,
              p_relation_id: relName,
              p_jsonb: {},
              p_is_deleted: true
            });

            if (relName === 'supplier') {
              parentPromises.push(p);
            } else {
              childPromises.push(p);
            }
          }
        });
      }
      
      // Step 1: Execute all parent insertions first to satisfy foreign keys
      if (parentPromises.length > 0) {
        console.log(`Syncing ${parentPromises.length} parent changes to Supabase...`);
        try {
          await Promise.all(parentPromises);
        } catch (e) {
          console.error("Parent sync failed:", e);
        }
      }

      // Step 2: Execute all child insertions next
      if (childPromises.length > 0) {
        console.log(`Syncing ${childPromises.length} child changes to Supabase...`);
        try {
          await Promise.all(childPromises);
        } catch (e) {
          console.error("Child sync failed:", e);
        }
      }

      lastState = JSON.parse(JSON.stringify(newData));
      lastLocalSyncTime = Date.now();
      console.log("Sync completed!");
    }

    // Load State from Supabase
    async function loadFromSupabase() {
      try {
        const { data, error } = await supabaseClient
          .from('supplier_audit_app')
          .select('id, parent_id, relation_id, jsonb, is_deleted')
          .eq('company_id', ACTIVE_COMPANY_ID)
          .neq('relation_id', 'log');
          
        if (error) throw error;
        
        const hasSuppliers = data && data.some(row => row.relation_id === 'supplier' && !row.is_deleted);
        if (!data || data.length === 0 || !hasSuppliers) {
          console.log("Database is empty or missing suppliers. Falling back to MOCK_DATA (seeding disabled).");
          return MOCK_DATA;
        }

        // Self-healing upgrade for existing databases missing the dynamic master data templates
        const hasProducts = data.some(row => row.relation_id === 'def_products');
        const hasCategories = data.some(row => row.relation_id === 'def_categories');
        const hasApproval = data.some(row => row.relation_id === 'def_approval_statuses');
        const hasStatuses = data.some(row => row.relation_id === 'def_statuses');
        const hasCities = data.some(row => row.relation_id === 'def_cities');
        const hasContactLanguages = data.some(row => row.relation_id === 'def_contact_languages');
        const hasContactPreferences = data.some(row => row.relation_id === 'def_contact_preferences');
        const hasEvalFrequencies = data.some(row => row.relation_id === 'def_eval_frequencies');
        const hasPerformanceScores = data.some(row => row.relation_id === 'def_performance_scores');
        const hasAuditTemplates = data.some(row => row.relation_id === 'def_audit_templates');
        const hasAuditTypes = data.some(row => row.relation_id === 'def_audit_types');
        const hasAuditStatuses = data.some(row => row.relation_id === 'def_audit_statuses');
        const hasNcStatuses = data.some(row => row.relation_id === 'def_nc_statuses');
        const hasSeverityLevels = data.some(row => row.relation_id === 'def_severity_levels');
        const hasNcCategories = data.some(row => row.relation_id === 'def_nc_categories');
        const hasNcTypes = data.some(row => row.relation_id === 'def_nc_types');
        const hasPriorityLevels = data.some(row => row.relation_id === 'def_priority_levels');
        const hasRiskCategories = data.some(row => row.relation_id === 'def_risk_categories');
        const hasRiskSeverities = data.some(row => row.relation_id === 'def_risk_severities');
        const hasReviewPeriods = data.some(row => row.relation_id === 'def_review_periods');
        const hasReportTypes = data.some(row => row.relation_id === 'def_report_types');
        const hasDocumentCategories = data.some(row => row.relation_id === 'def_document_categories');
        const hasDocumentTypes = data.some(row => row.relation_id === 'def_document_types');
        const hasDocumentStatuses = data.some(row => row.relation_id === 'def_document_statuses');
        const hasMessageTags = data.some(row => row.relation_id === 'def_message_tags');
        const hasLocations = data.some(row => row.relation_id === 'def_locations');
        const hasDepartments = data.some(row => row.relation_id === 'def_departments');
        
        // Self-healing upgrade for projects
        const hasProjects = data.some(row => row.relation_id === 'projects');
        if (!hasProjects) {
          console.log("projects missing in DB — seeding with default projects");
          if (MOCK_DATA.projeler) {
            MOCK_DATA.projeler.forEach(p => {
              data.push({ relation_id: 'projects', jsonb: p, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('projects', p.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'projects',
                p_jsonb: p
              }).catch(err => console.error("Self-healing projects seeding failed:", err));
            });
          }
        }
        
        // Self-healing upgrade for processes
        const hasProcesses = data.some(row => row.relation_id === 'process');
        if (!hasProcesses) {
          console.log("processes missing in DB — seeding with default processes");
          if (MOCK_DATA.surecler) {
            MOCK_DATA.surecler.forEach(p => {
              data.push({ relation_id: 'process', jsonb: p, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('process', p.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'process',
                p_jsonb: p
              }).catch(err => console.error("Self-healing process seeding failed:", err));
            });
          }
        }

        const hasProcessCategories = data.some(row => row.relation_id === 'process_category');
        if (!hasProcessCategories) {
          console.log("process categories missing in DB — seeding");
          if (MOCK_DATA.surecKategorileri) {
            MOCK_DATA.surecKategorileri.forEach(c => {
              data.push({ relation_id: 'process_category', jsonb: c, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('process_category', c.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'process_category',
                p_jsonb: c
              }).catch(err => console.error("Self-healing process category seeding failed:", err));
            });
          }
        }

        const hasProcessOwners = data.some(row => row.relation_id === 'process_owner');
        if (!hasProcessOwners) {
          console.log("process owners missing in DB — seeding");
          if (MOCK_DATA.surecSahipleri) {
            MOCK_DATA.surecSahipleri.forEach(o => {
              data.push({ relation_id: 'process_owner', jsonb: o, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('process_owner', o.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'process_owner',
                p_jsonb: o
              }).catch(err => console.error("Self-healing process owner seeding failed:", err));
            });
          }
        }

        const hasProcessWorkflows = data.some(row => row.relation_id === 'process_workflow');
        if (!hasProcessWorkflows) {
          console.log("process workflows missing in DB — seeding");
          if (MOCK_DATA.surecIsAkislari) {
            MOCK_DATA.surecIsAkislari.forEach(w => {
              data.push({ relation_id: 'process_workflow', jsonb: w, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('process_workflow', w.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'process_workflow',
                p_jsonb: w
              }).catch(err => console.error("Self-healing process workflow seeding failed:", err));
            });
          }
        }

        const hasProcessDocuments = data.some(row => row.relation_id === 'process_document');
        if (!hasProcessDocuments) {
          console.log("process documents missing in DB — seeding");
          if (MOCK_DATA.surecDokumanlar) {
            MOCK_DATA.surecDokumanlar.forEach(d => {
              data.push({ relation_id: 'process_document', jsonb: d, is_deleted: false });
              supabaseClient.rpc('supplier_audit_save_entity', {
                p_id: getDeterministicUuid('process_document', d.id),
                p_company_id: ACTIVE_COMPANY_ID,
                p_parent_id: null,
                p_relation_id: 'process_document',
                p_jsonb: d
              }).catch(err => console.error("Self-healing process document seeding failed:", err));
            });
          }
        }
        
        // Self-healing upgrade for def_roles_list (read-only, no RPC writes)
        const hasRolesList = data.some(row => row.relation_id === 'def_roles_list');
        if (!hasRolesList) {
          console.log("def_roles_list missing in DB — will use MOCK_DATA.roles as fallback.");
        }
        
        if (!hasProducts || !hasCategories || !hasApproval || !hasStatuses || !hasCities || !hasContactLanguages || !hasContactPreferences || !hasEvalFrequencies || !hasPerformanceScores || !hasAuditTypes || !hasAuditStatuses || !hasNcStatuses || !hasSeverityLevels || !hasNcCategories || !hasNcTypes || !hasPriorityLevels || !hasRiskCategories || !hasRiskSeverities || !hasReviewPeriods || !hasReportTypes || !hasDocumentCategories || !hasDocumentTypes || !hasDocumentStatuses || !hasMessageTags || !hasLocations || !hasDepartments || !hasAuditTemplates) {
          console.log("Some master data templates are missing in DB — will be filled from MOCK_DATA fallback (no RPC writes).");
          // No RPC writes here — missing data will be filled from MOCK_DATA during state reconstruction below

          if (!hasProducts) data.push({ relation_id: 'def_products', jsonb: MOCK_DATA.defProducts });
          if (!hasCategories) data.push({ relation_id: 'def_categories', jsonb: MOCK_DATA.defCategories });
          if (!hasApproval) data.push({ relation_id: 'def_approval_statuses', jsonb: MOCK_DATA.defApprovalStatuses });
          if (!hasStatuses) data.push({ relation_id: 'def_statuses', jsonb: MOCK_DATA.defStatuses });
          if (!hasCities) data.push({ relation_id: 'def_cities', jsonb: MOCK_DATA.defCities });
          if (!hasContactLanguages) data.push({ relation_id: 'def_contact_languages', jsonb: MOCK_DATA.defContactLanguages });
          if (!hasContactPreferences) data.push({ relation_id: 'def_contact_preferences', jsonb: MOCK_DATA.defContactPreferences });
          if (!hasEvalFrequencies) data.push({ relation_id: 'def_eval_frequencies', jsonb: MOCK_DATA.defEvalFrequencies });
          if (!hasPerformanceScores) data.push({ relation_id: 'def_performance_scores', jsonb: MOCK_DATA.defPerformanceScores });
          if (!hasAuditTypes) data.push({ relation_id: 'def_audit_types', jsonb: [] });
          if (!hasAuditStatuses) data.push({ relation_id: 'def_audit_statuses', jsonb: MOCK_DATA.defAuditStatuses });
          if (!hasNcStatuses) data.push({ relation_id: 'def_nc_statuses', jsonb: MOCK_DATA.defNcStatuses });
          if (!hasSeverityLevels) data.push({ relation_id: 'def_severity_levels', jsonb: MOCK_DATA.defSeverityLevels });
          if (!hasNcCategories) data.push({ relation_id: 'def_nc_categories', jsonb: MOCK_DATA.defNcCategories });
          if (!hasNcTypes) data.push({ relation_id: 'def_nc_types', jsonb: MOCK_DATA.defNcTypes });
          if (!hasPriorityLevels) data.push({ relation_id: 'def_priority_levels', jsonb: MOCK_DATA.defPriorityLevels });
          if (!hasRiskCategories) data.push({ relation_id: 'def_risk_categories', jsonb: MOCK_DATA.defRiskCategories });
          if (!hasRiskSeverities) data.push({ relation_id: 'def_risk_severities', jsonb: MOCK_DATA.defRiskSeverities });
          if (!hasReviewPeriods) data.push({ relation_id: 'def_review_periods', jsonb: MOCK_DATA.defReviewPeriods });
          if (!hasReportTypes) data.push({ relation_id: 'def_report_types', jsonb: MOCK_DATA.defReportTypes });
          if (!hasDocumentCategories) data.push({ relation_id: 'def_document_categories', jsonb: MOCK_DATA.defDocumentCategories });
          if (!hasDocumentTypes) data.push({ relation_id: 'def_document_types', jsonb: MOCK_DATA.defDocumentTypes });
          if (!hasDocumentStatuses) data.push({ relation_id: 'def_document_statuses', jsonb: MOCK_DATA.defDocumentStatuses });
          if (!hasMessageTags) data.push({ relation_id: 'def_message_tags', jsonb: MOCK_DATA.defMessageTags });
          if (!hasAuditTemplates) {
            MOCK_DATA.defAuditTemplates.forEach(t => {
              data.push({ relation_id: 'def_audit_templates', jsonb: t });
            });
          }
          if (!hasLocations) data.push({ relation_id: 'def_locations', jsonb: MOCK_DATA.defLocations });
          if (!hasDepartments) {
            MOCK_DATA.departments.forEach(d => {
              data.push({ relation_id: 'def_departments', jsonb: d });
            });
          }
        }
        
        // Deep copy default MOCK_DATA keys to preserve complete dashboard charts/KPI structures
        const state = JSON.parse(JSON.stringify(MOCK_DATA));
        
        // Clear only the database-mapped array fields
        for (const [key, val] of Object.entries(state)) {
          if (Array.isArray(val) && RELATIONS[key]) {
            state[key] = [];
          }
        }
        
        const activeRows = data.filter(row => !row.is_deleted);
        
        activeRows.forEach(row => {
          const rel = row.relation_id;
          const payload = row.jsonb;
          
          if (rel === 'settings') {
            state.settings = payload;
          } else if (rel === 'kpis') {
            state.kpis = payload;
          } else if (rel === 'def_audit_templates') {
            const key = 'defAuditTemplates';
            if (Array.isArray(payload)) {
              // Legacy single-row containing the entire array: set directly
              state[key] = payload;
            } else if (payload && typeof payload === 'object') {
              // New row-by-row structure: accumulate
              if (!state[key] || !Array.isArray(state[key])) {
                state[key] = [];
              }
              if (!state[key].some(t => t.id === payload.id)) {
                state[key].push(payload);
              }
            }
          } else if (rel.startsWith('def_') && rel !== 'def_audit_question_templates' && rel !== 'def_audit_templates') {
            // Find the key in RELATIONS
            for (const [key, val] of Object.entries(RELATIONS)) {
              if (val === rel) {
                if (Array.isArray(payload)) {
                  state[key] = payload;
                } else {
                  // Legacy child rows fallback: accumulate into array
                  if (!state[key] || !Array.isArray(state[key])) {
                    state[key] = [];
                  }
                  state[key].push(payload);
                }
                break;
              }
            }
          } else {
            for (const [key, val] of Object.entries(RELATIONS)) {
              if (val === rel) {
                if (Array.isArray(state[key])) {
                  state[key].push(payload);
                } else {
                  state[key] = payload;
                }
                break;
              }
            }
          }
        });
        
        for (const key of Object.keys(RELATIONS)) {
          if (key !== 'settings' && key !== 'kpis' && !key.startsWith('def') && Array.isArray(state[key])) {
            state[key].sort((a, b) => (a.id || 0) - (b.id || 0));
          }
        }
        
        // Fetch logs from the dedicated log table
        try {
          const { data: logData, error: logError } = await supabaseClient
            .from('supplier_audit_app_log')
            .select('id, user_name, user_avatar, module, action, description, created_at')
            .eq('company_id', ACTIVE_COMPANY_ID)
            .order('created_at', { ascending: false });
            
          if (logError) {
            console.error("Error loading logs from supplier_audit_app_log:", logError);
          } else if (logData) {
            state.settingsLogs = logData.map((row, idx) => ({
              id: idx + 1,
              date: new Date(row.created_at).toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', ''),
              user: row.user_name,
              avatar: row.user_avatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop",
              module: row.module,
              action: row.action,
              desc: row.description
            }));
          }
        } catch (err) {
          console.error("Logs table query failed:", err);
        }
        
        return state;
      } catch (e) {
        console.error("Supabase load error, falling back to local storage:", e);
        const local = localStorage.getItem('supplier_audit_app_data');
        return local ? JSON.parse(local) : MOCK_DATA;
      }
    }

    // Helper to log system events directly to the dedicated supplier_audit_app_log table
    function addLogEntry(data, module, action, desc) {
      const nowStr = new Date().toLocaleString('tr-TR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' }).replace(',', '');
      const newId = (data.settingsLogs && data.settingsLogs.length > 0) ? Math.max(...data.settingsLogs.map(l => l.id)) + 1 : 1;
      
      const logEntry = {
        id: newId,
        date: nowStr,
        user: "Ahmet Yılmaz",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&fit=crop",
        module: module,
        action: action,
        desc: desc
      };
      
      if (!data.settingsLogs) data.settingsLogs = [];
      data.settingsLogs.push(logEntry);
      
      // Asynchronously insert into the dedicated log table in Supabase
      supabaseClient.from('supplier_audit_app_log').insert({
        company_id: ACTIVE_COMPANY_ID,
        user_name: logEntry.user,
        user_avatar: logEntry.avatar,
        module: module,
        action: action,
        description: desc
      }).then(res => {
        if (res.error) console.error("Error writing to supplier_audit_app_log:", res.error);
      });
    }

    // Seed default Mock Data to database
    async function seedDefaultMockData() {
      // Step 1: Seed single-object independent relations
      await Promise.all([
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('settings', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'settings',
          p_jsonb: MOCK_DATA.settings
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('kpis', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'kpis',
          p_jsonb: MOCK_DATA.kpis
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_categories', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_categories',
          p_jsonb: MOCK_DATA.defCategories
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_approval_statuses', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_approval_statuses',
          p_jsonb: MOCK_DATA.defApprovalStatuses
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_statuses', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_statuses',
          p_jsonb: MOCK_DATA.defStatuses
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_cities', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_cities',
          p_jsonb: MOCK_DATA.defCities
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_contact_languages', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_contact_languages',
          p_jsonb: MOCK_DATA.defContactLanguages
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_contact_preferences', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_contact_preferences',
          p_jsonb: MOCK_DATA.defContactPreferences
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_eval_frequencies', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_eval_frequencies',
          p_jsonb: MOCK_DATA.defEvalFrequencies
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_performance_scores', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_performance_scores',
          p_jsonb: MOCK_DATA.defPerformanceScores
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_audit_types', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_audit_types',
          p_jsonb: MOCK_DATA.defAuditTypes
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_audit_statuses', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_audit_statuses',
          p_jsonb: MOCK_DATA.defAuditStatuses
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_nc_statuses', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_nc_statuses',
          p_jsonb: MOCK_DATA.defNcStatuses
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_severity_levels', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_severity_levels',
          p_jsonb: MOCK_DATA.defSeverityLevels
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_nc_categories', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_nc_categories',
          p_jsonb: MOCK_DATA.defNcCategories
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_nc_types', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_nc_types',
          p_jsonb: MOCK_DATA.defNcTypes
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_priority_levels', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_priority_levels',
          p_jsonb: MOCK_DATA.defPriorityLevels
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_risk_categories', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_risk_categories',
          p_jsonb: MOCK_DATA.defRiskCategories
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_risk_severities', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_risk_severities',
          p_jsonb: MOCK_DATA.defRiskSeverities
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_review_periods', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_review_periods',
          p_jsonb: MOCK_DATA.defReviewPeriods
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_report_types', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_report_types',
          p_jsonb: MOCK_DATA.defReportTypes
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_document_categories', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_document_categories',
          p_jsonb: MOCK_DATA.defDocumentCategories
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_document_types', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_document_types',
          p_jsonb: MOCK_DATA.defDocumentTypes
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_document_statuses', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_document_statuses',
          p_jsonb: MOCK_DATA.defDocumentStatuses
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_message_tags', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_message_tags',
          p_jsonb: MOCK_DATA.defMessageTags
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_locations', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_locations',
          p_jsonb: MOCK_DATA.defLocations
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_roles_list', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_roles_list',
          p_jsonb: MOCK_DATA.roles
        }),
        supabaseClient.rpc('supplier_audit_save_entity', {
          p_id: getDeterministicUuid('def_products', 1),
          p_company_id: ACTIVE_COMPANY_ID,
          p_parent_id: null,
          p_relation_id: 'def_products',
          p_jsonb: MOCK_DATA.defProducts
        })
      ]);

      // Step 2: Seed suppliers (parents) first to satisfy foreign keys
      const supplierPromises = [];
      const suppliers = MOCK_DATA.suppliers || [];
      suppliers.forEach(item => {
        supplierPromises.push(
          supabaseClient.rpc('supplier_audit_save_entity', {
            p_id: getDeterministicUuid('supplier', item.id),
            p_company_id: ACTIVE_COMPANY_ID,
            p_parent_id: null,
            p_relation_id: 'supplier',
            p_jsonb: item
          })
        );
      });
      await Promise.all(supplierPromises);

      // Step 3: Seed all other child relations
      const childPromises = [];
      const excludedKeys = ['settings', 'kpis', 'suppliers', 'defProducts', 'defCategories', 'defApprovalStatuses', 'defStatuses', 'defCities', 'defContactLanguages', 'defContactPreferences', 'defEvalFrequencies', 'defPerformanceScores', 'defAuditTypes', 'defAuditStatuses', 'defNcStatuses', 'defSeverityLevels', 'defNcCategories', 'defNcTypes', 'defPriorityLevels', 'defRiskCategories', 'defRiskSeverities', 'defReviewPeriods', 'defReportTypes', 'defDocumentCategories', 'defDocumentTypes', 'defDocumentStatuses', 'defMessageTags', 'defLocations', 'roles'];
      for (const [key, relName] of Object.entries(RELATIONS)) {
        if (excludedKeys.includes(key)) continue;
        const arr = MOCK_DATA[key] || [];
        if (!Array.isArray(arr)) continue;
        
        arr.forEach(item => {
          let parentId = null;
          const supId = getSupplierId(item, MOCK_DATA.suppliers || []);
          if (supId) {
            parentId = getDeterministicUuid('supplier', supId);
          }
          
          childPromises.push(
            supabaseClient.rpc('supplier_audit_save_entity', {
              p_id: getDeterministicUuid(relName, getItemId(item)),
              p_company_id: ACTIVE_COMPANY_ID,
              p_parent_id: parentId,
              p_relation_id: relName,
              p_jsonb: item
            })
          );
        });
      }
      
      await Promise.all(childPromises);
      console.log("Seeding completed successfully!");
    }

    // Intercept localStorage.setItem
    const originalSetItem = localStorage.setItem;
    localStorage.setItem = function(key, value) {
      originalSetItem.call(localStorage, key, value);
      if (key === 'supplier_audit_app_data') {
        try {
          const parsed = JSON.parse(value);
          syncToSupabase(parsed);
          populateSupplierSelects();
          if (typeof translateUI === 'function') translateUI();
        } catch (e) {
          console.error("Error during localStorage intercept:", e);
        }
      }
    };

    // Handle realtime incoming updates from PostgreSQL
    let lastRealtimeToastTime = 0;
    async function handleRealtimeUpdate(payload) {
      console.log("Realtime database update detected:", payload);
      
      // Check if this update was triggered by our own local action to avoid infinite loops
      if (payload && payload.new && payload.new.id && recentlyWrittenIds.has(payload.new.id)) {
        console.log("Ignoring realtime update triggered by local action for ID:", payload.new.id);
        return;
      }
      if (payload && payload.old && payload.old.id && recentlyWrittenIds.has(payload.old.id)) {
        console.log("Ignoring realtime update triggered by local action for ID:", payload.old.id);
        return;
      }

      try {
        // Fetch fresh state to prevent sync conflicts
        const freshState = await loadFromSupabase();
        
        // Update local storage and our lastState tracker silently without triggering sync loops
        originalSetItem.call(localStorage, 'supplier_audit_app_data', JSON.stringify(freshState));
        lastState = JSON.parse(JSON.stringify(freshState));
        
        // Re-render the active screen dynamically to reflect real-time changes
        if (typeof renderDashboardData === 'function') renderDashboardData();
        if (typeof renderTedarikcilerData === 'function') renderTedarikcilerData();
        if (typeof renderOzetData === 'function') renderOzetData();
        if (typeof renderKriterlerData === 'function') renderKriterlerData();
        if (typeof renderKarneData === 'function') renderKarneData();
        if (typeof renderDenetimlerData === 'function') renderDenetimlerData();
        if (typeof renderDenetimPlanData === 'function') renderDenetimPlanData();
        if (typeof renderUygunsuzluklarData === 'function') renderUygunsuzluklarData();
        if (typeof renderDfaData === 'function') renderDfaData();
        if (typeof renderRiskData === 'function') renderRiskData();
        if (typeof renderIletisimData === 'function') renderIletisimData();
        if (typeof renderRaporlarData === 'function') renderRaporlarData();
        if (typeof renderDokumanlarData === 'function') renderDokumanlarData();
        if (typeof renderAyarlarData === 'function') renderAyarlarData();
        
        const now = Date.now();
        const isLocalChange = (now - lastLocalSyncTime < 2500);
        if (!isLocalChange && (now - lastRealtimeToastTime > 3000)) {
          lastRealtimeToastTime = now;
        }
      } catch (err) {
        console.error("Realtime update handling failed:", err);
      }
    }

    // Subscribe to Supabase Realtime changes
    let realtimeChannel = null;
    function subscribeToRealtime() {
      console.log("Supabase Realtime subscription is disabled to prevent sync loops.");
    }

    // Initialize Tenant Switcher Interactions
    (function() {
      const trigger = document.getElementById('tenant-switcher-trigger');
      const dropdown = document.getElementById('tenant-switcher-dropdown');
      
      if (trigger && dropdown) {
        // Toggle dropdown display
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = dropdown.style.display === 'flex';
          dropdown.style.display = isOpen ? 'none' : 'flex';
        });
        
        document.addEventListener('click', () => {
          dropdown.style.display = 'none';
        });
        
        // Handle switching kiracı companies
        const items = dropdown.querySelectorAll('.saas-tenant-item');

        // Auto-select saved organization from localStorage on load
        const savedCompanyId = localStorage.getItem('supplier_audit_active_company_id');
        if (savedCompanyId) {
          const matchingItem = Array.from(items).find(i => i.getAttribute('data-company-id') === savedCompanyId);
          if (matchingItem) {
            ACTIVE_COMPANY_ID = savedCompanyId;
            items.forEach(i => {
              i.classList.remove('active');
              const chk = i.querySelector('.saas-tenant-check');
              if (chk) chk.style.display = 'none';
            });
            matchingItem.classList.add('active');
            const matchingChk = matchingItem.querySelector('.saas-tenant-check');
            if (matchingChk) matchingChk.style.display = 'block';
            
            const name = matchingItem.getAttribute('data-name');
            const avatar = matchingItem.getAttribute('data-avatar');
            document.getElementById('tenant-active-name').textContent = name;
            document.getElementById('tenant-active-avatar').textContent = avatar;
            document.getElementById('tenant-active-avatar').style.background = matchingItem.querySelector('.saas-tenant-avatar').style.background;
          }
        }

        items.forEach(item => {
          item.addEventListener('click', async (e) => {
            e.stopPropagation();
            dropdown.style.display = 'none';
            
            const newCompanyId = item.getAttribute('data-company-id');
            if (newCompanyId === ACTIVE_COMPANY_ID) return;
            
            const name = item.getAttribute('data-name');
            const avatar = item.getAttribute('data-avatar');
            
            // Show full screen SaaS Loader with premium fade in
            const loader = document.getElementById('supabase-saas-loader');
            if (loader) {
              loader.style.display = 'flex';
              loader.style.opacity = '1';
            }
            
            try {
              // Update Active tenant ID
              ACTIVE_COMPANY_ID = newCompanyId;
              localStorage.setItem('supplier_audit_active_company_id', newCompanyId);
              
              // Update brand switcher visual card
              document.getElementById('tenant-active-name').textContent = name;
              document.getElementById('tenant-active-avatar').textContent = avatar;
              document.getElementById('tenant-active-avatar').style.background = item.querySelector('.saas-tenant-avatar').style.background;
              
              // Reset items active status classes
              items.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.saas-tenant-check').style.display = 'none';
              });
              item.classList.add('active');
              item.querySelector('.saas-tenant-check').style.display = 'block';
              
              // Fetch fresh state from Supabase
              const state = await loadFromSupabase();
              
              // Silent local storage update
              originalSetItem.call(localStorage, 'supplier_audit_app_data', JSON.stringify(state));
              lastState = JSON.parse(JSON.stringify(state));
              
              // Re-hydrate dynamic master data select options
              if (typeof populateSupplierSelects === 'function') populateSupplierSelects();
              
              // Re-render active screen templates
              if (typeof renderDashboardData === 'function') renderDashboardData();
              if (typeof renderTedarikcilerData === 'function') renderTedarikcilerData();
              if (typeof renderOzetData === 'function') renderOzetData();
              if (typeof renderKriterlerData === 'function') renderKriterlerData();
              if (typeof renderKarneData === 'function') renderKarneData();
              if (typeof renderDenetimlerData === 'function') renderDenetimlerData();
              if (typeof renderDenetimPlanData === 'function') renderDenetimPlanData();
              if (typeof renderUygunsuzluklarData === 'function') renderUygunsuzluklarData();
              if (typeof renderDfaData === 'function') renderDfaData();
              if (typeof renderRiskData === 'function') renderRiskData();
              if (typeof renderIletisimData === 'function') renderIletisimData();
              if (typeof renderRaporlarData === 'function') renderRaporlarData();
              if (typeof renderDokumanlarData === 'function') renderDokumanlarData();
              if (typeof renderAyarlarData === 'function') renderAyarlarData();
              
              // Resubscribe to realtime channel with the new company ID
              subscribeToRealtime();
              
              showToast(`Aktif organizasyon değiştirildi: ${name}`, 'success');
            } catch (err) {
              console.error("Error switching company:", err);
              showToast("Şirket verileri yüklenirken hata oluştu!", 'error');
            } finally {
              // Fade out loader
              if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                  loader.style.display = 'none';
                }, 600);
              }
            }
          });
        });
      }
    })();

    // Mock Data Store - Initialized dynamically and stored in localStorage

    // Initialize LocalStorage Data Store - always reset to ensure fresh data
    function initDataStore() {
      localStorage.setItem('supplier_audit_app_data', JSON.stringify(MOCK_DATA));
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

        if (!data.duzelticiFaaliyetler || !Array.isArray(data.duzelticiFaaliyetler) || data.duzelticiFaaliyetler.length < 20) {
          data.duzelticiFaaliyetler = JSON.parse(JSON.stringify(MOCK_DATA.duzelticiFaaliyetler));
          migrated = true;
        }

        if (!data.riskDegerlendirmeleri || !Array.isArray(data.riskDegerlendirmeleri) || data.riskDegerlendirmeleri.length < 20) {
          data.riskDegerlendirmeleri = JSON.parse(JSON.stringify(MOCK_DATA.riskDegerlendirmeleri));
          migrated = true;
        }

        if (!data.messages || !Array.isArray(data.messages)) {
          data.messages = JSON.parse(JSON.stringify(MOCK_DATA.messages));
          migrated = true;
        }

        if (!data.systemNotifications || !Array.isArray(data.systemNotifications)) {
          data.systemNotifications = JSON.parse(JSON.stringify(MOCK_DATA.systemNotifications));
          migrated = true;
        }

        if (!data.reports || !Array.isArray(data.reports)) {
          data.reports = JSON.parse(JSON.stringify(MOCK_DATA.reports));
          migrated = true;
        }

        if (!data.schedules || !Array.isArray(data.schedules)) {
          data.schedules = JSON.parse(JSON.stringify(MOCK_DATA.schedules));
          migrated = true;
        }

        if (!data.documents || !Array.isArray(data.documents)) {
          data.documents = JSON.parse(JSON.stringify(MOCK_DATA.documents));
          migrated = true;
        }

        if (!data.recentDocuments || !Array.isArray(data.recentDocuments)) {
          data.recentDocuments = JSON.parse(JSON.stringify(MOCK_DATA.recentDocuments));
          migrated = true;
        }

        if (!data.settings || typeof data.settings !== 'object') {
          data.settings = JSON.parse(JSON.stringify(MOCK_DATA.settings));
          migrated = true;
        }

        if (!data.settingsLogs || !Array.isArray(data.settingsLogs)) {
          data.settingsLogs = JSON.parse(JSON.stringify(MOCK_DATA.settingsLogs));
          migrated = true;
        }

        if (!data.defProducts || !Array.isArray(data.defProducts) || data.defProducts.length === 0) {
          data.defProducts = JSON.parse(JSON.stringify(MOCK_DATA.defProducts));
          migrated = true;
        }
        if (!data.defAuditTypes || !Array.isArray(data.defAuditTypes)) {
          data.defAuditTypes = [];
          migrated = true;
        }
        if (!data.defCategories || !Array.isArray(data.defCategories) || data.defCategories.length === 0 || typeof data.defCategories[0].id !== 'number') {
          data.defCategories = JSON.parse(JSON.stringify(MOCK_DATA.defCategories));
          migrated = true;
        }
        if (!data.def_supplier_required_documents || !Array.isArray(data.def_supplier_required_documents) || data.def_supplier_required_documents.length === 0) {
          data.def_supplier_required_documents = JSON.parse(JSON.stringify(MOCK_DATA.def_supplier_required_documents));
          migrated = true;
        }

        if (!data.departments || !Array.isArray(data.departments)) {
          data.departments = [
            { id: 1, name: "Yönetim", code: "YNM", parent: "-", desc: "Üst yönetim ve idari işler", status: "Aktif" },
            { id: 2, name: "Bilgi Teknolojileri", code: "BT", parent: "Yönetim", desc: "Yazılım, donanım ve IT operasyonları", status: "Aktif" },
            { id: 3, name: "Kalite", code: "KLT", parent: "Yönetim", desc: "Kalite yönetim sistemi ve iyileştirme faaliyetleri", status: "Aktif" },
            { id: 4, name: "Üretim", code: "URE", parent: "Yönetim", desc: "Üretim planlama ve operasyonlar", status: "Aktif" },
            { id: 5, name: "Satınalma", code: "SAT", parent: "Yönetim", desc: "Satınalma ve tedarikçi yönetimi", status: "Aktif" },
            { id: 6, name: "Tedarikçi Yönetimi", code: "TDY", parent: "Satınalma", desc: "Tedarikçi değerlendirme ve yönetimi", status: "Aktif" },
            { id: 7, name: "Lojistik", code: "LJS", parent: "Yönetim", desc: "Lojistik ve sevkiyat operasyonları", status: "Aktif" },
            { id: 8, name: "İnsan Kaynakları", code: "IK", parent: "Yönetim", desc: "İK süreçleri ve personel yönetimi", status: "Aktif" },
            { id: 9, name: "Finans", code: "FNS", parent: "Yönetim", desc: "Finans ve muhasebe işlemleri", status: "Pasif" },
            { id: 10, name: "Çevre, İSG", code: "CIG", parent: "Yönetim", desc: "Çevre, İş Sağlığı ve Güvenliği", status: "Aktif" }
          ];
          migrated = true;
        }

        if (!data.roles || !Array.isArray(data.roles)) {
          data.roles = JSON.parse(JSON.stringify(MOCK_DATA.roles));
          migrated = true;
        }

        // Normalize roles permissions keys and structures to ensure standard compliance
        if (data.roles && Array.isArray(data.roles)) {
          let rolesMigrated = false;
          data.roles.forEach(role => {
            // Normalize ID
            const numId = Number(role.id);
            if (isNaN(numId) || !role.id) {
              const maxId = data.roles.map(r => Number(r.id)).filter(id => !isNaN(id));
              const nextId = maxId.length > 0 ? Math.max(...maxId) + 1 : 1;
              role.id = nextId;
              rolesMigrated = true;
            } else if (role.id !== numId) {
              role.id = numId;
              rolesMigrated = true;
            }

            // Normalize userCount
            const cleanUserCount = parseInt(role.userCount, 10);
            const finalUserCount = isNaN(cleanUserCount) ? 0 : cleanUserCount;
            if (role.userCount !== finalUserCount) {
              role.userCount = finalUserCount;
              rolesMigrated = true;
            }

            if (!role.permissions) {
              role.permissions = {};
              rolesMigrated = true;
            }
            
            // Map of old uppercase/Turkish keys to new lowercase keys
            const keyMap = {
              "Dashboard": "dashboard",
              "Tedarikçiler": "tedarikciler",
              "Performans": "performans",
              "Denetimler": "denetimler",
              "Denetim Listesi": "denetim-listesi",
              "Denetim Planı": "denetim-plani",
              "Denetim Raporları": "denetim-raporlari",
              "Uygunsuzluklar": "uygunsuzluklar",
              "Düzeltici Faaliyetler": "duzeltici-faaliyetler",
              "Risk Değerlendirme": "risk-degerlendirme"
            };

            // 1. Move old keys to lowercase keys
            Object.keys(keyMap).forEach(oldKey => {
              if (role.permissions[oldKey] !== undefined) {
                if (role.permissions[keyMap[oldKey]] === undefined) {
                  role.permissions[keyMap[oldKey]] = role.permissions[oldKey];
                }
                delete role.permissions[oldKey];
                rolesMigrated = true;
              }
            });

            // 2. Ensure all standard module keys exist with default structures
            const standardModules = [
              { key: "dashboard", canDelete: true },
              { key: "tedarikciler", canDelete: true },
              { key: "performans", canDelete: false },
              { key: "denetimler", canDelete: false },
              { key: "denetim-listesi", canDelete: true },
              { key: "denetim-plani", canDelete: true },
              { key: "denetim-raporlari", canDelete: false },
              { key: "uygunsuzluklar", canDelete: true },
              { key: "duzeltici-faaliyetler", canDelete: true },
              { key: "risk-degerlendirme", canDelete: true }
            ];

            standardModules.forEach(m => {
              if (!role.permissions[m.key]) {
                role.permissions[m.key] = { view: false, add: false, edit: false, delete: m.canDelete ? false : null, export: false };
                rolesMigrated = true;
              } else {
                const p = role.permissions[m.key];
                // Convert 'del' key to 'delete' if present
                if (p.del !== undefined) {
                  if (p.delete === undefined) {
                    p.delete = p.del;
                  }
                  delete p.del;
                  rolesMigrated = true;
                }
                // Ensure all required fields exist
                if (p.view === undefined) { p.view = false; rolesMigrated = true; }
                if (p.add === undefined) { p.add = false; rolesMigrated = true; }
                if (p.edit === undefined) { p.edit = false; rolesMigrated = true; }
                if (p.delete === undefined) { p.delete = m.canDelete ? false : null; rolesMigrated = true; }
                if (p.export === undefined) { p.export = false; rolesMigrated = true; }
              }
            });
          });
        }
        
        if (!data.kullanicilar || !Array.isArray(data.kullanicilar)) {
          data.kullanicilar = [
            { id: 1, name: "Ahmet Yılmaz", email: "ahmet.yilmaz@abc.com.tr", role: "Yönetici", department: "Yönetim", status: "Aktif", lastLogin: "28.05.2026 09:30", avatarColor: "color-1" },
            { id: 2, name: "Ayşe Kaya", email: "ayse.kaya@abc.com.tr", role: "Denetçi", department: "Kalite", status: "Aktif", lastLogin: "27.05.2026 15:45", avatarColor: "color-2" },
            { id: 3, name: "Mehmet Demir", email: "mehmet.demir@abc.com.tr", role: "Denetçi", department: "Bilgi Teknolojileri", status: "Aktif", lastLogin: "28.05.2026 08:15", avatarColor: "color-3" },
            { id: 4, name: "Fatma Şahin", email: "fatma.sahin@abc.com.tr", role: "Tedarikçi Temsilcisi", department: "Üretim", status: "Aktif", lastLogin: "26.05.2026 11:20", avatarColor: "color-4" },
            { id: 5, name: "Ali Öztürk", email: "ali.ozturk@abc.com.tr", role: "İzleyici", department: "Satınalma", status: "Pasif", lastLogin: "15.05.2026 10:00", avatarColor: "color-5" },
            { id: 6, name: "Zeynep Yurt", email: "zeynep.yurt@abc.com.tr", role: "Denetçi", department: "Kalite", status: "Aktif", lastLogin: "28.05.2026 10:05", avatarColor: "color-6" },
            { id: 7, name: "Mustafa Can", email: "mustafa.can@abc.com.tr", role: "İzleyici", department: "Lojistik", status: "Aktif", lastLogin: "25.05.2026 16:30", avatarColor: "color-7" },
            { id: 8, name: "Elif Aksoy", email: "elif.aksoy@abc.com.tr", role: "Yönetici", department: "İnsan Kaynakları", status: "Aktif", lastLogin: "28.05.2026 09:00", avatarColor: "color-8" },
            { id: 9, name: "Caner Şen", email: "caner.sen@abc.com.tr", role: "Tedarikçi Temsilcisi", department: "Tedarikçi Yönetimi", status: "Pasif", lastLogin: "10.05.2026 14:15", avatarColor: "color-9" },
            { id: 10, name: "Selin Bakır", email: "selin.bakir@abc.com.tr", role: "Denetçi", department: "Çevre, İSG", status: "Aktif", lastLogin: "27.05.2026 17:00", avatarColor: "color-10" }
          ];
          migrated = true;
        }

        if (!data.surecEditorFlowchart || typeof data.surecEditorFlowchart !== 'object') {
          data.surecEditorFlowchart = {
            lanes: [
              { id: "lane-1", title: "Süreç Sahibi", color: "blue", order: 0, height: 180 },
              { id: "lane-2", title: "Süreç Ekibi", color: "green", order: 1, height: 180 },
              { id: "lane-3", title: "İlgili Birimler", color: "orange", order: 2, height: 180 },
              { id: "lane-4", title: "Yönetim", color: "purple", order: 3, height: 180 }
            ],
            nodes: [
              { id: "node-1", type: "start", label: "Kapsam Belirleme ve Planlama", code: "BAŞLA", laneId: "lane-1", x: 80, y: 60, responsible: "Yönetici" },
              { id: "node-2", type: "process", label: "Risk Değerlendirmesi", code: "S-1", laneId: "lane-2", x: 260, y: 240, responsible: "Denetçi" },
              { id: "node-3", type: "process", label: "Kontrollerin Belirlenmesi", code: "S-2", laneId: "lane-2", x: 480, y: 240, responsible: "Denetçi" },
              { id: "node-4", type: "process", label: "Uygulama Planı Oluşturma", code: "S-3", laneId: "lane-2", x: 700, y: 240, responsible: "Denetçi" },
              { id: "node-5", type: "process", label: "Kontrollerin Uygulanması", code: "S-4", laneId: "lane-3", x: 700, y: 420, responsible: "İlgili Departmanlar" },
              { id: "node-6", type: "process", label: "İzleme ve Ölçüm", code: "S-5", laneId: "lane-3", x: 920, y: 420, responsible: "Kalite" },
              { id: "node-7", type: "decision", label: "Değerlendirme Sonucu Uygun mu?", code: "K-1", laneId: "lane-3", x: 1140, y: 400, responsible: "Kalite" },
              { id: "node-8", type: "process", label: "Performans Değerlendirme ve Raporlama", code: "S-6", laneId: "lane-2", x: 1140, y: 240, responsible: "Denetçi" },
              { id: "node-9", type: "subprocess", label: "Yönetimin Gözden Geçirmesi", code: "AS-1", laneId: "lane-4", x: 1360, y: 600, responsible: "Yönetici" },
              { id: "node-10", type: "start", label: "Bitiş", code: "BİTİR", laneId: "lane-1", x: 1480, y: 60, responsible: "Yönetici" }
            ],
            connections: [
              { sourceId: "node-1", targetId: "node-2", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-2", targetId: "node-3", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-3", targetId: "node-4", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-4", targetId: "node-5", sourceAnchor: "Bottom", targetAnchor: "Top" },
              { sourceId: "node-5", targetId: "node-6", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-6", targetId: "node-7", sourceAnchor: "Right", targetAnchor: "Left" },
              { sourceId: "node-7", targetId: "node-8", sourceAnchor: "Top", targetAnchor: "Bottom", label: "Evet" },
              { sourceId: "node-7", targetId: "node-5", sourceAnchor: "Left", targetAnchor: "Bottom", label: "Hayır" },
              { sourceId: "node-8", targetId: "node-9", sourceAnchor: "Right", targetAnchor: "Top" },
              { sourceId: "node-9", targetId: "node-10", sourceAnchor: "Top", targetAnchor: "Bottom" }
            ]
          };
          migrated = true;
        }
        
        // Soru Havuzu seed
        if (!data.soruHavuzu || !Array.isArray(data.soruHavuzu) || data.soruHavuzu.length === 0) {
          data.soruHavuzu = JSON.parse(JSON.stringify(MOCK_DATA.soruHavuzu || []));
          migrated = true;
        }

        // Varlık Yönetimi seed
        if (!data.varlikYonetimi || !data.varlikYonetimi.gruplar || data.varlikYonetimi.gruplar.length < 12) {
          data.varlikYonetimi = JSON.parse(JSON.stringify(MOCK_DATA.varlikYonetimi || {}));
          migrated = true;
        } else {
          if (!data.varlikYonetimi.lokasyonlar || data.varlikYonetimi.lokasyonlar.length === 0) {
            data.varlikYonetimi.lokasyonlar = JSON.parse(JSON.stringify(MOCK_DATA.varlikYonetimi.lokasyonlar || []));
            migrated = true;
          }
          if (!data.varlikYonetimi.sahipler || data.varlikYonetimi.sahipler.length === 0) {
            data.varlikYonetimi.sahipler = JSON.parse(JSON.stringify(MOCK_DATA.varlikYonetimi.sahipler || []));
            migrated = true;
          }
        }

        // Projeler seed
        if (!data.projeler || !Array.isArray(data.projeler) || data.projeler.length === 0) {
          data.projeler = JSON.parse(JSON.stringify(MOCK_DATA.projeler || []));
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

    function saveData(data) {
      localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
    }


// ==========================================================================
// RELATION ENGINE & VALIDATIONS (centralized logic)
// ==========================================================================

const DbRelations = {
  /**
   * Check if a supplier can be deleted safely without violating relationship constraints.
   * @param {number|string} id - Supplier ID
   * @returns {{ allowed: boolean, reason?: string }}
   */
  canDeleteSupplier(id) {
    const data = getData();
    const supplier = data.suppliers.find(s => s.id === id);
    if (!supplier) return { allowed: true };

    const linkedAudits = (data.audits || []).filter(a => a.supplierId === id || a.supplier === supplier.name);
    const linkedNcs = (data.uygunsuzluklar || []).filter(nc => nc.supplierId === id || nc.supplier === supplier.name);
    const linkedRisks = (data.riskDegerlendirmeleri || []).filter(r => r.supplierId === id || r.supplierName === supplier.name);
    const linkedDfas = (data.duzelticiFaaliyetler || []).filter(dfa => dfa.supplierName === supplier.name);

    if (linkedAudits.length > 0 || linkedNcs.length > 0 || linkedRisks.length > 0 || linkedDfas.length > 0) {
      const details = [];
      if (linkedAudits.length > 0) details.push(`${linkedAudits.length} denetim kaydı`);
      if (linkedNcs.length > 0) details.push(`${linkedNcs.length} uygunsuzluk`);
      if (linkedRisks.length > 0) details.push(`${linkedRisks.length} risk`);
      if (linkedDfas.length > 0) details.push(`${linkedDfas.length} düzeltici faaliyet`);
      
      return {
        allowed: false,
        reason: `Bu tedarikçiye bağlı ${details.join(', ')} bulunmaktadır. Önce ilişkili kayıtları silmeli veya tedarikçiyi pasife almalısınız.`
      };
    }
    return { allowed: true };
  },

  /**
   * Check if an audit type can be deleted safely.
   */
  canDeleteAuditType(id) {
    const data = getData();
    const auditType = data.defAuditTypes.find(t => t.id === id);
    if (!auditType) return { allowed: true };

    const linkedTemplates = (data.defAuditTemplates || []).filter(t => t.typeId === id || t.type === auditType.id);
    const linkedAudits = (data.audits || []).filter(a => a.type === auditType.tr || a.type === auditType.id);

    if (linkedTemplates.length > 0 || linkedAudits.length > 0) {
      const details = [];
      if (linkedTemplates.length > 0) details.push(`${linkedTemplates.length} şablon`);
      if (linkedAudits.length > 0) details.push(`${linkedAudits.length} denetim kaydı`);
      return {
        allowed: false,
        reason: `Bu denetim türü ${details.join(' ve ')} tarafından kullanılmaktadır.`
      };
    }
    return { allowed: true };
  },

  /**
   * Check if a location can be deleted safely.
   */
  canDeleteLocation(id) {
    const data = getData();
    const location = (data.varlikYonetimi?.lokasyonlar || []).find(l => l.id === id) || (data.defLocations || []).find(l => l.id === id);
    if (!location) return { allowed: true };

    const locName = location.name || location.tr || location.val;
    const linkedAssets = (data.varlikYonetimi?.envanter || []).filter(a => a.locationId === id || a.location === locName || a.lokasyon === locName);
    if (linkedAssets.length > 0) {
      return {
        allowed: false,
        reason: `Bu lokasyona atanmış ${linkedAssets.length} adet varlık bulunmaktadır.`
      };
    }
    return { allowed: true };
  },

  /**
   * Check if an asset group can be deleted safely.
   */
  canDeleteAssetGroup(id) {
    const data = getData();
    const group = data.varlikYonetimi?.gruplar?.find(g => g.id === id);
    if (!group) return { allowed: true };

    const groupName = group.name || group.tr || group.val;
    const linkedAssets = (data.varlikYonetimi?.envanter || []).filter(a => a.groupId === id || a.group === groupName || a.grup === groupName);
    if (linkedAssets.length > 0) {
      return {
        allowed: false,
        reason: `Bu gruba ait ${linkedAssets.length} adet varlık envanterde bulunmaktadır.`
      };
    }
    return { allowed: true };
  },

  /**
   * Propagate supplier name update to linked entities.
   */
  updateSupplierRelations(oldName, newName, supplierId) {
    const data = getData();
    let updated = false;

    (data.audits || []).forEach(a => {
      if (a.supplier === oldName || a.supplierId === supplierId) {
        a.supplier = newName;
        updated = true;
      }
    });

    (data.uygunsuzluklar || []).forEach(nc => {
      if (nc.supplier === oldName || nc.supplierId === supplierId) {
        nc.supplier = newName;
        updated = true;
      }
    });

    (data.riskDegerlendirmeleri || []).forEach(r => {
      if (r.supplierName === oldName || r.supplierId === supplierId) {
        r.supplierName = newName;
        updated = true;
      }
    });

    (data.duzelticiFaaliyetler || []).forEach(dfa => {
      if (dfa.supplierName === oldName) {
        dfa.supplierName = newName;
        updated = true;
      }
    });

    if (updated) {
      saveData(data);
      console.log(`Propagated supplier name change from "${oldName}" to "${newName}" across related tables.`);
    }
  }
};

// Export to window object
window.DbRelations = DbRelations;
