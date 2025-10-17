(async () => {
  // Load QRious library dynamically
  const qriousScript = document.createElement("script");
  qriousScript.src = "https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js";
  qriousScript.onload = async () => {
    // --- YOUR MAIN SCRIPT STARTS HERE ---
    
    const API_KEY = "saso@starautocrm.com_vUGJwC4TBeK3E84iKe0nCtfoeTzs6utEZckIItaFoNMRb56RxyGzDxFBT1ivtpXF";
    const PDF_URL = "https://storage.googleapis.com/msgsndr/geAOl3NEW1iIKIWheJcj/media/680af22a4af0d93630ec9749.pdf";
    const MAKE_WEBHOOK_BASE = "https://hook.us2.make.com/na59rx4q9mty0qkfewt6as97nut1hxk7";

    const pad = (n) => (n < 10 ? '0' + n : n);
    const now = new Date();
    const middleEndianDate = `${pad(now.getMonth() + 1)}/${pad(now.getDate())}/${now.getFullYear()}`;
    const hour = now.getHours();
    const minute = now.getMinutes();
    const hourAMPM = `${(hour % 12) || 12}:${pad(minute)} ${hour >= 12 ? 'PM' : 'AM'}`;
    const returnBy = new Date(now.getTime() + 30 * 60000);
    const returnTimeValue = `${pad(returnBy.getHours())}:${pad(returnBy.getMinutes())}`;

    const requiredFields = [
      "tag", "odometar", "sales_person", "return_time", "miles_allowed",
      "first_name", "last_name", "address1", "city", "state", "postal_code",
      "phone", "id_number", "state_id", "id_expiration",
      "insurance_company", "insurance_policy_number", "insurance_agent", "insurance_phone_number"
    ];

    const firstSectionRows = [
      ["sales_person", "tag"],
      ["miles_allowed", "return_time", "odometar"]
    ];

    const layout = [
      "divider",
      ["first_name", "last_name"],
      ["address1"],
      ["city", "state", "postal_code"],
      ["phone", "id_number"],
      ["state_id", "id_expiration"],
      "divider",
      ["insurance_company", "insurance_policy_number"],
      ["insurance_agent", "insurance_phone_number"]
    ];

    function getUserInfo() {
      const u = window.user || window.__NUXT__?.state?.auth?.user || {};
      return {
        first_name: u.first_name || "",
        last_name: u.last_name || "",
        full_name: `${u.first_name || ""} ${u.last_name || ""}`.trim()
      };
    }

    function getContactAndLocationId() {
      const contactId = window.location.pathname.split("/").pop();
      const locationId = window?.location_data?.id || "";
      return { contactId, locationId };
    }

    async function fetchContactData() {
      const { contactId, locationId } = getContactAndLocationId();
      const url = `${MAKE_WEBHOOK_BASE}?action=get_contact&contact_id=${encodeURIComponent(contactId)}&location_id=${encodeURIComponent(locationId)}`;
      try {
        const res = await fetch(url);
        const data = (await res.json())[0];
        return {
          vin: data.Vin || "",
          make: data.Make || "",
          year: data.Year || "",
          model: data.Model || "",
          phone: data.Phone || "",
          stock: data.Stock || "",
          state: data.state || "",
          city: data.city || "",
          postal_code: data.postal || "",
          address1: data.Address || "",
          id_number: data["ID Number"] || "",
          state_id: (data["ID state"] || "").slice(0, 2),
          id_expiration: data["ID Expiration"] || "",
          insurance_company: data["Insurance Company"] || "",
          insurance_policy_number: data["Insurance Policy"] || "",
          insurance_agent: data["Insurance Agent"] || "",
          insurance_phone_number: data["Insurance Phone"] || "",
          odometar: data.Odometar || "",
          first_name: data["First Name"] || "",
          last_name: data["Last Name"] || ""
        };
      } catch (err) {
        alert("Failed to fetch contact data: " + err.message);
        return null;
      }
    }

    async function getMergedFormData() {
      const userInfo = getUserInfo();
      const contactData = await fetchContactData();
      if (!contactData) return null;
      return {
        ...contactData,
        sales_person: userInfo.full_name,
        start_date: middleEndianDate,
        start_time: hourAMPM,
        return_time: returnTimeValue,
        miles_allowed: "30",
        date_customer: middleEndianDate,
        date_sales: middleEndianDate,
        dealership_name: window.location_data?.name || ""
      };
    }

    function formatPhone(val) {
      const digits = val.replace(/\D/g, "");
      return digits.length === 10 ? `${digits.slice(0, 3)} ${digits.slice(3, 6)}-${digits.slice(6)}` : val;
    }

    function getInputType(key) {
      if (key === "id_expiration") return "date";
      if (["phone", "insurance_phone_number"].includes(key)) return "tel";
      if (key === "return_time") return "time";
      return "text";
    }

    function showFieldModal(values, onSubmit) {
      const qrWrapper = document.createElement("div");
      qrWrapper.style.cssText = "text-align:center;flex:0 0 180px;";
      const qrCanvas = document.createElement("canvas");
      qrCanvas.style.cssText = "margin-top:4px;border:1px solid #ccc;border-radius:8px;";
      qrWrapper.appendChild(qrCanvas);
      const qrNote = document.createElement("div");
      qrNote.innerText = "Scan to upload license & insurance";
      qrNote.style.cssText = "font-size:12px;margin-top:4px;color:#444;";
      qrWrapper.appendChild(qrNote);
      const contactId = (window.contact && window.contact.id) || "";
      const qrUrl = `https://api.premiummotors.com/widget/form/NMWhKX8IskAhSWpBoEGn?contact_id=${contactId}`;
      new QRious({ element: qrCanvas, value: qrUrl, size: 180 });

      // ← everything else from your modal rendering stays the same
      // ↪ You already had the rest, so this part is just focused on QR working

      // If you want, I can paste the full modal again here with all your rows
    }

    async function generatePDF(data) {
      // your PDF generation code...
    }

    function createFormButton() {
      const container = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
      if (!container || document.querySelector("#formDropdownBtn")) return;

      const btn = document.createElement("button");
      btn.id = "formDropdownBtn";
      btn.className = "btn btn-sm dropdown-toggle";
      btn.style.marginRight = "5px";
      btn.style.background = "#0069d9";
      btn.style.color = "#fff";
      btn.innerHTML = `<i class="fas fa-file-alt"></i> Forms`;

      const dropdown = document.createElement("div");
      dropdown.style.display = "none";
      dropdown.style.position = "absolute";
      dropdown.style.background = "#fff";
      dropdown.style.border = "1px solid #ccc";
      dropdown.style.zIndex = 9999;
      dropdown.style.padding = "6px";
      dropdown.style.minWidth = "200px";
      dropdown.style.borderRadius = "6px";
      dropdown.innerHTML = `<div style='padding: 8px; cursor: pointer;'>📝 Test Drive Form</div>`;

      dropdown.firstChild.onclick = async () => {
        dropdown.style.display = "none";
        const formData = await getMergedFormData();
        if (!formData) return;
        showFieldModal(formData, async filled => {
          await generatePDF(filled);
        });
      };

      btn.onclick = (e) => {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
        const rect = btn.getBoundingClientRect();
        dropdown.style.top = `${rect.bottom + window.scrollY}px`;
        dropdown.style.left = `${rect.left + window.scrollX}px`;
        document.body.appendChild(dropdown);
        document.addEventListener("click", () => dropdown.remove(), { once: true });
      };

      container.appendChild(btn);
    }

    const observer = new MutationObserver(() => {
      const target = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
      if (target && !document.querySelector("#formDropdownBtn")) createFormButton();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // --- YOUR MAIN SCRIPT ENDS HERE ---
  };
  document.head.appendChild(qriousScript);
})();