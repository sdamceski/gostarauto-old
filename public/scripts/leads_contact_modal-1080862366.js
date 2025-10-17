(function () {
  // === Create Taskbar for Minimized Modals ===
  const taskbar = document.createElement('div');
  taskbar.id = 'modalTaskbar';
  taskbar.style.cssText = `
    position: fixed;
    bottom: 10px;
    left: 10px;
    right: 10px;
    height: auto;
    background: transparent;
    display: none;
    align-items: flex-end;
    justify-content: flex-start;
    padding: 0;
    z-index: 90000;
    gap: 10px;
    flex-wrap: wrap;
    pointer-events: none;
  `;
  document.body.appendChild(taskbar);

  let modalCounter = 0;
  const openModals = new Map();

  // === Function to Create Modal ===
  const createModal = (contactId, url, cardName) => {
    modalCounter++;
    const modalId = `modal-${modalCounter}`;
    
    // Use cardName if provided, otherwise fallback to Contact ID
    const displayName = cardName || `Contact ${contactId}`;
    
    // === Create Modal Overlay ===
    const modalOverlay = document.createElement('div');
    modalOverlay.id = `${modalId}-overlay`;
    modalOverlay.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99999;
    `;

    // === Create Modal Container ===
    const modal = document.createElement('div');
    modal.id = modalId;
    modal.style.cssText = `
      width: 90vw;
      height: 90vh;
      background: white;
      border-radius: 8px;
      box-shadow: 0 0 20px rgba(0,0,0,0.4);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
      z-index: 9999;
    `;

    // === Modal Header ===
    const header = document.createElement('div');
    header.style.cssText = `
      background: #f8f9fa;
      padding: 10px;
      border-bottom: 1px solid #dee2e6;
      display: flex;
      justify-content: space-between;
      align-items: center;
    `;

    const title = document.createElement('span');
    title.textContent = displayName;
    title.style.cssText = `
      font-weight: bold;
      color: #333;
      max-width: 70%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `;

    const buttonGroup = document.createElement('div');
    buttonGroup.style.cssText = `
      display: flex;
      gap: 5px;
    `;

    // === Minimize Button ===
    const minimizeBtn = document.createElement('button');
    minimizeBtn.innerText = '−';
    minimizeBtn.style.cssText = `
      background: #ffc107;
      color: white;
      border: none;
      border-radius: 4px;
      width: 24px;
      height: 24px;
      cursor: pointer;
      font-size: 16px;
      font-weight: bold;
    `;

    // === Close Button ===
    const closeBtn = document.createElement('button');
    closeBtn.innerText = '✕';
    closeBtn.style.cssText = `
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      width: 24px;
      height: 24px;
      cursor: pointer;
      font-size: 14px;
    `;

    buttonGroup.appendChild(minimizeBtn);
    buttonGroup.appendChild(closeBtn);
    header.appendChild(title);
    header.appendChild(buttonGroup);

    // === Iframe ===
    const iframe = document.createElement('iframe');
    iframe.style.cssText = `
      flex: 1;
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    `;

    modal.appendChild(header);
    modal.appendChild(iframe);
    modalOverlay.appendChild(modal);
    document.body.appendChild(modalOverlay);

    // Store modal data
    openModals.set(modalId, {
      overlay: modalOverlay,
      modal: modal,
      iframe: iframe,
      contactId: contactId,
      displayName: displayName,
      url: url,
      minimized: false
    });

    // === Minimize functionality ===
    minimizeBtn.onclick = () => {
      minimizeModal(modalId);
    };

    // === Close functionality ===
    closeBtn.onclick = () => {
      closeModal(modalId);
    };

    // === Click-outside to minimize ===
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        minimizeModal(modalId);
      }
    });

    return { modalId, iframe };
  };

  // === Minimize Modal Function ===
  const minimizeModal = (modalId) => {
    const modalData = openModals.get(modalId);
    if (!modalData) return;

    modalData.overlay.style.display = 'none';
    modalData.minimized = true;

    // Show taskbar if hidden
    taskbar.style.display = 'flex';

    // Create taskbar button if doesn't exist
    let taskbarBtn = document.getElementById(`taskbar-${modalId}`);
    if (!taskbarBtn) {
      taskbarBtn = document.createElement('button');
      taskbarBtn.id = `taskbar-${modalId}`;
      
      // Format display name for taskbar (split on colon if present)
      let taskbarDisplay;
      if (modalData.displayName.includes(':')) {
        const parts = modalData.displayName.split(':');
        const name = parts[0].trim();
        const vehicle = parts[1].trim();
        // Capitalize vehicle properly
        const capitalizedVehicle = vehicle.replace(/\b\w+/g, word => 
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        );
        taskbarDisplay = `${name}\n${capitalizedVehicle}`;
      } else {
        taskbarDisplay = modalData.displayName;
      }
      
      taskbarBtn.textContent = taskbarDisplay;
      taskbarBtn.title = modalData.displayName; // Full name on hover
      taskbarBtn.style.cssText = `
        background: #007bff;
        color: white;
        border: none;
        border-radius: 8px;
        padding: 8px 12px;
        cursor: pointer;
        white-space: pre-line;
        font-size: 12px;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
        text-align: center;
        min-height: 36px;
        pointer-events: auto;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        transition: all 0.2s ease;
      `;

      // Add hover effect
      taskbarBtn.onmouseenter = () => {
        taskbarBtn.style.transform = 'translateY(-2px)';
        taskbarBtn.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
      };
      
      taskbarBtn.onmouseleave = () => {
        taskbarBtn.style.transform = 'translateY(0)';
        taskbarBtn.style.boxShadow = '0 2px 8px rgba(0,0,0,0.2)';
      };

      taskbarBtn.onclick = () => {
        restoreModal(modalId);
      };

      taskbar.appendChild(taskbarBtn);
    }
  };

  // === Restore Modal Function ===
  const restoreModal = (modalId) => {
    const modalData = openModals.get(modalId);
    if (!modalData) return;

    modalData.overlay.style.display = 'flex';
    modalData.minimized = false;

    // Remove taskbar button
    const taskbarBtn = document.getElementById(`taskbar-${modalId}`);
    if (taskbarBtn) {
      taskbarBtn.remove();
    }

    // Hide taskbar if no minimized modals
    if (taskbar.children.length === 0) {
      taskbar.style.display = 'none';
    }
  };

  // === Close Modal Function ===
  const closeModal = (modalId) => {
    const modalData = openModals.get(modalId);
    if (!modalData) return;

    modalData.overlay.remove();
    openModals.delete(modalId);

    // Remove taskbar button
    const taskbarBtn = document.getElementById(`taskbar-${modalId}`);
    if (taskbarBtn) {
      taskbarBtn.remove();
    }

    // Hide taskbar if no minimized modals
    if (taskbar.children.length === 0) {
      taskbar.style.display = 'none';
    }
  };



  // === Extract Location ID ===
  const pathParts = window.location.pathname.split('/');
  const locationId = pathParts.includes('location') ? pathParts[pathParts.indexOf('location') + 1] : null;

  // === Inject 🔍 Icon Button into Cards ===
  const injectIcons = () => {
    document.querySelectorAll('[data-contact-id]').forEach(card => {
      if (card.dataset.iconInjected) return;

      const contactId = card.getAttribute('data-contact-id');
      if (!contactId || !locationId) return;

      const url = `/location/${locationId}/customers/detail/${contactId}?clean=true`;

      // Extract card name from the link text
      let cardName = `Contact ${contactId}`; // fallback
      const linkElement = card.querySelector(`a[href*="${contactId}"]`);
      if (linkElement && linkElement.textContent) {
        cardName = linkElement.textContent.trim();
      }

      // Find the card container (likely a parent div)
      const cardContainer = card.closest('.hl-card-content') || card.closest('div[class*="card"]') || card.closest('div');
      
      if (cardContainer) {
        // Set positioning on the container
        cardContainer.style.position = 'relative';
        
        const btn = document.createElement('div');
        btn.className = 'custom-clean-view-btn';
        btn.innerHTML = `
          <button title="Open Clean View" style="
            position: absolute;
            bottom: 8px;
            right: 8px;
            background-color: #007bff;
            color: #fff;
            border: none;
            border-radius: 50%;
            width: 28px;
            height: 28px;
            font-size: 16px;
            cursor: pointer;
            z-index: 1000;
            box-shadow: 0 0 4px rgba(0,0,0,0.4);
          ">🔍</button>
        `;
        btn.style.position = "relative";

        btn.onclick = (e) => {
          e.stopPropagation();
          
          // Create new modal with card name
          const { modalId, iframe } = createModal(contactId, url, cardName);
          iframe.src = url;

          iframe.onload = () => {
            try {
              const doc = iframe.contentDocument || iframe.contentWindow.document;

              // Style + Toolbar Toggle
              const style = doc.createElement('style');
              style.textContent = `
                .container-fluid,
                .transition-slowest .flex-col > .overflow-hidden,
                .topmenu-nav,
                .flex .transition-slowest > .flex-col,
                .transition-slowest {
                  display: none !important;
                }

                #toolbar-contact-buttons {
                  position: fixed !important;
                  top: 60px;
                  right: 0;
                  background: white;
                  padding: 10px;
                  border-radius: 8px 0 0 8px;
                  box-shadow: -2px 0 10px rgba(0,0,0,0.1);
                  transform: translateX(100%);
                  transition: transform 0.3s ease-out;
                  z-index: 10000;
                  display: flex !important;
                  flex-direction: column;
                  gap: 6px;
                  max-width: 300px;
                }

                #toolbar-toggle-btn {
                  position: fixed;
                  top: 60px;
                  right: 0;
                  background: #007bff;
                  color: white;
                  border: none;
                  border-radius: 6px 0 0 6px;
                  padding: 6px 10px;
                  font-size: 16px;
                  cursor: pointer;
                  z-index: 10001;
                }

                html, body {
                  margin: 0;
                  padding: 0;
                  height: 100%;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  background: white;
                }

                #root, .main-content, .app-container {
                  max-width: 1000px;
                  box-sizing: border-box;
                }
              `;
              doc.head.appendChild(style);

              const toggleBtn = doc.createElement('button');
              toggleBtn.id = 'toolbar-toggle-btn';
              toggleBtn.innerText = '◀';
              doc.body.appendChild(toggleBtn);

              let open = false;
              toggleBtn.onclick = () => {
                const tb = doc.querySelector('#toolbar-contact-buttons');
                if (!tb) return;
                open = !open;
                tb.style.transform = open ? 'translateX(0)' : 'translateX(100%)';
                toggleBtn.innerText = open ? '▶' : '◀';
              };
            } catch (err) {
              console.warn("Iframe customization error:", err);
            }
          };
        };

        // Append button to the card container, not the table cell
        cardContainer.appendChild(btn);
      }

      card.dataset.iconInjected = 'true';
    });
  };

  // === Poll every 1.5s to catch new dynamic cards
  setInterval(injectIcons, 1500);
})();