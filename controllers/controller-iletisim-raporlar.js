// ==========================================================================
// ILETISIM RAPORLAR CONTROLLER
// ==========================================================================



    // ==========================================
    // İLETİŞİM & BİLDİRİMLER CORE FUNCTIONS
    // ==========================================
    function renderIletisimData() {
      const data = getData();
      
      // Calculate dynamic numbers
      const unreadCount = data.messages.filter(m => m.folder === 'gelen' && m.unread).length;
      
      // Folders Count Offsets
      const countGelen = 14 + unreadCount;
      const countGonderilen = 71 + data.messages.filter(m => m.folder === 'gonderilen').length;
      const countTaslaklar = 4 + data.messages.filter(m => m.folder === 'taslaklar').length;
      const countArsiv = 34 + data.messages.filter(m => m.folder === 'arsiv').length;
      const countCop = 1 + data.messages.filter(m => m.folder === 'cop').length;
      
      // Labels Count Offsets
      const labelDenetim = 26 + data.messages.filter(m => m.tag === 'denetim').length;
      const labelUyg = 23 + data.messages.filter(m => m.tag === 'uygunsuzluk').length;
      const labelCapa = 17 + data.messages.filter(m => m.tag === 'düzeltici-faaliyet').length;
      const labelGenel = 29 + data.messages.filter(m => m.tag === 'genel').length;
      const labelDiger = 26 + data.messages.filter(m => m.tag === 'diğer').length;
      
      // KPIs
      const totalMessages = 128 - 12 + data.messages.length;
      const totalUnread = 16 - 2 + data.messages.filter(m => m.unread).length;
      const pendingReplies = 6 + unreadCount;
      const totalSent = countGonderilen;
      
      // Update DOM for folder counts
      const elGelen = document.getElementById('count-gelen');
      if (elGelen) elGelen.textContent = countGelen;
      const elGonderilen = document.getElementById('count-gonderilen');
      if (elGonderilen) elGonderilen.textContent = countGonderilen;
      const elTaslaklar = document.getElementById('count-taslaklar');
      if (elTaslaklar) elTaslaklar.textContent = countTaslaklar;
      const elArsiv = document.getElementById('count-arsiv');
      if (elArsiv) elArsiv.textContent = countArsiv;
      const elCop = document.getElementById('count-cop');
      if (elCop) elCop.textContent = countCop;
      
      // Update DOM for labels counts
      const elLabelDenetim = document.getElementById('label-count-denetim');
      if (elLabelDenetim) elLabelDenetim.textContent = labelDenetim;
      const elLabelUyg = document.getElementById('label-count-uygunsuzluk');
      if (elLabelUyg) elLabelUyg.textContent = labelUyg;
      const elLabelCapa = document.getElementById('label-count-capa');
      if (elLabelCapa) elLabelCapa.textContent = labelCapa;
      const elLabelGenel = document.getElementById('label-count-genel');
      if (elLabelGenel) elLabelGenel.textContent = labelGenel;
      const elLabelDiger = document.getElementById('label-count-diger');
      if (elLabelDiger) elLabelDiger.textContent = labelDiger;
      
      // Update DOM for KPIs
      const elKpiTotal = document.getElementById('kpi-total-messages');
      if (elKpiTotal) elKpiTotal.textContent = totalMessages;
      const elKpiUnread = document.getElementById('kpi-unread-messages');
      if (elKpiUnread) elKpiUnread.textContent = totalUnread;
      const elKpiPending = document.getElementById('kpi-pending-replies');
      if (elKpiPending) elKpiPending.textContent = pendingReplies;
      const elKpiSent = document.getElementById('kpi-sent-messages');
      if (elKpiSent) elKpiSent.textContent = totalSent;
      const elKpiNotif = document.getElementById('kpi-total-notifications');
      if (elKpiNotif) elKpiNotif.textContent = 54;
      
      // Filter Messages List
      let filtered = data.messages;
      
      // Folder filter
      if (iletisimActiveFolder) {
        filtered = filtered.filter(m => m.folder === iletisimActiveFolder);
      }
      
      // Label filter
      if (iletisimActiveLabel) {
        filtered = filtered.filter(m => m.tag === iletisimActiveLabel);
      }
      
      // Search filter
      if (iletisimSearchQuery) {
        const query = iletisimSearchQuery.toLowerCase();
        filtered = filtered.filter(m => 
          (m.sender && m.sender.toLowerCase().includes(query)) ||
          (m.company && m.company.toLowerCase().includes(query)) ||
          (m.subject && m.subject.toLowerCase().includes(query)) ||
          (m.body && m.body.toLowerCase().includes(query))
        );
      }
      
      // Status filter
      if (iletisimStatusFilter === 'unread') {
        filtered = filtered.filter(m => m.unread);
      } else if (iletisimStatusFilter === 'read') {
        filtered = filtered.filter(m => !m.unread);
      }
      
      // Sort filter
      if (iletisimSortFilter === 'newest') {
        filtered.sort((a, b) => b.id - a.id);
      } else {
        filtered.sort((a, b) => a.id - b.id);
      }
      
      // Pagination
      const totalFiltered = filtered.length;
      const totalPages = Math.ceil(totalFiltered / iletisimPageSize) || 1;
      if (iletisimCurrentPage > totalPages) {
        iletisimCurrentPage = totalPages;
      }
      
      const startIdx = (iletisimCurrentPage - 1) * iletisimPageSize;
      const endIdx = startIdx + iletisimPageSize;
      const paginated = filtered.slice(startIdx, endIdx);
      
      // Update Pagination Text
      const fromText = totalFiltered === 0 ? 0 : startIdx + 1;
      const toText = Math.min(endIdx, totalFiltered);
      const elPaginationText = document.getElementById('iletisim-pagination-text');
      if (elPaginationText) {
        elPaginationText.textContent = `${fromText}-${toText} / ${totalFiltered} ileti`;
      }
      
      // Render List
      const listContainer = document.getElementById('iletisim-message-list');
      if (listContainer) {
        listContainer.innerHTML = '';
        
        if (paginated.length === 0) {
          listContainer.innerHTML = `
            <div class="u-12d1e873">
              <i data-lucide="mail-warning" class="u-d1d3b3a0"></i>
              <span class="u-645e8233">İleti bulunamadı.</span>
            </div>
          `;
          lucide.createIcons();
        } else {
          paginated.forEach(m => {
            const isSelected = m.id === iletisimActiveMessageId;
            const unreadClass = m.unread ? 'unread' : '';
            const activeClass = isSelected ? 'active' : '';
            
            const starIcon = m.starred ? 'star' : 'star';
            const starStyle = m.starred ? 'fill: #f59e0b; color: #f59e0b;' : 'color: var(--text-light);';
            
            const tagLabel = m.tag.charAt(0).toUpperCase() + m.tag.slice(1);
            const paperclipHTML = m.attachment ? `<i data-lucide="paperclip" class="u-4b7c2846"></i>` : '';
            
            listContainer.innerHTML += `
              <div class="iletisim-message-item ${unreadClass} ${activeClass}" data-id="${m.id}">
                <div class="iletisim-msg-header">
                  <span class="iletisim-msg-sender">${m.sender} <span class="u-66b4595b">(${m.company})</span></span>
                  <span class="iletisim-msg-time">${m.date} ${m.time}</span>
                </div>
                <div class="iletisim-msg-subject">${m.subject}</div>
                <div class="iletisim-msg-snippet">${m.snippet}</div>
                <div class="iletisim-msg-footer">
                  <span class="iletisim-msg-tag-badge ${m.tag}">${tagLabel}</span>
                  <div class="u-6b551596">
                    ${paperclipHTML}
                    <button class="iletisim-btn-star u-fbec4bc1" data-id="${m.id}">
                      <i data-lucide="${starIcon}" style="width: 13px; height: 13px; ${starStyle}"></i>
                    </button>
                  </div>
                </div>
              </div>
            `;
          });
          lucide.createIcons();
        }
      }
      
      // Render Message Details Pane
      renderMessageDetails(data);
      
      // Render Notifications Pane
      renderNotificationsPane(data);
    }

    function renderMessageDetails(data) {
      const detailsContainer = document.getElementById('iletisim-message-details');
      if (!detailsContainer) return;
      
      if (!iletisimActiveMessageId) {
        detailsContainer.innerHTML = `
          <div class="iletisim-details-empty">
            <i data-lucide="mail"></i>
            <h3 class="u-904e64a2">İleti Seçilmedi</h3>
            <p class="u-cb811e12">Detayları ve yazışma geçmişini görüntülemek için listeden bir ileti seçin.</p>
          </div>
        `;
        lucide.createIcons();
        return;
      }
      
      const m = data.messages.find(x => x.id === iletisimActiveMessageId);
      if (!m) {
        iletisimActiveMessageId = null;
        renderMessageDetails(data);
        return;
      }
      
      const starStyle = m.starred ? 'fill: #f59e0b; color: #f59e0b;' : 'color: var(--text-muted);';
      const tagLabel = m.tag.charAt(0).toUpperCase() + m.tag.slice(1);
      
      // Build attachment card
      let attachmentHTML = '';
      if (m.attachment) {
        attachmentHTML = `
          <div class="iletisim-attachment-card u-4de99d3b">
            <div class="iletisim-attachment-info">
              <i data-lucide="file-text"></i>
              <div class="u-13db757b">
                <div class="iletisim-attachment-name" title="${m.attachment.name}">${m.attachment.name}</div>
                <div class="iletisim-attachment-size">${m.attachment.size}</div>
              </div>
            </div>
            <a href="#" class="iletisim-attachment-download" onclick="event.preventDefault(); alert('${m.attachment.name} dosyası başarıyla indirildi.');">
              <i data-lucide="download" class="u-f7ed2d8f"></i>
            </a>
          </div>
        `;
      }
      
      detailsContainer.innerHTML = `
        <div class="iletisim-details-header">
          <div class="iletisim-details-title-row">
            <h2 class="iletisim-details-subject">${m.subject}</h2>
            <div class="iletisim-details-actions">
              <button class="iletisim-details-btn iletisim-btn-star u-5e361a41" data-id="${m.id}" title="Yıldızla">
                <i data-lucide="star" style="width: 14px; height: 14px; ${starStyle}"></i>
              </button>
              <button class="iletisim-details-btn u-5e361a41" title="İletişimi Yanıtla" onclick="const ta = document.getElementById('reply-textarea'); if(ta) ta.focus();">
                <i data-lucide="corner-up-left" class="u-9e595149"></i>
              </button>
              <button class="iletisim-details-btn u-5e361a41" title="Diğer Aksiyonlar">
                <i data-lucide="more-vertical" class="u-9e595149"></i>
              </button>
            </div>
          </div>
          
          <div class="iletisim-details-sender-row">
            <div class="iletisim-details-avatar">${m.avatarInitials}</div>
            <div class="iletisim-details-sender-info">
              <span class="iletisim-details-sender-name">${m.sender}</span>
              <span class="iletisim-details-sender-meta">Kimden: ${m.company} &lt;${m.sender.toLowerCase().replace(/[^a-z]/g, '')}@${m.company.toLowerCase().split(' ')[0]}.com&gt;</span>
              <span class="iletisim-details-sender-meta u-69c788db">Kategori: <span class="iletisim-msg-tag-badge ${m.tag} u-8cd78489">${tagLabel}</span></span>
            </div>
            <div class="iletisim-details-date">${m.date} ${m.time}</div>
          </div>
        </div>
        
        <div class="iletisim-details-body">
          <div class="iletisim-details-message-text">${m.body.replace(/\n/g, '<br>')}</div>
          ${attachmentHTML}
        </div>
        
        <div class="iletisim-reply-editor-wrapper">
          <div class="iletisim-reply-tabs">
            <span class="iletisim-reply-tab active">Hızlı Yanıt</span>
            <span class="iletisim-reply-tab" onclick="alert('Tam ekran editör modu gelecek fazda aktif edilecektir.');">Tümünü Yanıtla</span>
          </div>
          <textarea class="iletisim-reply-textarea" id="reply-textarea" placeholder="Yanıtınızı detaylıca yazın..."></textarea>
          <div class="iletisim-reply-actions">
            <div class="iletisim-reply-toolbar">
              <button class="iletisim-reply-tool-btn u-5e361a41" title="Dosya Ekle" onclick="alert('Dosya eki seçimi yapabilirsiniz.');">
                <i data-lucide="paperclip" class="u-9e595149"></i>
              </button>
              <button class="iletisim-reply-tool-btn u-5e361a41" title="Emoji Ekle" onclick="alert('Emoji klavyesi açıldı.');">
                <i data-lucide="smile" class="u-9e595149"></i>
              </button>
            </div>
            <button class="btn btn-primary u-47430249" id="iletisim-btn-send-reply">
              <i data-lucide="send" class="u-aab39b45"></i>
              <span>Gönder</span>
            </button>
          </div>
        </div>
      `;
      
      lucide.createIcons();
    }

    function renderNotificationsPane(data) {
      const grid = document.getElementById('iletisim-notifications-grid');
      if (!grid) return;
      
      grid.innerHTML = '';
      
      (data.systemNotifications || []).forEach(n => {
        grid.innerHTML += `
          <div class="iletisim-notif-card">
            <div class="iletisim-notif-icon ${n.color}">
              <i data-lucide="${n.icon}" class="u-9e595149"></i>
            </div>
            <div class="iletisim-notif-content">
              <span class="iletisim-notif-text" title="${n.text}">${n.text}</span>
              <span class="iletisim-notif-time">${n.time}</span>
            </div>
          </div>
        `;
      });
      lucide.createIcons();
    }

    function initIletisimEvents() {
      // 1. Folders navigation
      const folderItems = document.querySelectorAll('#iletisim-folders-list .iletisim-folder-item');
      folderItems.forEach(item => {
        item.addEventListener('click', () => {
          folderItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          
          // Clear labels active state
          document.querySelectorAll('#iletisim-labels-list .iletisim-label-item').forEach(l => l.classList.remove('active'));
          
          iletisimActiveFolder = item.getAttribute('data-folder');
          iletisimActiveLabel = null;
          iletisimCurrentPage = 1;
          iletisimActiveMessageId = null;
          renderIletisimData();
        });
      });
      
      // 2. Labels navigation
      const labelItems = document.querySelectorAll('#iletisim-labels-list .iletisim-label-item');
      labelItems.forEach(item => {
        item.addEventListener('click', () => {
          labelItems.forEach(i => i.classList.remove('active'));
          item.classList.add('active');
          
          // Clear folder active state
          folderItems.forEach(f => f.classList.remove('active'));
          
          iletisimActiveFolder = null;
          iletisimActiveLabel = item.getAttribute('data-label');
          iletisimCurrentPage = 1;
          iletisimActiveMessageId = null;
          renderIletisimData();
        });
      });
      
      // 3. Search input
      const searchInput = document.getElementById('iletisim-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          iletisimSearchQuery = e.target.value;
          iletisimCurrentPage = 1;
          renderIletisimData();
        });
      }
      
      // 4. Status filter
      const statusSelect = document.getElementById('iletisim-filter-status');
      if (statusSelect) {
        statusSelect.addEventListener('change', (e) => {
          iletisimStatusFilter = e.target.value;
          iletisimCurrentPage = 1;
          renderIletisimData();
        });
      }
      
      // 5. Sort filter
      const sortSelect = document.getElementById('iletisim-filter-sort');
      if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
          iletisimSortFilter = e.target.value;
          iletisimCurrentPage = 1;
          renderIletisimData();
        });
      }
      
      // 6. Page Size
      const sizeSelect = document.getElementById('iletisim-page-size');
      if (sizeSelect) {
        sizeSelect.addEventListener('change', (e) => {
          iletisimPageSize = parseInt(e.target.value, 10);
          iletisimCurrentPage = 1;
          renderIletisimData();
        });
      }
      
      // 7. Prev / Next Pagination
      const prevBtn = document.getElementById('iletisim-prev-page');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (iletisimCurrentPage > 1) {
            iletisimCurrentPage--;
            renderIletisimData();
          }
        });
      }
      
      const nextBtn = document.getElementById('iletisim-next-page');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const data = getData();
          let filtered = data.messages;
          if (iletisimActiveFolder) filtered = filtered.filter(m => m.folder === iletisimActiveFolder);
          if (iletisimActiveLabel) filtered = filtered.filter(m => m.tag === iletisimActiveLabel);
          if (iletisimSearchQuery) {
            const q = iletisimSearchQuery.toLowerCase();
            filtered = filtered.filter(m => 
              (m.sender && m.sender.toLowerCase().includes(q)) || 
              (m.company && m.company.toLowerCase().includes(q)) ||
              (m.subject && m.subject.toLowerCase().includes(q))
            );
          }
          if (iletisimStatusFilter === 'unread') filtered = filtered.filter(m => m.unread);
          if (iletisimStatusFilter === 'read') filtered = filtered.filter(m => !m.unread);
          
          const maxPages = Math.ceil(filtered.length / iletisimPageSize) || 1;
          if (iletisimCurrentPage < maxPages) {
            iletisimCurrentPage++;
            renderIletisimData();
          }
        });
      }
      
      // 8. Click Message Item in list (delegated event)
      const listContainer = document.getElementById('iletisim-message-list');
      if (listContainer) {
        listContainer.addEventListener('click', (e) => {
          const item = e.target.closest('.iletisim-message-item');
          const starBtn = e.target.closest('.iletisim-btn-star');
          
          if (starBtn) {
            e.stopPropagation();
            const id = parseInt(starBtn.getAttribute('data-id'), 10);
            toggleMessageStar(id);
            return;
          }
          
          if (item) {
            const id = parseInt(item.getAttribute('data-id'), 10);
            selectMessage(id);
          }
        });
      }
      
      // 9. Reply Editor Event (delegated event on details pane)
      const detailsContainer = document.getElementById('iletisim-message-details');
      if (detailsContainer) {
        detailsContainer.addEventListener('click', (e) => {
          const sendReplyBtn = e.target.closest('#iletisim-btn-send-reply');
          const starBtn = e.target.closest('.iletisim-btn-star');
          
          if (starBtn) {
            const id = parseInt(starBtn.getAttribute('data-id'), 10);
            toggleMessageStar(id);
            return;
          }
          
          if (sendReplyBtn) {
            sendQuickReply();
          }
        });
      }
      
      // 10. Compose message modal selectors
      const composeBtn = document.getElementById('iletisim-btn-compose');
      const composeModal = document.getElementById('compose-message-modal');
      const composeClose = document.getElementById('compose-modal-close');
      const composeCancel = document.getElementById('compose-btn-cancel');
      const composeSend = document.getElementById('compose-btn-send');
      
      // Real-time character counter
      const elBody = document.getElementById('compose-body');
      const elCharCount = document.getElementById('compose-char-count');
      if (elBody && elCharCount) {
        elBody.addEventListener('input', () => {
          elCharCount.textContent = elBody.value.length;
        });
      }
      
      // Upload Zone & File selection
      const uploadZone = document.getElementById('compose-upload-zone');
      const fileInput = document.getElementById('compose-attachment');
      const uploadZoneText = document.getElementById('compose-upload-zone-text');
      
      if (uploadZone && fileInput) {
        uploadZone.addEventListener('click', () => {
          fileInput.click();
        });
        
        fileInput.addEventListener('change', () => {
          if (fileInput.files && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const sizeKB = Math.round(file.size / 1024);
            const sizeStr = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
            if (uploadZoneText) {
              uploadZoneText.innerHTML = `<span class="u-b72c07fb"><i data-lucide="file-check" class="u-fe2af86f"></i> ${file.name} (${sizeStr})</span>`;
              if (window.lucide) window.lucide.createIcons();
            }
          } else {
            if (uploadZoneText) {
              uploadZoneText.textContent = 'Dosya eklemek için sürükleyin veya tıklayın';
            }
          }
        });
      }
      
      if (composeBtn && composeModal) {
        composeBtn.addEventListener('click', () => {
          // Fill suppliers dropdown
          const data = getData();
          const supplierSelect = document.getElementById('compose-supplier');
          if (supplierSelect) {
            supplierSelect.innerHTML = '';
            (data.suppliers || []).forEach(s => {
              supplierSelect.innerHTML += `<option value="${s.id}">${s.name} (${s.category})</option>`;
            });
          }
          
          // Clear inputs
          const elSubject = document.getElementById('compose-subject');
          if (elSubject) elSubject.value = '';
          if (elBody) {
            elBody.value = '';
            if (elCharCount) elCharCount.textContent = '0';
          }
          if (fileInput) fileInput.value = '';
          if (uploadZoneText) {
            uploadZoneText.textContent = 'Dosya eklemek için sürükleyin veya tıklayın';
          }
          const elTag = document.getElementById('compose-tag');
          if (elTag) elTag.value = 'genel';
          const elPriority = document.getElementById('compose-high-priority');
          if (elPriority) elPriority.checked = false;
          
          composeModal.classList.add('active');
          
          // Recreate Lucide Icons inside modal
          setTimeout(() => {
            if (window.lucide) window.lucide.createIcons();
          }, 50);
        });
      }
      
      const closeModal = () => {
        if (composeModal) composeModal.classList.remove('active');
      };
      
      if (composeClose) composeClose.addEventListener('click', closeModal);
      if (composeCancel) composeCancel.addEventListener('click', closeModal);
      
      if (composeSend) {
        composeSend.addEventListener('click', () => {
          const elSupplier = document.getElementById('compose-supplier');
          const elSubject = document.getElementById('compose-subject');
          const elTag = document.getElementById('compose-tag');
          
          if (!elSupplier || !elSubject || !elBody || !elTag) return;
          
          const supplierId = parseInt(elSupplier.value, 10);
          const subject = elSubject.value.trim();
          const body = elBody.value.trim();
          const tag = elTag.value;
          
          if (!subject || !body) {
            // Premium notification toast for errors too!
            const errToast = document.createElement('div');
            errToast.style.position = 'fixed';
            errToast.style.bottom = '24px';
            errToast.style.right = '24px';
            errToast.style.backgroundColor = '#ef4444';
            errToast.style.color = '#fff';
            errToast.style.padding = '14px 24px';
            errToast.style.borderRadius = '10px';
            errToast.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)';
            errToast.style.display = 'flex';
            errToast.style.alignItems = 'center';
            errToast.style.gap = '10px';
            errToast.style.zIndex = '9999';
            errToast.style.fontWeight = '600';
            errToast.style.fontSize = '13.5px';
            errToast.style.animation = 'slideIn 0.3s ease forwards';
            errToast.innerHTML = `
              <i data-lucide="alert-triangle" class="u-e2cb9d26"></i>
              <span>Lütfen konu başlığı ve ileti içeriği alanlarını doldurun!</span>
            `;
            document.body.appendChild(errToast);
            if (window.lucide) window.lucide.createIcons();
            setTimeout(() => {
              errToast.style.animation = 'fadeOut 0.4s ease forwards';
              setTimeout(() => errToast.remove(), 400);
            }, 3000);
            return;
          }
          
          const data = getData();
          const supplier = data.suppliers.find(x => x.id === supplierId);
          if (!supplier) return;
          
          // Add message to gonderilen
          const newId = Math.max(0, ...data.messages.map(m => m.id)) + 1;
          
          let attachment = null;
          if (fileInput && fileInput.files && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const sizeKB = Math.round(file.size / 1024);
            const sizeStr = sizeKB > 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;
            attachment = { name: file.name, size: sizeStr };
          }
          
          const now = new Date();
          const dateStr = now.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
          const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
          
          const newMsg = {
            id: newId,
            folder: "gonderilen",
            unread: false,
            starred: false,
            tag: tag,
            sender: "Ahmet Yılmaz",
            company: supplier.name,
            avatarInitials: "AY",
            subject: subject,
            date: dateStr,
            time: timeStr,
            snippet: body.length > 40 ? body.slice(0, 40) + '...' : body,
            body: body,
            attachment: attachment
          };
          
          data.messages.push(newMsg);
          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
          
          closeModal();
          
          // Premium success floating toast
          const toast = document.createElement('div');
          toast.style.position = 'fixed';
          toast.style.bottom = '24px';
          toast.style.right = '24px';
          toast.style.backgroundColor = '#10b981';
          toast.style.color = '#fff';
          toast.style.padding = '14px 24px';
          toast.style.borderRadius = '10px';
          toast.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)';
          toast.style.display = 'flex';
          toast.style.alignItems = 'center';
          toast.style.gap = '10px';
          toast.style.zIndex = '9999';
          toast.style.fontWeight = '600';
          toast.style.fontSize = '13.5px';
          toast.style.animation = 'slideIn 0.3s ease forwards';
          toast.innerHTML = `
            <i data-lucide="check-circle" class="u-e2cb9d26"></i>
            <span>Yeni ileti tedarikçiye başarıyla gönderildi!</span>
          `;
          document.body.appendChild(toast);
          
          if (window.lucide) {
            window.lucide.createIcons();
          }
          
          setTimeout(() => {
            toast.style.animation = 'fadeOut 0.4s ease forwards';
            setTimeout(() => toast.remove(), 400);
          }, 3500);
          
          // Switch to Gonderilen folder to view sent message
          iletisimActiveFolder = 'gonderilen';
          iletisimActiveLabel = null;
          iletisimCurrentPage = 1;
          iletisimActiveMessageId = newId;
          
          // Highlight active folder in sidebar
          document.querySelectorAll('#iletisim-folders-list .iletisim-folder-item').forEach(f => {
            if (f.getAttribute('data-folder') === 'gonderilen') f.classList.add('active');
            else f.classList.remove('active');
          });
          document.querySelectorAll('#iletisim-labels-list .iletisim-label-item').forEach(l => l.classList.remove('active'));
          
          renderIletisimData();
        });
      }
      
      // 11. Son Bildirimler "Tüm Bildirimleri Görüntüle" link
      const notifAllLink = document.getElementById('iletisim-notif-all');
      if (notifAllLink) {
        notifAllLink.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Tüm bildirimler listesi gelecek fazda ayrı bir raporlama modülü olarak sunulacaktır.');
        });
      }
    }
    
    // Toggle Star Helper
    function toggleMessageStar(id) {
      const data = getData();
      const m = data.messages.find(x => x.id === id);
      if (m) {
        m.starred = !m.starred;
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        renderIletisimData();
      }
    }
    
    // Select Message Helper
    function selectMessage(id) {
      const data = getData();
      const m = data.messages.find(x => x.id === id);
      if (m) {
        iletisimActiveMessageId = id;
        if (m.unread) {
          m.unread = false;
          localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        }
        renderIletisimData();
      }
    }
    
    // Send Quick Reply Helper
    function sendQuickReply() {
      const textarea = document.getElementById('reply-textarea');
      if (!textarea) return;
      
      const replyText = textarea.value.trim();
      if (!replyText) {
        alert('Lütfen yanıt içeriği yazın.');
        return;
      }
      
      const data = getData();
      const m = data.messages.find(x => x.id === iletisimActiveMessageId);
      if (!m) return;
      
      // Simulate appending the reply to the message body as a thread
      const now = new Date();
      const dateStr = now.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
      
      const threadHeader = `\n\n-------------------\nKimden: Ahmet Yılmaz (Tedarikçi Portalı)\nTarih: ${dateStr} ${timeStr}\n\n`;
      m.body = m.body + threadHeader + replyText;
      
      // Update snippet
      m.snippet = replyText.length > 40 ? replyText.slice(0, 40) + '...' : replyText;
      
      localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
      
      textarea.value = '';
      alert('Yanıtınız başarıyla gönderildi.');
      
      renderIletisimData();
    }

    // ==========================================
    // RAPORLAR (REPORTS) MODULE CONTROLLER
    // ==========================================

    function renderRaporlarData() {
      const data = getData();
      
      // Calculate KPI values
      const totalCount = data.reports.length;
      const completedCount = data.reports.filter(r => r.status === 'Tamamlandı').length;
      const draftCount = data.reports.filter(r => r.status === 'Taslak').length;
      const scheduledCount = data.schedules.length;
      
      // Update KPI DOM elements
      const kpiTotal = document.getElementById('raporlar-kpi-total');
      if (kpiTotal) kpiTotal.textContent = totalCount;
      
      const kpiAuto = document.getElementById('raporlar-kpi-auto');
      if (kpiAuto) kpiAuto.textContent = completedCount;
      
      const kpiCustom = document.getElementById('raporlar-kpi-custom');
      if (kpiCustom) kpiCustom.textContent = draftCount;
      
      const kpiScheduled = document.getElementById('raporlar-kpi-scheduled');
      if (kpiScheduled) kpiScheduled.textContent = scheduledCount;

      // Populate filter dropdowns dynamically if they are empty
      populateRaporlarFilters(data);

      // Filtering Logic
      const filterDate = document.getElementById('raporlar-filter-date');
      const filterType = document.getElementById('raporlar-filter-type');
      const filterCategory = document.getElementById('raporlar-filter-category');
      const filterSupplier = document.getElementById('raporlar-filter-supplier');
      const filterCreator = document.getElementById('raporlar-filter-creator');
      const filterStatus = document.getElementById('raporlar-filter-status');

      const selectedDate = filterDate ? filterDate.value.trim() : '';
      const selectedType = filterType ? filterType.value : 'all';
      const selectedCategory = filterCategory ? filterCategory.value : 'all';
      const selectedSupplier = filterSupplier ? filterSupplier.value : 'all';
      const selectedCreator = filterCreator ? filterCreator.value : 'all';
      const selectedStatus = filterStatus ? filterStatus.value : 'all';

      raporlarFilteredData = data.reports.filter(r => {
        let matchesDate = true;
        if (selectedDate) {
          if (selectedDate.includes('-')) {
            const parts = selectedDate.split('-').map(p => p.trim());
            matchesDate = r.date.includes(parts[0]) || r.date.includes(parts[1]);
          } else {
            matchesDate = r.date.includes(selectedDate);
          }
        }

        const matchesType = selectedType === 'all' || r.type === selectedType;
        const matchesCategory = selectedCategory === 'all' || r.category === selectedCategory;
        const matchesSupplier = selectedSupplier === 'all' || r.supplier === selectedSupplier;
        const matchesCreator = selectedCreator === 'all' || r.creator === selectedCreator;
        const matchesStatus = selectedStatus === 'all' || r.status === selectedStatus;

        return matchesDate && matchesType && matchesCategory && matchesSupplier && matchesCreator && matchesStatus;
      });

      // Render reports list table
      const listTbody = document.getElementById('raporlar-list-tbody');
      if (listTbody) {
        listTbody.innerHTML = '';

        const totalItems = raporlarFilteredData.length;
        const totalPages = Math.ceil(totalItems / raporlarPageSize) || 1;
        if (raporlarCurrentPage > totalPages) raporlarCurrentPage = totalPages;

        const startIndex = (raporlarCurrentPage - 1) * raporlarPageSize;
        const endIndex = Math.min(startIndex + raporlarPageSize, totalItems);

        const paginatedData = raporlarFilteredData.slice(startIndex, endIndex);

        if (paginatedData.length === 0) {
          listTbody.innerHTML = `
            <tr>
              <td colspan="7" class="empty-state-row u-393fc712">
                <div class="u-3846a96a">
                  <i data-lucide="folder-open" class="u-9775de0c"></i>
                  <p class="u-bd6722f8">Seçilen filtrelere uygun rapor bulunamadı.</p>
                </div>
              </td>
            </tr>
          `;
        } else {
          paginatedData.forEach(r => {
            const statusClass = r.status === 'Tamamlandı' ? 'status-badge-approved' : 'status-badge-pending';
            
            let iconName = 'file-text';
            if (r.type.includes('Denetim')) iconName = 'clipboard-check';
            else if (r.type.includes('Risk')) iconName = 'shield-alert';
            else if (r.type.includes('Uygunsuzluk')) iconName = 'alert-triangle';

            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>
                <div class="raporlar-name-wrapper u-a243fd81">
                  <div class="u-b8d006a8">
                    <i data-lucide="${iconName}" class="u-f7ed2d8f"></i>
                  </div>
                  <div class="u-ad67f16e">
                    <span class="report-name-title u-5758004e">${r.name}</span>
                    <span class="report-meta-sub u-3f1f6776">${r.type}</span>
                  </div>
                </div>
              </td>
              <td><span class="raporlar-category-badge u-9f4e8fd7">${r.category}</span></td>
              <td class="u-c1ce1031">${r.supplier}</td>
              <td class="u-86e394bb">${r.creator}</td>
              <td class="u-6ca54f2a">${r.date}</td>
              <td><span class="status-badge ${statusClass} u-9b63d08a">${r.status}</span></td>
              <td>
                <div class="actions-wrapper u-6b551596">
                  <button class="action-btn-view u-8500986e" onclick="downloadReport(${r.id}, 'pdf')" title="PDF İndir">
                    <i data-lucide="download-cloud" class="u-f7ed2d8f"></i>
                  </button>
                  <button class="action-btn-view u-8500986e" onclick="downloadReport(${r.id}, 'excel')" title="Excel İndir">
                    <i data-lucide="file-spreadsheet" class="u-f7ed2d8f"></i>
                  </button>
                  <button class="action-btn-delete u-8500986e" onclick="deleteReport(${r.id})" title="Sil">
                    <i data-lucide="trash-2" class="u-f7ed2d8f"></i>
                  </button>
                </div>
              </td>
            `;
            listTbody.appendChild(tr);
          });
        }

        // Render pagination info and arrows
        const paginationInfo = document.getElementById('raporlar-pagination-info');
        if (paginationInfo) {
          if (totalItems === 0) {
            paginationInfo.textContent = 'Kayıt yok';
          } else {
            paginationInfo.textContent = `${startIndex + 1}-${endIndex} / ${totalItems} rapor`;
          }
        }

        renderRaporlarPaginationButtons(totalPages);
      }

      // Render Schedules Table
      const schedulesTbody = document.getElementById('raporlar-schedules-tbody');
      if (schedulesTbody) {
        schedulesTbody.innerHTML = '';
        if (data.schedules.length === 0) {
          schedulesTbody.innerHTML = `
            <tr>
              <td colspan="6" class="empty-state-row" class="org-table-empty-cell">
                Zamanlanmış rapor planlaması bulunmamaktadır.
              </td>
            </tr>
          `;
        } else {
          data.schedules.forEach(s => {
            const statusClass = s.status === 'Aktif' ? 'status-badge-approved' : 'status-badge-pending';
            const toggleIcon = s.status === 'Aktif' ? 'pause' : 'play';
            const toggleTitle = s.status === 'Aktif' ? 'Duraklat' : 'Aktifleştir';

            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td>
                <div class="u-535013e8">
                  <i data-lucide="clock" class="u-41fb0fb6"></i>
                  <div class="u-ad67f16e">
                    <span class="u-0a2b2358">${s.name}</span>
                    <span class="u-5a74a146">${s.frequency}</span>
                  </div>
                </div>
              </td>
              <td><span class="u-67eea24c" title="${s.recipients}">${s.recipients}</span></td>
              <td class="u-3e62455f">${s.lastRun}</td>
              <td class="u-08e5d1a4">${s.nextRun}</td>
              <td><span class="status-badge ${statusClass} u-3c88b6d2">${s.status}</span></td>
              <td>
                <div class="actions-wrapper u-6b551596">
                  <button class="action-btn-view u-3aa30577" onclick="toggleScheduleStatus(${s.id})" title="${toggleTitle}">
                    <i data-lucide="${toggleIcon}" class="u-ef38e486"></i>
                  </button>
                  <button class="action-btn-delete u-3aa30577" onclick="deleteSchedule(${s.id})" title="Sil">
                    <i data-lucide="trash-2" class="u-ef38e486"></i>
                  </button>
                </div>
              </td>
            `;
            schedulesTbody.appendChild(tr);
          });
        }
      }

      // Draw Charts
      renderRaporlarCharts(data);

      if (window.lucide) {
        window.lucide.createIcons();
      }
    }

    // Dynamic Filter Option Loader
    function populateRaporlarFilters(data) {
      const filterSupplier = document.getElementById('raporlar-filter-supplier');
      if (filterSupplier && filterSupplier.options.length <= 1) {
        const suppliers = [...new Set(data.reports.map(r => r.supplier))].filter(Boolean);
        suppliers.forEach(s => {
          const opt = document.createElement('option');
          opt.value = s;
          opt.textContent = s;
          filterSupplier.appendChild(opt);
        });
      }

      const filterCreator = document.getElementById('raporlar-filter-creator');
      if (filterCreator && filterCreator.options.length <= 1) {
        const creators = [...new Set(data.reports.map(r => r.creator))].filter(Boolean);
        creators.forEach(c => {
          const opt = document.createElement('option');
          opt.value = c;
          opt.textContent = c;
          filterCreator.appendChild(opt);
        });
      }

      const filterCategory = document.getElementById('raporlar-filter-category');
      if (filterCategory && filterCategory.options.length <= 1) {
        const categories = [...new Set(data.reports.map(r => r.category))].filter(Boolean);
        categories.forEach(c => {
          const opt = document.createElement('option');
          opt.value = c;
          opt.textContent = c;
          filterCategory.appendChild(opt);
        });
      }
    }

    // Pagination helper function
    function renderRaporlarPaginationButtons(totalPages) {
      const pageNumbersWrapper = document.getElementById('raporlar-page-numbers');
      if (!pageNumbersWrapper) return;
      pageNumbersWrapper.innerHTML = '';

      const maxButtons = 5;
      let startPage = Math.max(1, raporlarCurrentPage - 2);
      let endPage = Math.min(totalPages, startPage + maxButtons - 1);
      
      if (endPage - startPage < maxButtons - 1) {
        startPage = Math.max(1, endPage - maxButtons + 1);
      }

      for (let i = startPage; i <= endPage; i++) {
        const numBtn = document.createElement('button');
        numBtn.className = `raporlar-action-btn ${raporlarCurrentPage === i ? 'active' : ''}`;
        numBtn.style.cssText = raporlarCurrentPage === i 
          ? 'background: var(--primary); color: white; border-color: var(--primary); font-weight:600; width: 28px; height: 28px; display:flex; align-items:center; justify-content:center; font-size:12px; border-radius:4px; cursor:pointer;'
          : 'background: none; border: 1px solid var(--border-color); color: var(--text-main); width: 28px; height: 28px; display:flex; align-items:center; justify-content:center; font-size:12px; border-radius:4px; cursor:pointer;';
        numBtn.textContent = i;
        numBtn.addEventListener('click', () => {
          raporlarCurrentPage = i;
          renderRaporlarData();
        });
        pageNumbersWrapper.appendChild(numBtn);
      }

      const prevBtn = document.getElementById('raporlar-page-prev');
      const nextBtn = document.getElementById('raporlar-page-next');
      
      if (prevBtn) {
        prevBtn.disabled = raporlarCurrentPage === 1;
        prevBtn.style.opacity = raporlarCurrentPage === 1 ? '0.4' : '1';
        prevBtn.style.cursor = raporlarCurrentPage === 1 ? 'not-allowed' : 'pointer';
      }
      
      if (nextBtn) {
        nextBtn.disabled = raporlarCurrentPage === totalPages;
        nextBtn.style.opacity = raporlarCurrentPage === totalPages ? '0.4' : '1';
        nextBtn.style.cursor = raporlarCurrentPage === totalPages ? 'not-allowed' : 'pointer';
      }
    }

    // Chart Renderer using Chart.js with dynamic datasets and full responsiveness
    function renderRaporlarCharts(data) {
      // 1. Donut Chart - Type Distribution
      const donutCtx = document.getElementById('raporlar-donut-chart-canvas');
      if (donutCtx) {
        if (raporlarDonutChartInstance) {
          raporlarDonutChartInstance.destroy();
        }

        const counts = {};
        data.reports.forEach(r => {
          counts[r.type] = (counts[r.type] || 0) + 1;
        });

        const labels = Object.keys(counts);
        const values = Object.values(counts);
        const total = values.reduce((a, b) => a + b, 0);

        const donutTotal = document.getElementById('raporlar-donut-total-count');
        if (donutTotal) donutTotal.textContent = total;

        const colors = ['#1e6ffd', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

        raporlarDonutChartInstance = new Chart(donutCtx, {
          type: 'doughnut',
          data: {
            labels: labels,
            datasets: [{
              data: values,
              backgroundColor: colors.slice(0, labels.length),
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#1e293b',
                titleFont: { family: 'Inter', size: 12 },
                bodyFont: { family: 'Inter', size: 12 },
                padding: 10
              }
            },
            cutout: '72%'
          }
        });

        // Legend Rendering
        const legendList = document.getElementById('raporlar-donut-legend-list');
        if (legendList) {
          legendList.innerHTML = '';
          labels.forEach((l, idx) => {
            const pct = total > 0 ? ((values[idx] / total) * 100).toFixed(0) : 0;
            const item = document.createElement('div');
            item.className = 'raporlar-donut-legend-item';
            item.style.cssText = 'display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; color: var(--text-main); margin-bottom: 8px;';
            item.innerHTML = `
              <div class="u-6b551596">
                <span style="width: 8px; height: 8px; border-radius: 50%; background-color: ${colors[idx % colors.length]}; display: inline-block;"></span>
                <span class="u-cf5948e3">${l}</span>
              </div>
              <span class="u-8effad80">${values[idx]} (%${pct})</span>
            `;
            legendList.appendChild(item);
          });
        }
      }

      // 2. Line Chart - Monthly Report Trends
      const lineCtx = document.getElementById('raporlar-line-chart-canvas');
      if (lineCtx) {
        if (raporlarLineChartInstance) {
          raporlarLineChartInstance.destroy();
        }

        raporlarLineChartInstance = new Chart(lineCtx, {
          type: 'line',
          data: {
            labels: ['Ara 23', 'Oca 24', 'Şub 24', 'Mar 24', 'Nis 24', 'May 24'],
            datasets: [
              {
                label: 'Oluşturulan',
                data: [4, 7, 5, 8, 9, 12],
                borderColor: '#1e6ffd',
                backgroundColor: 'rgba(30, 111, 253, 0.04)',
                borderWidth: 2,
                fill: true,
                tension: 0.45,
                pointBackgroundColor: '#1e6ffd',
                pointRadius: 4,
                pointHoverRadius: 6
              },
              {
                label: 'Otomatik Zamanlanan',
                data: [1, 1, 2, 2, 3, 4],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.04)',
                borderWidth: 2,
                fill: true,
                tension: 0.45,
                pointBackgroundColor: '#10b981',
                pointRadius: 4,
                pointHoverRadius: 6
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
                labels: {
                  boxWidth: 10,
                  font: { family: 'Inter', size: 11 },
                  color: '#64748b'
                }
              },
              tooltip: {
                backgroundColor: '#1e293b',
                titleFont: { family: 'Inter', size: 12 },
                bodyFont: { family: 'Inter', size: 12 },
                padding: 10
              }
            },
            scales: {
              y: {
                grid: { color: 'rgba(0,0,0,0.03)' },
                ticks: { font: { family: 'Inter', size: 10 }, stepSize: 2 }
              },
              x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 10 } }
              }
            }
          }
        });
      }
    }

    // Modal Action Triggers
    function openRaporlarModal() {
      const modal = document.getElementById('raporlar-create-modal');
      if (modal) {
        modal.classList.add('active');
        
        const supplierSelect = document.getElementById('rapor-input-supplier');
        if (supplierSelect) {
          const data = getData();
          supplierSelect.innerHTML = '<option value="Tümü">Tüm Tedarikçiler (Tümü)</option>';
          data.suppliers.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.name;
            opt.textContent = s.name;
            supplierSelect.appendChild(opt);
          });
        }
      }
    }

    function closeRaporlarModal() {
      const modal = document.getElementById('raporlar-create-modal');
      if (modal) {
        modal.classList.remove('active');
        
        const nameInput = document.getElementById('rapor-input-name');
        if (nameInput) nameInput.value = '';
        const categoryInput = document.getElementById('rapor-input-category');
        if (categoryInput) categoryInput.value = '';
      }
    }

    function handleCreateReport() {
      const nameEl = document.getElementById('rapor-input-name');
      const typeEl = document.getElementById('rapor-input-type');
      const categoryEl = document.getElementById('rapor-input-category');
      const supplierEl = document.getElementById('rapor-input-supplier');
      const statusEl = document.getElementById('rapor-input-status');

      const name = nameEl ? nameEl.value.trim() : '';
      const type = typeEl ? typeEl.value : 'Denetim Raporu';
      const category = categoryEl && categoryEl.value.trim() ? categoryEl.value.trim() : 'Genel';
      const supplier = supplierEl ? supplierEl.value : 'Tümü';
      const status = statusEl ? statusEl.value : 'Tamamlandı';

      if (!name) {
        alert('Lütfen Rapor Adı alanını doldurun.');
        return;
      }

      const data = getData();
      const newId = data.reports.length > 0 ? Math.max(...data.reports.map(x => x.id)) + 1 : 1;
      
      const now = new Date();
      const dateStr = now.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

      const newReport = {
        id: newId,
        name: name,
        type: type,
        category: category,
        supplier: supplier,
        creator: 'Ahmet Yılmaz',
        date: dateStr,
        status: status
      };

      data.reports.unshift(newReport);
      localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
      
      closeRaporlarModal();
      alert('Yeni rapor başarıyla oluşturuldu ve listeye eklendi.');
      renderRaporlarData();
    }

    // Schedule actions
    function toggleScheduleStatus(id) {
      const data = getData();
      const s = data.schedules.find(x => x.id === id);
      if (s) {
        s.status = s.status === 'Aktif' ? 'Pasif' : 'Aktif';
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        alert(`Planlama durumu "${s.status}" olarak güncellendi.`);
        renderRaporlarData();
      }
    }

    function deleteSchedule(id) {
      if (confirm('Bu zamanlanmış rapor planlamasını silmek istediğinize emin misiniz?')) {
        const data = getData();
        data.schedules = data.schedules.filter(x => x.id !== id);
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        alert('Planlanmış rapor başarıyla silindi.');
        renderRaporlarData();
      }
    }

    function deleteReport(id) {
      if (confirm('Bu raporu kalıcı olarak silmek istediğinize emin misiniz?')) {
        const data = getData();
        data.reports = data.reports.filter(x => x.id !== id);
        localStorage.setItem('supplier_audit_app_data', JSON.stringify(data));
        alert('Rapor başarıyla silindi.');
        renderRaporlarData();
      }
    }

    function downloadReport(id, format) {
      const data = getData();
      const r = data.reports.find(x => x.id === id);
      if (r) {
        alert(`"${r.name}" raporu ${format.toUpperCase()} formatında başarıyla hazırlandı ve indirme işlemi başlatıldı.`);
      }
    }

    function initRaporlarEvents() {
      // 1. Page navigation buttons
      const prevBtn = document.getElementById('raporlar-page-prev');
      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          if (raporlarCurrentPage > 1) {
            raporlarCurrentPage--;
            renderRaporlarData();
          }
        });
      }

      const nextBtn = document.getElementById('raporlar-page-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          const totalItems = raporlarFilteredData.length;
          const totalPages = Math.ceil(totalItems / raporlarPageSize) || 1;
          if (raporlarCurrentPage < totalPages) {
            raporlarCurrentPage++;
            renderRaporlarData();
          }
        });
      }

      // 2. Page limit change
      const limitSelect = document.getElementById('raporlar-limit-select');
      if (limitSelect) {
        limitSelect.addEventListener('change', () => {
          raporlarPageSize = parseInt(limitSelect.value) || 10;
          raporlarCurrentPage = 1;
          renderRaporlarData();
        });
      }

      // 3. Clear filter button
      const clearBtn = document.getElementById('raporlar-filter-clear');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          const filterDate = document.getElementById('raporlar-filter-date');
          const filterType = document.getElementById('raporlar-filter-type');
          const filterCategory = document.getElementById('raporlar-filter-category');
          const filterSupplier = document.getElementById('raporlar-filter-supplier');
          const filterCreator = document.getElementById('raporlar-filter-creator');
          const filterStatus = document.getElementById('raporlar-filter-status');

          if (filterDate) filterDate.value = '';
          if (filterType) filterType.value = 'all';
          if (filterCategory) filterCategory.value = 'all';
          if (filterSupplier) filterSupplier.value = 'all';
          if (filterCreator) filterCreator.value = 'all';
          if (filterStatus) filterStatus.value = 'all';

          raporlarCurrentPage = 1;
          renderRaporlarData();
          alert('Tüm filtreler temizlendi.');
        });
      }

      // 4. Apply filter button
      const filterBtn = document.getElementById('raporlar-filter-btn');
      if (filterBtn) {
        filterBtn.addEventListener('click', () => {
          raporlarCurrentPage = 1;
          renderRaporlarData();
        });
      }

      // 5. Create Report Button Click (Header)
      const createBtn = document.getElementById('raporlar-btn-create');
      if (createBtn) {
        createBtn.addEventListener('click', openRaporlarModal);
      }

      const customCreateBtn = document.getElementById('raporlar-btn-custom-create');
      if (customCreateBtn) {
        customCreateBtn.addEventListener('click', () => {
          alert('Özel Rapor Tasarımcısı aracı bir sonraki modülde aktifleşecektir.');
        });
      }

      // 6. Modal Close Buttons
      const modalClose = document.getElementById('raporlar-modal-btn-close');
      if (modalClose) {
        modalClose.addEventListener('click', closeRaporlarModal);
      }

      const modalCancel = document.getElementById('raporlar-modal-btn-cancel');
      if (modalCancel) {
        modalCancel.addEventListener('click', closeRaporlarModal);
      }

      // 7. Modal Save Button
      const modalSave = document.getElementById('raporlar-modal-btn-save');
      if (modalSave) {
        modalSave.addEventListener('click', handleCreateReport);
      }

      // 8. Excel/PDF templates or quick downloads links
      const linkTemplates = document.getElementById('raporlar-link-all-templates');
      if (linkTemplates) {
        linkTemplates.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Rapor şablon kütüphanesi yüklendi.');
        });
      }

      const linkSchedules = document.getElementById('raporlar-link-all-schedules');
      if (linkSchedules) {
        linkSchedules.addEventListener('click', (e) => {
          e.preventDefault();
          alert('Zamanlama ayarları arayüzü yüklendi.');
        });
      }
    }