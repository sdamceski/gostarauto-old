// test-drive-form.js

(async () => {
  const API_KEY = "saso@starautocrm.com_vUGJwC4TBeK3E84iKe0nCtfoeTzs6utEZckIItaFoNMRb56RxyGzDxFBT1ivtpXF";
  const PDF_URL = "https://storage.googleapis.com/msgsndr/geAOl3NEW1iIKIWheJcj/media/680af22a4af0d93630ec9749.pdf";
  const MAKE_WEBHOOK_BASE = "https://hook.us2.make.com/na59rx4q9mty0qkfewt6as97nut1hxk7";

  // --- Utility Functions ---
  function pad(n) { return n < 10 ? '0' + n : n; }
  function addClass(el, name) { if (el) el.classList.add(name); }
  function removeClass(el, name) { if (el) el.classList.remove(name); }

  // --- Time Calculations ---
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
    let contactId = null, locationId = null, lastMatch = null;
    [...document.querySelectorAll('div')].forEach(el => {
      for (let key in el) {
        if (key.startsWith("__vue__")) {
          try {
            const vue = el[key];
            const cid = vue?.conversation?.contact?.id || vue?.contact?.id || vue?.$props?.conversation?.contact?.id;
            const lid = vue?.conversation?.contact?.locationId || vue?.contact?.locationId || vue?.$props?.conversation?.contact?.locationId;
            if (cid) {
              lastMatch = {
                contactId: cid,
                locationId: lid || window.__NUXT__?.state?.activeLocationId || ""
              };
            }
          } catch (e) {}
        }
      }
    });
    if (lastMatch) return lastMatch;
    contactId = window?.contact?.id || window.location.pathname.split("/").pop();
    locationId = window?.location_data?.id || window.__NUXT__?.state?.activeLocationId || "";
    return { contactId, locationId };
  }

  async function fetchContactData() {
    const { contactId, locationId } = getContactAndLocationId();
    const url = `${MAKE_WEBHOOK_BASE}?action=test_drive_get_contact&contact_id=${encodeURIComponent(contactId)}&location_id=${encodeURIComponent(locationId)}`;
    try {
      const res = await fetch(url);
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        console.error("Non-JSON response from webhook:", text);
        alert("Failed to fetch contact data: The server did not return valid JSON. Please check the webhook or try again.");
        return null;
      }
      if (!Array.isArray(data) || !data[0]) {
        alert("Failed to fetch contact data: No contact data found.");
        return null;
      }
      return {
        vin: data[0].Vin || "",
        make: data[0].Make || "",
        year: data[0].Year || "",
        model: data[0].Model || "",
        phone: data[0].Phone || "",
        stock: data[0].Stock || "",
        state: data[0].state || "",
        city: data[0].city || "",
        postal_code: data[0].postal || "",
        address1: data[0].Address || "",
        id_number: data[0]["ID Number"] || "",
        state_id: (data[0]["ID state"] || "").slice(0, 2),
        id_expiration: data[0]["ID Expiration"] || "",
        insurance_company: data[0]["Insurance Company"] || "",
        insurance_policy_number: data[0]["Insurance Policy"] || "",
        insurance_agent: data[0]["Insurance Agent"] || "",
        insurance_phone_number: data[0]["Insurance Phone"] || "",
        odometar: data[0].Odometar || "",
        first_name: data[0]["First Name"] || "",
        last_name: data[0]["Last Name"] || ""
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
    // --- Modal Structure ---
    const fieldLabels = {
      tag: "Dealer Plate", odometar: "Odometer", sales_person: "Sales Person", return_time: "Return Time", miles_allowed: "Miles Allowed",
      first_name: "First Name", last_name: "Last Name", phone: "Phone",
      address1: "Street Address", city: "City", state: "State", postal_code: "ZIP",
      id_number: "DL Number", state_id: "DL State", id_expiration: "DL Expiration",
      insurance_company: "Insurance Company", insurance_policy_number: "Policy #",
      insurance_agent: "Agent", insurance_phone_number: "Insurance Phone"
    };

    const modal = document.createElement("div");
    addClass(modal, "test-drive-modal-overlay");
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    const box = document.createElement("div");
    addClass(box, "test-drive-modal-box");
    box.innerHTML = `<h2 style='margin-top:0;'>Review Fields Before Printing</h2>`;

    // Close Button
    const closeBtn = document.createElement("div");
    closeBtn.innerText = "×";
    addClass(closeBtn, "test-drive-modal-close");
    closeBtn.onclick = () => modal.remove();
    box.appendChild(closeBtn);

    // QR + Vehicle + First Fields
    const topFlex = document.createElement("div");
    topFlex.style.cssText = "display: flex; justify-content: space-between; gap: 24px; align-items: flex-start;";

    const leftBlock = document.createElement("div");
    leftBlock.style.cssText = "flex: 1 1 65%;";

    const vehicleInfo = document.createElement("div");
    vehicleInfo.innerHTML = `
      <div style="font-weight:600;">Vehicle Info: ${values.year} ${values.make} ${values.model}</div>
      <div style="font-size:14px;color:#333;">Stock: ${values.stock} | VIN: ${values.vin}</div>
    `;
    vehicleInfo.style.marginBottom = "20px";
    leftBlock.appendChild(vehicleInfo);

    const inputs = {};
    let address1InputId = `address1-input-${Date.now()}`;
    firstSectionRows.forEach(row => {
      const rowDiv = document.createElement("div");
      rowDiv.style.cssText = "display:flex;gap:12px;margin-bottom:12px;";
      row.forEach(key => {
        const wrapper = document.createElement("div");
        wrapper.style.flex = "1";
        const label = document.createElement("label");
        label.textContent = fieldLabels[key] || key;
        label.style.cssText = "display:block;font-weight:600;margin-bottom:4px;font-size:13px;";
        const input = document.createElement("input");
        input.type = getInputType(key);
        input.value = values[key] || "";
        input.className = "test-drive-modal-input";
        if (key === "address1") {
          input.placeholder = "Start typing address...";
          input.id = address1InputId;
        }
        inputs[key] = input;
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        rowDiv.appendChild(wrapper);
      });
      leftBlock.appendChild(rowDiv);
    });

    // QR Code Area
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
    if (window.QRious) new QRious({ element: qrCanvas, value: qrUrl, size: 180 });

    topFlex.appendChild(leftBlock);
    topFlex.appendChild(qrWrapper);
    box.appendChild(topFlex);

    const divider = document.createElement("hr");
    box.appendChild(divider);

    layout.forEach(row => {
      if (row === "divider") {
        const hr = document.createElement("hr");
        hr.style.margin = "20px 0";
        box.appendChild(hr);
        return;
      }
      const rowDiv = document.createElement("div");
      rowDiv.style.cssText = "display:flex;gap:12px;margin-bottom:12px;";
      row.forEach(key => {
        const wrapper = document.createElement("div");
        wrapper.style.flex = "1";
        const label = document.createElement("label");
        label.textContent = fieldLabels[key] || key;
        label.style.cssText = "display:block;font-weight:600;margin-bottom:4px;font-size:13px;";
        const input = document.createElement("input");
        input.type = getInputType(key);
        input.value = values[key] || "";
        input.className = "test-drive-modal-input";
        if (key === "address1") input.placeholder = "Start typing address...";
        inputs[key] = input;
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        rowDiv.appendChild(wrapper);
      });
      box.appendChild(rowDiv);
    });

    // Submit Button
    const button = document.createElement("button");
    button.textContent = "Generate Document";
    button.style.cssText = "margin-top:20px;width:100%;padding:12px;background:#0069d9;color:white;border:none;border-radius:6px;font-size:16px;";
    button.onclick = () => {
      const result = { ...values };
      for (const key in inputs) {
        let val = inputs[key].value;
        if (["phone", "insurance_phone_number"].includes(key)) val = formatPhone(val);
        result[key] = val;
      }
      modal.remove();
      onSubmit(result);
    };

    box.appendChild(button);
    modal.appendChild(box);
    document.body.appendChild(modal);
  }

  async function generatePDF(data) {
    const fullName = `${data.first_name} ${data.last_name}`.trim();
    const cityStateZip = `${data.city}, ${data.state}, ${data.postal_code}`.replace(/,\s*,/g, ",");

    const annotations = [
      { text: data.stock, x: 56.23, y: 139.7 },
      { text: data.year, x: 154.64, y: 139.52 },
      { text: data.make, x: 272.22, y: 140.07 },
      { text: data.model, x: 448.94, y: 140.49 },
      { text: data.vin, x: 59.01, y: 162.55 },
      { text: data.tag, x: 276.48, y: 161.52 },
      { text: data.odometar, x: 442.09, y: 161.65 },
      { text: fullName, x: 49.93, y: 200.31 },
      { text: data.phone, x: 214.42, y: 201.05 },
      { text: data.address1, x: 48.76, y: 218.36 },
      { text: cityStateZip, x: 48.36, y: 235.97 },
      { text: data.id_number, x: 50.63, y: 255.47 },
      { text: data.state_id, x: 183.09, y: 254.72 },
      { text: data.id_expiration, x: 220.88, y: 255.26 },
      { text: data.insurance_company, x: 312.72, y: 199.1 },
      { text: data.insurance_policy_number, x: 313.58, y: 217.89 },
      { text: data.insurance_agent, x: 312.84, y: 237.26 },
      { text: data.insurance_phone_number, x: 311.91, y: 254.51 },
      { text: data.start_date, x: 455.77, y: 32.89 },
      { text: data.start_time, x: 456.51, y: 49.47 },
      { text: data.sales_person, x: 456.28, y: 64.05 },
      { text: fullName, x: 325.86, y: 280.14 },
      { text: data.dealership_name, x: 152.77, y: 302.63 },
      { text: data.return_time, x: 209.34, y: 435.85 },
      { text: data.miles_allowed, x: 141.51, y: 446.47 },
      { text: data.date_customer, x: 513.49, y: 700.68 },
      { text: data.date_sales, x: 515.09, y: 734.63 }
    ];

    const payload = {
      url: PDF_URL,
      annotations: annotations.map(a => ({ ...a, fontSize: 9, pages: "0" })),
      name: `test_drive_${Date.now()}.pdf`,
      async: false,
      encrypt: false,
      inline: true
    };

    const res = await fetch("https://api.pdf.co/v1/pdf/edit/add", {
      method: "POST",
      headers: {
        "x-api-key": API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (result.error) throw new Error(result.message || "Unknown error");
    return result.url;
  }

  // --- Email Modal (optional, you can keep your own) ---
  function showEmailModal(onSend) {
    const modal = document.createElement("div");
    addClass(modal, "test-drive-modal-overlay");
    const box = document.createElement("div");
    addClass(box, "test-drive-modal-box");
    box.innerHTML = `
      <h2 style="font-size:18px;color:#0069d9;margin:0 0 16px;">Send Document via Email</h2>
      <div style="margin-bottom:16px;">
        <label for="email-to" style="display:block;font-weight:bold;margin-bottom:8px;">To:</label>
        <input id="email-to" type="email" placeholder="Recipient's email" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:4px;font-size:14px;" required>
      </div>
      <div style="margin-bottom:16px;">
        <label for="email-subject" style="display:block;font-weight:bold;margin-bottom:8px;">Subject:</label>
        <input id="email-subject" type="text" placeholder="