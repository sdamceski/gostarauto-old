(async () => {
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

  // Improved: Robustly extract contactId and locationId from Vue instances or fallbacks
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
    // fallback for contact tab
    contactId = window?.contact?.id || window.location.pathname.split("/").pop();
    locationId = window?.location_data?.id || window.__NUXT__?.state?.activeLocationId || "";
    return { contactId, locationId };
  }

  async function fetchContactData() {
    const { contactId, locationId } = getContactAndLocationId();
    const url = `${MAKE_WEBHOOK_BASE}?action=test_drive_get_contact&contact_id=${encodeURIComponent(contactId)}&location_id=${encodeURIComponent(locationId)}`;
    try {
      const res = await fetch(url);
      // Defensive: check for non-JSON response
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (err) {
        // Log the raw response for debugging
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
    const fieldLabels = {
      tag: "Dealer Plate", odometar: "Odometer", sales_person: "Sales Person", return_time: "Return Time", miles_allowed: "Miles Allowed",
      first_name: "First Name", last_name: "Last Name", phone: "Phone",
      address1: "Street Address", city: "City", state: "State", postal_code: "ZIP",
      id_number: "DL Number", state_id: "DL State", id_expiration: "DL Expiration",
      insurance_company: "Insurance Company", insurance_policy_number: "Policy #",
      insurance_agent: "Agent", insurance_phone_number: "Insurance Phone"
    };

    const modal = document.createElement("div");
    modal.style.cssText = `position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;`;
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    const box = document.createElement("div");
    box.style.cssText = `position:relative;background:#fff;padding:30px;border-radius:10px;width:100%;max-width:700px;max-height:90vh;overflow-y:auto;box-shadow:0 10px 30px rgba(0,0,0,0.3);`;
    box.innerHTML = `<h2 style='margin-top:0;'>Review Fields Before Printing</h2>`;

    const closeBtn = document.createElement("div");
    closeBtn.innerText = "×";
    closeBtn.style.cssText = `position:absolute;top:10px;right:14px;font-size:20px;font-weight:bold;cursor:pointer;color:#888;`;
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
        input.style.cssText = "width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;";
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
        input.style.cssText = "width:100%;padding:8px;border:1px solid #ccc;border-radius:6px;";
        if (key === "address1") input.placeholder = "Start typing address...";
        inputs[key] = input;
        wrapper.appendChild(label);
        wrapper.appendChild(input);
        rowDiv.appendChild(wrapper);
      });
      box.appendChild(rowDiv);
    });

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

    // --- Google Places Autocomplete Integration ---
    setTimeout(() => {
      // Find the address1, city, state, and postal_code inputs by label text
      let addressInput, cityInput, stateInput, postalInput;
      Array.from(modal.querySelectorAll('label')).forEach(label => {
        const text = label.textContent.trim().toLowerCase();
        if (text === 'street address') addressInput = label.nextElementSibling;
        if (text === 'city') cityInput = label.nextElementSibling;
        if (text === 'state') stateInput = label.nextElementSibling;
        if (text === 'zip') postalInput = label.nextElementSibling;
      });
      if (!addressInput) return;
      loadGooglePlacesAPI(() => {
        if (addressInput._autocompleteAttached) return; // Prevent multiple
        addressInput._autocompleteAttached = true;
        const autocomplete = new google.maps.places.Autocomplete(addressInput, { types: ['address'], componentRestrictions: { country: 'us' } });
        autocomplete.addListener('place_changed', function () {
          const place = autocomplete.getPlace();
          const parsed = parseAddressComponents(place);
          if (parsed.address1) addressInput.value = parsed.address1;
          if (cityInput && parsed.city) cityInput.value = parsed.city;
          if (stateInput && parsed.state) stateInput.value = parsed.state;
          if (postalInput && parsed.postal_code) postalInput.value = parsed.postal_code;
        });
        addressInput.focus();
      });
    }, 0);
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

  // --- Document Generation & Emailing ---
  const emailModalHtml = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#333;">
      <h2 style="font-size:18px;color:#0069d9;margin:0 0 16px;">Send Document via Email</h2>
      <div style="margin-bottom:16px;">
        <label for="email-to" style="display:block;font-weight:bold;margin-bottom:8px;">To:</label>
        <input id="email-to" type="email" placeholder="Recipient's email" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:4px;font-size:14px;" required>
      </div>
      <div style="margin-bottom:16px;">
        <label for="email-subject" style="display:block;font-weight:bold;margin-bottom:8px;">Subject:</label>
        <input id="email-subject" type="text" placeholder="Email subject" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:4px;font-size:14px;" required>
      </div>
      <div style="margin-bottom:16px;">
        <label for="email-body" style="display:block;font-weight:bold;margin-bottom:8px;">Message:</label>
        <textarea id="email-body" rows="4" placeholder="Email message" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:4px;font-size:14px;"></textarea>
      </div>
      <div style="text-align:right;">
        <button id="send-email-btn" style="background:#0069d9;color:white;padding:10px 16px;border:none;border-radius:4px;font-size:14px;cursor:pointer;">
          Send Email
        </button>
      </div>
    </div>
  `;

  function showEmailModal(onSend) {
    const modal = document.createElement("div");
    modal.style.cssText = `position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:9999;`;
    const box = document.createElement("div");
    box.style.cssText = `background:#fff;padding:30px;border-radius:8px;width:100%;max-width:500px;box-shadow:0 4px 8px rgba(0,0,0,0.2);`;
    box.innerHTML = emailModalHtml;
    modal.appendChild(box);
    document.body.appendChild(modal);

    const closeModal = () => modal.remove();
    box.querySelector("#send-email-btn").onclick = async () => {
      const to = box.querySelector("#email-to").value.trim();
      const subject = box.querySelector("#email-subject").value.trim();
      const body = box.querySelector("#email-body").value.trim();
      if (!to || !subject) {
        alert("Please fill in all required fields.");
        return;
      }
      closeModal();
      onSend({ to, subject, body });
    };
    modal.onclick = (e) => { if (e.target === modal) closeModal(); };
  }

  // --- Main Logic ---
  const mergedData = await getMergedFormData();
  if (!mergedData) return alert("Failed to load data. Please try again.");

  const pdfUrl = await generatePDF(mergedData);
  if (!pdfUrl) return alert("Failed to generate PDF. Please try again.");

  // Auto-fill email fields based on merged data
  const defaultEmail = "sales@premiummotors.com";
  const emailSubject = `New Test Drive Document for ${mergedData.first_name} ${mergedData.last_name}`;
  const emailBody = `Hello,\n\nPlease find the attached test drive document for ${mergedData.first_name} ${mergedData.last_name}.\n\nBest regards,\nPremium Motors`;

  showEmailModal(async ({ to, subject, body }) => {
    try {
      await fetch("https://api.mailgun.net/v3/your-domain.com/messages", {
        method: "POST",
        headers: {
          "Authorization": "Basic " + btoa("api:your-api-key"),
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          from: `Premium Motors <${defaultEmail}>`,
          to: to,
          subject: subject,
          text: body,
          attachment: pdfUrl
        })
      });
      alert("Email sent successfully!");
    } catch (err) {
      alert("Failed to send email: " + err.message);
    }
  });

  // --- Debugging: Log merged data and PDF URL ---
  console.log("Merged Data:", mergedData);
  console.log("Generated PDF URL:", pdfUrl);
})();

// Add this at the end of your script to restore the Forms button functionality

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
    // Show the modal and PDF logic as before
    const formData = await getMergedFormData();
    if (!formData) return;
    showFieldModal(formData, async filled => {
      // Optionally, you can trigger PDF/email logic here if you want
      // await generatePDF(filled);
      // ...or call your main logic
      location.reload(); // Or trigger your main logic as needed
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

// Observe for the toolbar and inject the button
const observer = new MutationObserver(() => {
  const target = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
  if (target && !document.querySelector("#formDropdownBtn")) createFormButton();
});
observer.observe(document.body, { childList: true, subtree: true });