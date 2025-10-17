console.log("🚗 Vehicle Script Using Noloco API + Dynamic Subaccount Loaded");

const NOLC_API = "https://api.portals.noloco.io/data/starauto";
const NOLC_TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoic2Fzb0BzdGFyYXV0b2NybS5jb20iLCJwcm9qZWN0Ijoic3RhcmF1dG8iLCJ0eXBlIjoiQVBJIiwiaWF0IjoxNzQ1MDMyMTg4fQ.5LL03HmbbFpeom_Nk5TSMvhqteOHx7TAckiv4XOISBk";
const fallbackImage = "https://storage.googleapis.com/msgsndr/geAOl3NEW1iIKIWheJcj/media/67eb76621870f484684e9b25.webp";

function getLocationId() {
  const match = window.location.href.match(/\/location\/([^/]+)/);
  const locationId = match ? match[1] : null;
  console.log("📍 Sub-Account (Location ID):", locationId);
  return locationId;
}

function setGHLValue(input, value) {
  if (!input || value === undefined) return;
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

async function waitForInput(name, timeout = 10000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const interval = setInterval(() => {
      const input = document.querySelector(`input[name='${name}']`);
      if (input) {
        clearInterval(interval);
        resolve(input);
      } else if (Date.now() - start > timeout) {
        clearInterval(interval);
        reject(`Timeout: ${name} not found`);
      }
    }, 300);
  });
}

function createVehicleCard(vehicle, toggleInputAndDropdown, isLoading = false) {
  const card = document.createElement("div");
  card.className = "injected-vehicle-card";
  card.style.cssText = `
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    margin-bottom: 10px;
    background: #f4f4f4;
    border: 1px solid #ccc;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    font-size: 14px;
    cursor: pointer;
  `;

  const img = document.createElement("img");
  img.src = isLoading ? fallbackImage : (vehicle?.featuredPhoto || fallbackImage);
  img.style.width = "90px";
  img.style.height = "55px";
  img.style.objectFit = "cover";
  img.style.borderRadius = "4px";

  const details = document.createElement("div");

  function updateCard(vehicleData) {
    img.src = vehicleData?.featuredPhoto || fallbackImage;
    details.innerHTML = vehicleData
      ? `<strong>${vehicleData.year} ${vehicleData.make} ${vehicleData.model} ${vehicleData.trim}</strong><br>
         Stock: ${vehicleData.stock} • ${vehicleData.miles ? Number(vehicleData.miles).toLocaleString() : "0"} mi`
      : `<em>Click to select a vehicle</em>`;
  }

  updateCard(isLoading ? null : vehicle);
  card.appendChild(img);
  card.appendChild(details);
  card.addEventListener("click", toggleInputAndDropdown);

  return { card, updateCard };
}

