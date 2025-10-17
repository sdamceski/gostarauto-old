(async () => {
  function getContactAndLocationId() {
    let match = null;
    [...document.querySelectorAll('div')].forEach(el => {
      for (let key in el) {
        if (key.startsWith("__vue__")) {
          try {
            const vue = el[key];
            const contactId = vue?.conversation?.contact?.id || vue?.contact?.id || vue?.$props?.conversation?.contact?.id;
            const locationId = vue?.conversation?.contact?.locationId || vue?.contact?.locationId || vue?.$props?.conversation?.contact?.locationId;
            if (contactId) {
              match = { contactId, locationId };
            }
          } catch {}
        }
      }
    });
    return match || {
      contactId: window?.contact?.id || "❌notfound",
      locationId: window?.location_data?.id || window.__NUXT__?.state?.activeLocationId || "❌notfound"
    };
  }

  function getCurrentUserName() {
    let user = null;
    document.querySelectorAll('*').forEach(el => {
      for (let key in el) {
        if (key.startsWith('__vue__')) {
          const vue = el[key];
          const possibleUser = vue?.user || vue?.$props?.user || vue?.$store?.state?.auth?.user;
          if (possibleUser?.firstName && possibleUser?.lastName) {
            user = possibleUser;
          }
        }
      }
    });
    if (!user && window?.appContext?.store?.state?.auth?.user) {
      user = window.appContext.store.state.auth.user;
    }
    return user ? `${user.firstName} ${user.lastName}` : null;
  }

  function createPrintButton() {
    const container = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
    if (!container || document.querySelector("#testDrivePrintBtn")) return;

    const btn = document.createElement("button");
    btn.id = "testDrivePrintBtn";
    btn.className = "btn btn-sm";
    btn.style.marginRight = "5px";
    btn.style.background = "#0069d9";
    btn.style.color = "#fff";
    btn.innerHTML = `<i class="fas fa-print"></i> Test Drive`;

    btn.onclick = () => {
      const { contactId, locationId } = getContactAndLocationId();
      const fullName = getCurrentUserName() || "";
      const [firstName, lastName] = fullName.split(" ");

      if (!contactId || !locationId) {
        alert("Missing contact ID or location ID");
        return;
      }

      const url = `https://site.premiummotors.com/testdrive?contact_id=${encodeURIComponent(contactId)}&location_id=${encodeURIComponent(locationId)}&first_name=${encodeURIComponent(firstName || "")}&last_name=${encodeURIComponent(lastName || "")}`;

      const modal = document.createElement("div");
      modal.style.cssText = `
        position:fixed;
        top:0;
        left:0;
        width:100vw;
        height:100vh;
        background:rgba(0,0,0,0.5);
        display:flex;
        align-items:center;
        justify-content:center;
        z-index:9999;
      `;
      modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

      const iframe = document.createElement("iframe");
      iframe.src = url;
      iframe.style.cssText = `
        width:40vw;
        height:96vh;
        border:none;
        border-radius:12px;
        background:white;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
      `;

      modal.appendChild(iframe);
      document.body.appendChild(modal);
    };

    container.appendChild(btn);
  }

  const observer = new MutationObserver(() => {
    const target = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
    if (target && !document.querySelector("#testDrivePrintBtn")) createPrintButton();
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();