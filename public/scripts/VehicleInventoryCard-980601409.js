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
  const dropdown = document.createElement("div");
  dropdown.style.cssText = `
    position: absolute;
    background: white;
    border: 1px solid #ccc;
    z-index: 9999;
    width: 100%;
    max-height: 300px;
    overflow-y: auto;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
  `;
  input.parentElement.style.position = "relative";
  input.parentElement.appendChild(dropdown);

  function showDropdown(term = "") {
    dropdown.innerHTML = "";
    const sorted = [...data].sort((a, b) => {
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
        dropdown.innerHTML = "";
      };

      dropdown.appendChild(item);
    });

    dropdown.style.display = matches.length ? "block" : "none";
  }

  input.addEventListener("input", () => {
    showDropdown(input.value.toLowerCase());
  });

  return {
    showDropdown,
    hide: () => (dropdown.style.display = "none")
  };
}

async function injectVehicleUI(inventory) {
  const vehicleInput = await waitForInput("contact.vehicle").catch(console.error);
  if (!vehicleInput) return;
  if (vehicleInput.parentElement.querySelector(".injected-vehicle-card")) return;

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
      vehicleInput.focus();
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
    const insideInput = vehicleInput.contains(e.target);
    if (!insideCard && !insideInput) {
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

  const response = await fetch(NOLC_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": NOLC_TOKEN
    },
    body: JSON.stringify({
      query: `
        query {
          inventoryCollection(where: { dealershipSubAccountId: { equals: "${locationId}" } }) {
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