function createDropdown(input, data, onSelect) {
  // --- Status Filter Buttons ---
  let currentStatus = "ACTIVE";
  const statusOptions = [
    { label: "Active", value: "ACTIVE" },
    { label: "Inactive", value: "INACTIVE" },
    { label: "All", value: "ALL" }
  ];

  // Count vehicles by status
  const statusCounts = {
    ACTIVE: data.filter(v => v.status === "ACTIVE").length,
    INACTIVE: data.filter(v => v.status === "INACTIVE").length,
    ALL: data.filter(v => v.status === "ACTIVE" || v.status === "INACTIVE").length
  };

  // Dropdown container (panel)
  const dropdownPanel = document.createElement("div");
  dropdownPanel.style.cssText = `
    position: absolute;
    background: white;
    border: 1px solid #ccc;
    z-index: 9999;
    width: 100%;
    max-width: 420px;
    max-height: 340px;
    overflow-y: auto;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
    left: 0;
    top: 40px;
    display: none;
    flex-direction: column;
    padding: 0;
  `;

  // Filter Buttons Container
  const filterBar = document.createElement("div");
  filterBar.style.cssText = `
    display: flex;
    gap: 8px;
    padding: 8px 10px 0 10px;
    background: white;
    z-index: 2;
    width: 100%;
    box-sizing: border-box;
  `;

  // Create filter buttons
  statusOptions.forEach(opt => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerText = `${opt.label} (${statusCounts[opt.value]})`;
    btn.style.cssText = `
      border: none;
      background: ${opt.value === "ACTIVE" ? "#186ad6" : "#f3f6fa"};
      color: ${opt.value === "ACTIVE" ? "#fff" : "#234"};
      font-weight: 600;
      border-radius: 6px;
      padding: 6px 14px;
      font-size: 15px;
      cursor: pointer;
      transition: background 0.13s, color 0.13s;
      outline: none;
    `;
    btn.className = `status-btn status-btn-${opt.value.toLowerCase()}`;
    if (opt.value === "ACTIVE") btn.dataset.selected = "true";
    btn.onclick = () => {
      currentStatus = opt.value;
      // Update button styles
      filterBar.querySelectorAll("button").forEach(b => {
        b.style.background = "#f3f6fa";
        b.style.color = "#234";
        b.removeAttribute("data-selected");
      });
      btn.style.background = "#186ad6";
      btn.style.color = "#fff";
      btn.dataset.selected = "true";
      showDropdown(searchInput.value.toLowerCase());
    };
    filterBar.appendChild(btn);
  });

  // Search input (inside dropdown panel)
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Search for vehicle (year, make, model, stock, VIN...)";
  searchInput.style.cssText = `
    width: 96%;
    margin: 10px 2% 0 2%;
    padding: 8px 10px;
    border-radius: 6px;
    border: 1px solid #bbb;
    font-size: 15px;
    background: #fafcff;
    display: block;
    box-sizing: border-box;
  `;

  // Results container
  const resultsContainer = document.createElement("div");
  resultsContainer.style.cssText = `
    width: 100%;
    margin-top: 8px;
    max-height: 220px;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 0;
  `;

  dropdownPanel.appendChild(searchInput);
  dropdownPanel.appendChild(filterBar);
  dropdownPanel.appendChild(resultsContainer);

  input.parentElement.style.position = "relative";
  input.parentElement.appendChild(dropdownPanel);

  function showDropdown(term = "") {
    // Clear previous results
    resultsContainer.innerHTML = "";

    // Filter by status
    let filtered = data.filter(v => v.status === "ACTIVE" || v.status === "INACTIVE");
    if (currentStatus === "ACTIVE") filtered = filtered.filter(v => v.status === "ACTIVE");
    else if (currentStatus === "INACTIVE") filtered = filtered.filter(v => v.status === "INACTIVE");
    // else "ALL" shows both

    // Search filter
    const sorted = [...filtered].sort((a, b) => {
      const aKey = `${a.make} ${a.model} ${a.year}`.toLowerCase();
      const bKey = `${b.make} ${b.model} ${b.year}`.toLowerCase();
      return aKey.localeCompare(bKey);
    });
    const matches = sorted.filter(v =>
      `${v.year} ${v.make} ${v.model} ${v.trim} ${v.stock}`.toLowerCase().includes(term)
    );

    matches.forEach(vehicle => {
      const item = document.createElement("div");
      item.style.cssText = `
        display: flex;
        align-items: center;
        padding: 8px;
        cursor: pointer;
        border-bottom: 1px solid #eee;
      `;

      const image = document.createElement("img");
      image.src = vehicle.featuredPhoto || fallbackImage;
      image.style.cssText = `
        width: 60px;
        height: 40px;
        object-fit: cover;
        border-radius: 4px;
        margin-right: 10px;
      `;

      const text = document.createElement("div");
      text.innerHTML = `
        <strong>${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}</strong><br>
        Vin#: ${vehicle.vin} | Stock #: ${vehicle.stock}<br>
        Price: $${Number(vehicle.listedPrice).toLocaleString()}
      `;

      item.appendChild(image);
      item.appendChild(text);

      item.onclick = () => {
        onSelect(vehicle);
        input.style.display = "none";
        input.value = "";
        dropdownPanel.style.display = "none";
      };

      resultsContainer.appendChild(item);
    });

    dropdownPanel.style.display = "flex";
    // Keep search input focused for typing
    searchInput.focus();
  }

  function hideDropdown() {
    dropdownPanel.style.display = "none";
  }

  // Show/hide logic
  input.addEventListener("input", () => {
    // Not used, searchInput handles filtering
  });

  searchInput.addEventListener("input", () => {
    showDropdown(searchInput.value.toLowerCase());
  });

  // Expose show/hide for card click
  return {
    showDropdown: () => {
      searchInput.value = "";
      showDropdown("");
    },
    hide: hideDropdown
  };
}

