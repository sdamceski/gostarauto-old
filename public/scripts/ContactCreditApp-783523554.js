(async () => {
  // --- Helper: get contactId/locationId from Vue
  function getContactAndLocationId() {
    let match = null;
    [...document.querySelectorAll('div')].forEach(el => {
      for (let key in el) {
        if (key.startsWith("__vue__")) {
          try {
            const vue = el[key];
            const contactId = vue?.conversation?.contact?.id || vue?.contact?.id || vue?.$props?.conversation?.contact?.id;
            const locationId = vue?.conversation?.contact?.locationId || vue?.contact?.locationId || vue?.$props?.conversation?.contact?.locationId;
            if (contactId) match = { contactId, locationId };
          } catch {}
        }
      }
    });
    return match || {
      contactId: window?.contact?.id || "❌notfound",
      locationId: window?.location_data?.id || window.__NUXT__?.state?.activeLocationId || "❌notfound"
    };
  }

  // --- Button Creator for Customer/CreditApp ---
  function createCreditAppButton() {
    const container = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
    if (!container || document.querySelector("#creditAppBtn")) return;

    const btn = document.createElement("button");
    btn.id = "creditAppBtn";
    btn.className = "btn btn-sm";
    btn.style.marginRight = "5px";
    btn.style.background = "#1a7cec";
    btn.style.color = "#fff";
    btn.innerHTML = `<i class="fas fa-file-alt"></i> Customer/CreditApp`;

    btn.onclick = () => {
      const { contactId, locationId } = getContactAndLocationId();
      if (!contactId || !locationId) {
        alert("Missing contact ID or location ID");
        return;
      }
      const url = `https://site.premiummotors.com/contact-credit-application?contact_id=${encodeURIComponent(contactId)}&location_id=${encodeURIComponent(locationId)}`;

      const modal = document.createElement("div");
      modal.style.cssText = `
        position:fixed;
        top:0; left:0; width:100vw; height:100vh;
        background:rgba(0,0,0,0.5);
        display:flex; align-items:center; justify-content:center;
        z-index:9999;
      `;
      modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.style.cssText = `
        width:80vw;
        height:96vh;
        border:none;
        border-radius:13px;
        background:white;
        box-shadow:0 10px 36px rgba(0,0,0,0.22);
      `;

      modal.appendChild(iframe);
      document.body.appendChild(modal);
    };

    container.appendChild(btn);
  }

  // --- Watch for button container and inject ---
  const observer = new MutationObserver(() => {
    const target = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
    if (target && !document.querySelector("#creditAppBtn")) createCreditAppButton();
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();