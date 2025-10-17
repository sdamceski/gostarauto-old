(async () => {
  const API_KEY = "saso@starautocrm.com_vUGJwC4TBeK3E84iKe0nCtfoeTzs6utEZckIItaFoNMRb56RxyGzDxFBT1ivtpXF";
  const PDF_URL = "https://storage.googleapis.com/msgsndr/geAOl3NEW1iIKIWheJcj/media/680af22a4af0d93630ec9749.pdf";

  const pad = (n) => (n < 10 ? '0' + n : n);
  const now = new Date();
  const middleEndianDate = `${pad(now.getMonth() + 1)}/${pad(now.getDate())}/${now.getFullYear()}`;
  const hour = now.getHours();
  const minute = now.getMinutes();
  const hourAMPM = `${(hour % 12) || 12}:${pad(minute)} ${hour >= 12 ? 'PM' : 'AM'}`;
  const returnBy = new Date(now.getTime() + 30 * 60000);
  const returnTimeValue = `${pad(returnBy.getHours())}:${pad(returnBy.getMinutes())}`;

  const requiredFields = [
    "stock", "year", "make", "model", "vin", "tag", "odometar",
    "first_name", "last_name", "phone",
    "address1", "city", "state", "postal_code",
    "id_number", "state_id", "id_expiration",
    "insurance_company", "insurance_policy_number", "insurance_agent", "insurance_phone_number",
    "start_date", "start_time", "sales_person", "dealership_name",
    "return_time", "miles_allowed", "date_customer", "date_sales"
  ];

  const fieldLabels = {
    stock: "Vehicle Stock #",
    year: "Vehicle Year",
    make: "Vehicle Make",
    model: "Vehicle Model",
    vin: "Vehicle VIN",
    tag: "Dealer Plate Number",
    odometar: "Current Odometer Reading",
    first_name: "First Name",
    last_name: "Last Name",
    phone: "Phone",
    address1: "Street Address",
    city: "City",
    state: "State",
    postal_code: "Zip Code",
    id_number: "Driver's License Number",
    state_id: "License State",
    id_expiration: "License Expiration",
    insurance_company: "Insurance Company",
    insurance_policy_number: "Policy Number",
    insurance_agent: "Insurance Agent",
    insurance_phone_number: "Insurance Phone #",
    start_date: "Start Date",
    start_time: "Start Time",
    sales_person: "Sales Person",
    dealership_name: "Dealership Name",
    return_time: "Return Vehicle By (Default 30 Minutes)",
    miles_allowed: "Miles Allowed (Default 30 Miles)",
    date_customer: "Date (Customer)",
    date_sales: "Date (Sales Person)"
  };

  let u = {};
  if (typeof window.user === "object" && window.user !== null) {
    u = window.user;
  } else if (window.__NUXT__?.state?.auth?.user) {
    u = window.__NUXT__.state.auth.user;
  }

  function extractContactFields() {
    const c = window.contact || {};
    return {
      stock: c.stock_ || "",
      vin: c.vin_ || "",
      year: c.year || "",
      make: c.make || "",
      model: c.model || "",
      tag: c.tag || "",
      odometar: c.mileage || "",
      first_name: c.first_name || "",
      last_name: c.last_name || "",
      phone: c.phone || "",
      address1: c.address1 || "",
      city: c.city || "",
      state: c.state || "",
      postal_code: c.postal_code || "",
      id_number: c.id_number || "",
      state_id: (c.state_id || "").slice(0, 2),
      id_expiration: c.id_expiration || "",
      insurance_company: c.insurance_company || "",
      insurance_policy_number: c.insurance_policy_number || "",
      insurance_agent: c.insurance_agent || "",
      insurance_phone_number: c.insurance_phone_number || "",
      start_date: middleEndianDate,
      start_time: hourAMPM,
      sales_person: `${u.first_name || ""} ${u.last_name || ""}`.trim(),
      dealership_name: window.location_data?.name || "",
      return_time: returnTimeValue,
      miles_allowed: "30",
      date_customer: middleEndianDate,
      date_sales: middleEndianDate
    };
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
    if (!result.error && result.url) {
      window.open(result.url, "_blank");
    } else {
      alert("PDF generation failed: " + (result.message || "Unknown error"));
    }
  }

  function showFieldModal(missing, currentValues, onSubmit) {
    const fieldLabels = {
      stock: "Vehicle Stock #",
      year: "Vehicle Year",
      make: "Vehicle Make",
      model: "Vehicle Model",
      vin: "Vehicle VIN",
      tag: "Dealer Plate Number",
      odometar: "Current Odometer Reading",
      first_name: "First Name",
      last_name: "Last Name",
      phone: "Phone",
      address1: "Street Address",
      city: "City",
      state: "State",
      postal_code: "Zip Code",
      id_number: "Driver's License Number",
      state_id: "License State",
      id_expiration: "License Expiration",
      insurance_company: "Insurance Company",
      insurance_policy_number: "Policy Number",
      insurance_agent: "Insurance Agent",
      insurance_phone_number: "Insurance Phone #",
      start_date: "Start Date",
      start_time: "Start Time",
      sales_person: "Sales Person",
      dealership_name: "Dealership Name",
      return_time: "Return Vehicle By (Default 30 Minutes)",
      miles_allowed: "Miles Allowed (Default 30 Miles)",
      date_customer: "Date (Customer)",
      date_sales: "Date (Sales Person)"
    };

    const modal = document.createElement("div");
    modal.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(0, 0, 0, 0.5); display: flex;
      justify-content: center; align-items: center; z-index: 9999;
    `;

    const box = document.createElement("div");
    box.style.cssText = `
      position: relative;
      background: #fff; padding: 30px; border-radius: 12px;
      width: 100%; max-width: 700px; max-height: 90vh;
      overflow-y: auto; font-family: Arial, sans-serif;
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);
    `;
    box.innerHTML = `<h2 style='margin-top: 0; font-size: 20px;'>Review Fields Before Printing</h2>`;

    const closeBtn = document.createElement("div");
    closeBtn.innerText = "×";
    closeBtn.style.cssText = `
      position: absolute; top: 10px; right: 14px;
      font-size: 20px; font-weight: bold; cursor: pointer; color: #888;
    `;
    closeBtn.onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
    box.appendChild(closeBtn);

    const inputs = {};
    const topFields = ["return_time", "miles_allowed", "odometar", "sales_person"];
    const groupedSections = {
      "Personal Information": ["first_name", "last_name", "phone", "id_number", "state_id", "id_expiration"],
      "Address Information": ["address1", "city", "state", "postal_code"],
      "Insurance Information": ["insurance_company", "insurance_policy_number", "insurance_agent", "insurance_phone_number"],
      "Other Information": ["stock", "year", "make", "model", "vin", "tag", "start_date", "start_time", "dealership_name", "date_customer", "date_sales"]
    };

    // 🔼 Manual fields at top
    const topGroup = document.createElement("div");
    topGroup.style.display = "grid";
    topGroup.style.gridTemplateColumns = "1fr 1fr";
    topGroup.style.gap = "16px";
    topGroup.style.marginBottom = "20px";

    topFields.forEach(key => {
      const wrapper = document.createElement("div");
      const input = document.createElement("input");
      input.type = key === "return_time" ? "time" : "text";
      input.value = currentValues[key] || "";
      input.style.cssText = "width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 6px;";
      wrapper.innerHTML = `<label style='display:block;font-weight:600;margin-bottom:4px;font-size:13px;'>${fieldLabels[key]}</label>`;
      wrapper.appendChild(input);
      inputs[key] = input;
      topGroup.appendChild(wrapper);
    });

    box.appendChild(topGroup);

    const note = document.createElement("p");
    note.innerText = "The following fields are missing. You can leave them blank or update them before generating.";
    note.style.fontSize = "13px";
    note.style.color = "#666";
    box.appendChild(note);

    // 🔽 Grouped missing fields by category
    Object.entries(groupedSections).forEach(([groupLabel, keys]) => {
      const groupFields = keys.filter(k => missing.includes(k));
      if (groupFields.length === 0) return;

      const title = document.createElement("h3");
      title.innerText = groupLabel;
      title.style.cssText = "margin-top: 20px; font-size: 16px; border-bottom: 1px solid #ddd; padding-bottom: 4px;";
      box.appendChild(title);

      const grid = document.createElement("div");
      grid.style.display = "grid";
      grid.style.gridTemplateColumns = "1fr 1fr";
      grid.style.gap = "16px";

      groupFields.forEach(key => {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = `<label style='display:block;font-weight:600;margin-bottom:4px;font-size:13px;'>${fieldLabels[key] || key}</label>`;
        const input = document.createElement("input");
        input.type = "text";
        input.value = currentValues[key] || "";
        input.style.cssText = "width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 6px;";
        inputs[key] = input;
        wrapper.appendChild(input);
        grid.appendChild(wrapper);
      });

      box.appendChild(grid);
    });

    const button = document.createElement("button");
    button.innerText = "Generate Document";
    button.style.cssText = `
      padding: 12px; width: 100%; background: #0069d9;
      color: #fff; border: none; border-radius: 6px;
      cursor: pointer; font-size: 16px; margin-top: 20px;
    `;

    const loader = document.createElement("div");
    loader.style.cssText = "text-align:center; margin-top:10px; font-size:14px; display:none; color:#333;";
    loader.innerText = "⏳ Generating document...";

    button.onclick = async () => {
      button.disabled = true;
      loader.style.display = "block";
      const filled = { ...currentValues };

      Object.keys(inputs).forEach(key => {
        let val = inputs[key].value;
        if (key === "return_time") {
          const [h, m] = val.split(":");
          const hr = +h;
          const suffix = hr >= 12 ? "PM" : "AM";
          const displayHour = (hr % 12) || 12;
          val = `${displayHour}:${m} ${suffix}`;
        }
        filled[key] = val;
      });

      modal.remove();
      await onSubmit(filled);
    };

    box.appendChild(button);
    box.appendChild(loader);
    modal.appendChild(box);
    document.body.appendChild(modal);
  }

  function createFormButton() {
    const container = document.querySelector("#toolbar-contact-buttons") || document.querySelector("#contact-buttons");
    if (!container || document.querySelector("#formDropdownBtn")) return;

    const btn = document.createElement("button");
    btn.id = "formDropdownBtn";
    btn.className = "btn btn-sm";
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
    dropdown.style.minWidth = "220px";
    dropdown.style.borderRadius = "6px";
    dropdown.innerHTML = `<div style='padding: 8px; cursor: pointer;'>📝 Test Drive Agreement</div>`;

    dropdown.firstChild.onclick = () => {
      dropdown.style.display = "none";
      const fieldData = extractContactFields();
      const missing = requiredFields.filter(k => !fieldData[k] || String(fieldData[k]).trim() === "");
      if (missing.length > 0) {
        showFieldModal(missing, fieldData, generatePDF);
      } else {
        generatePDF(fieldData);
      }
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
})();