async function injectVehicleUI(inventory) {
  const vehicleInput = await waitForInput("contact.vehicle").catch(console.error);
  if (!vehicleInput) return;
  if (vehicleInput.parentElement.querySelector(".injected-vehicle-card")) return;

  // Hide the original input by default
  vehicleInput.style.display = "none";

  const yearInput = document.querySelector("input[name='contact.year']");
  const makeInput = document.querySelector("input[name='contact.make']");
  const modelInput = document.querySelector("input[name='contact.model']");
  const trimInput = document.querySelector("input[name='contact.trim']");
  const vinInput = document.querySelector("input[name='contact.vin_']");
  const stockInput = document.querySelector("input[name='contact.stock_']");
  const mileageInput = document.querySelector("input[name='contact.mileage']");
  let vdpUrlInput = document.querySelector("input[name='contact.vdp_url']");

  let dropdownInstance;

  const toggleInputAndDropdown = () => {
    const isVisible = vehicleInput.style.display === "block";
    if (isVisible) {
      vehicleInput.style.display = "none";
      vehicleInput.value = "";
      dropdownInstance.hide();
    } else {
      vehicleInput.style.display = "block";
      dropdownInstance.showDropdown();
    }
  };

  const { card, updateCard } = createVehicleCard(null, toggleInputAndDropdown, true);
  vehicleInput.parentElement.insertBefore(card, vehicleInput);

  const stockValue = stockInput?.value?.trim();
  const vinValue = vinInput?.value?.trim();
  const matchedVehicle = inventory.find(v =>
    v.stock === stockValue || (!stockValue && v.vin === vinValue)
  );

  if (matchedVehicle) {
    const priceInput = document.querySelector("input[name='contact.listed_price']");
    [
      { input: yearInput, value: matchedVehicle.year },
      { input: makeInput, value: matchedVehicle.make },
      { input: modelInput, value: matchedVehicle.model },
      { input: trimInput, value: matchedVehicle.trim },
      { input: vinInput, value: matchedVehicle.vin },
      { input: stockInput, value: matchedVehicle.stock },
      { input: mileageInput, value: matchedVehicle.miles },
      { input: priceInput, value: Number(matchedVehicle.listedPrice).toLocaleString() }
    ].forEach(({ input, value }) => {
      if (input && (!input.value || input.value.trim().toLowerCase() !== String(value).trim().toLowerCase())) {
        setGHLValue(input, value);
      }
    });

    updateCard(matchedVehicle);
    vehicleInput.style.display = "none";

    if (!vdpUrlInput) {
      waitForInput("contact.vdp_url", 15000).then(el => {
        vdpUrlInput = el;
        if (matchedVehicle.vdpUrl) {
          setGHLValue(vdpUrlInput, matchedVehicle.vdpUrl);
        }
      });
    } else if (matchedVehicle.vdpUrl) {
      setGHLValue(vdpUrlInput, matchedVehicle.vdpUrl);
    }
  }

  dropdownInstance = createDropdown(vehicleInput, inventory, (selected) => {
    setGHLValue(yearInput, selected.year);
    setGHLValue(makeInput, selected.make);
    setGHLValue(modelInput, selected.model);
    setGHLValue(trimInput, selected.trim);
    setGHLValue(vinInput, selected.vin);
    setGHLValue(stockInput, selected.stock);
    setGHLValue(mileageInput, selected.miles);
    const priceInput = document.querySelector("input[name='contact.listed_price']");
    if (priceInput && selected.listedPrice) {
      setGHLValue(priceInput, Number(selected.listedPrice).toLocaleString());
    }
    if (vdpUrlInput && selected.vdpUrl) {
      setGHLValue(vdpUrlInput, selected.vdpUrl);
    }
    updateCard(selected);
    vehicleInput.style.display = "none";
    vehicleInput.value = "";
  });

  document.addEventListener("click", (e) => {
    const insideCard = card.contains(e.target);
    // Check if click is inside dropdown panel or search input
    const dropdownPanel = vehicleInput.parentElement.querySelector("div[style*='z-index: 9999']");
    const insideDropdown = dropdownPanel && dropdownPanel.contains(e.target);
    if (!insideCard && !insideDropdown) {
      vehicleInput.style.display = "none";
      vehicleInput.value = "";
      dropdownInstance.hide();
    }
  });
}

async function initCombinedVehicle() {
  if (!window.location.href.includes("/contacts/")) return;

  const locationId = getLocationId();
  if (!locationId) {
    console.error("❌ No location ID found. Cannot load inventory.");
    return;
  }

  // Only fetch ACTIVE and INACTIVE vehicles
  const response = await fetch(NOLC_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": NOLC_TOKEN
    },
    body: JSON.stringify({
      query: `
        query {
          inventoryCollection(
            where: {
              dealershipSubAccountId: { equals: "${locationId}" }
              status: { in: ["ACTIVE", "INACTIVE"] }
            }
          ) {
            edges {
              node {
                id
                uuid
                stock
                vin
                year
                make
                model
                trim
                listedPrice
                featuredPhoto
                vdpUrl
                miles
                status
              }
            }
          }
        }
      `
    })
  }).then(res => res.json());

  const inventory = response.data.inventoryCollection.edges.map(e => e.node);

  await injectVehicleUI(inventory);

  const observer = new MutationObserver(() => {
    const vehicleInput = document.querySelector("input[name='contact.vehicle']");
    const card = document.querySelector(".injected-vehicle-card");
    if (vehicleInput && !card && vehicleInput.offsetParent !== null) {
      injectVehicleUI(inventory);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

setTimeout(initCombinedVehicle, 500);