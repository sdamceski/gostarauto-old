async function loadPartials() {
  try {
    const [headerHtml, footerHtml] = await Promise.all([
      fetch("partials/header.html").then((r) => r.text()),
      fetch("partials/footer.html").then((r) => r.text()),
    ]);

    document.getElementById("header").innerHTML = headerHtml;
    document.getElementById("footer").innerHTML = footerHtml;

    // Highlight active nav
    const file = location.pathname.split("/").pop() || "index.html";
    const active = document.querySelector(`#header a[data-page="${file}"]`);
    if (active) active.classList.add("active");

    // Footer year
    const y = document.querySelector("#footer #year");
    if (y) y.textContent = new Date().getFullYear();
  } catch (e) {
    console.error("Failed loading partials:", e);
  }
}

document.addEventListener("DOMContentLoaded", loadPartials);

document.addEventListener("DOMContentLoaded", function () {
  const carouselTrack = document.getElementById("carouselTrack") ?? "";
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const indicatorsContainer = document.getElementById("carouselIndicators");
  const statusElement = document.getElementById("carouselStatus");

  // Brand data
  const brands = [
    {
      name: "Audi",
      count: 2,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9a9dd12b65647e1fcbc0e.png",
      width: 200,
      height: 112,
    },
    {
      name: "BMW",
      count: 3,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9a9f057df8a2ac8e2b669.png",
      width: 200,
      height: 200,
    },
    {
      name: "Mercedes",
      count: 4,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9aa0512b65642abfcc15c.png",
      width: 200,
      height: 200,
    },
    {
      name: "Toyota",
      count: 5,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9aa1a11b82f7b81bec3bf.png",
      width: 200,
      height: 60,
    },
    {
      name: "Chevrolet",
      count: 2,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9aa2e02d5ed4370f9aa2a.png",
      width: 200,
      height: 60,
    },
    {
      name: "Honda",
      count: 3,
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Honda.svg",
      width: 200,
      height: 100,
    },
    {
      name: "Ford",
      count: 4,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9aadc11b82f847fbedc98.png",
      width: 200,
      height: 80,
    },
    {
      name: "Volkswagen",
      count: 3,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9ab3112b656227cfcf119.png",
      width: 200,
      height: 200,
    },
    {
      name: "Nissan",
      count: 2,
      logo: "https://storage.googleapis.com/msgsndr/6Bp6xq8xMkkdrYKY8HSl/media/68b9aa55b94d23ac6bf0475d.png",
      width: 200,
      height: 60,
    },
    {
      name: "Hyundai",
      count: 5,
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_logo.svg",
      width: 200,
      height: 100,
    },
    {
      name: "Kia",
      count: 3,
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Kia_logo.svg",
      width: 200,
      height: 80,
    },
  ];

  function createBrandCard(brand) {
    return `
                    <div class="brand-card">
                        <img src="${brand.logo}" class="brand-logo" alt="${brand.name}">
                        <div class="brand-count">(${brand.count})</div>
                        <div class="brand-text">Vehicles Available</div>
                        <a href="#" class="brand-link">View Collection →</a>
                    </div>
                `;
  }

  brands.forEach((brand) => {
    carouselTrack.innerHTML += createBrandCard(brand);
  });

  const cards = document.querySelectorAll(".brand-card");
  const cardWidth = cards[0].offsetWidth + 20;
  const totalCards = cards.length;
  let currentPosition = 0;
  let autoSlideInterval;
  let isTransitioning = false;

  for (let i = 0; i < totalCards; i++) {
    const indicator = document.createElement("div");
    indicator.classList.add("carousel-indicator");
    if (i === 0) indicator.classList.add("active");
    indicator.addEventListener("click", () => goToCard(i));
    indicatorsContainer.appendChild(indicator);
  }

  const indicators = document.querySelectorAll(".carousel-indicator");

  // Clone cards for infinite loop
  function cloneCards() {
    // Clone first set of cards to append at the end
    for (let i = 0; i < totalCards; i++) {
      const clone = cards[i].cloneNode(true);
      carouselTrack.appendChild(clone);
    }

    // Clone last set of cards to prepend at the beginning
    for (let i = totalCards - 1; i >= 0; i--) {
      const clone = cards[i].cloneNode(true);
      carouselTrack.prepend(clone);
    }

    // Adjust starting position to show the first original card
    currentPosition = totalCards;
    updateCarouselPosition(false);
  }

  // Update carousel position
  function updateCarouselPosition(animate = true) {
    if (!animate) {
      carouselTrack.style.transition = "none";
    } else {
      carouselTrack.style.transition = "transform 0.5s ease";
    }

    carouselTrack.style.transform = `translateX(-${
      currentPosition * cardWidth
    }px)`;

    // Update indicators and status
    const actualPosition =
      ((currentPosition % totalCards) + totalCards) % totalCards;
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle("active", index === actualPosition);
    });

    statusElement.textContent = `${actualPosition + 1} / ${totalCards}`;
  }

  // Move to next card
  function nextCard() {
    if (isTransitioning) return;
    isTransitioning = true;

    currentPosition++;
    updateCarouselPosition();

    // Check if we've moved to the cloned set at the end
    if (currentPosition >= totalCards * 2) {
      setTimeout(() => {
        currentPosition = totalCards;
        updateCarouselPosition(false);
        isTransitioning = false;
      }, 500);
    } else {
      setTimeout(() => {
        isTransitioning = false;
      }, 500);
    }
  }

  // Move to previous card
  function prevCard() {
    if (isTransitioning) return;
    isTransitioning = true;

    currentPosition--;
    updateCarouselPosition();

    // Check if we've moved to the cloned set at the beginning
    if (currentPosition < 0) {
      setTimeout(() => {
        currentPosition = totalCards - 1;
        updateCarouselPosition(false);
        isTransitioning = false;
      }, 500);
    } else {
      setTimeout(() => {
        isTransitioning = false;
      }, 500);
    }
  }

  // Go to specific card
  function goToCard(index) {
    if (isTransitioning) return;
    isTransitioning = true;

    // Calculate position in the middle set
    currentPosition = totalCards + index;
    updateCarouselPosition();

    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  }

  // Start auto sliding
  function startAutoSlide() {
    autoSlideInterval = setInterval(nextCard, 3000); // Change card every 3 seconds
  }

  // Stop auto sliding
  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  // Event listeners
  nextBtn.addEventListener("click", () => {
    nextCard();
    stopAutoSlide();
    startAutoSlide();
  });

  prevBtn.addEventListener("click", () => {
    prevCard();
    stopAutoSlide();
    startAutoSlide();
  });

  // Pause auto sliding on hover
  carouselTrack.addEventListener("mouseenter", stopAutoSlide);
  carouselTrack.addEventListener("mouseleave", startAutoSlide);

  // Initialize
  cloneCards();
  startAutoSlide();

  // Handle window resize
  window.addEventListener("resize", () => {
    const newCardWidth = cards[0].offsetWidth + 20;
    if (newCardWidth !== cardWidth) {
      location.reload(); // Simple solution for demo
    }
  });
});

// Active menu link as per page

window.addEventListener("DOMContentLoaded", () => {
  function ActiveMenuLink() {
    const currentLocation = window.location.href.split("ssoWebsite/")[1];

    const menuLinks = document.querySelectorAll("#mainNav ul li a");

    menuLinks.forEach((link) => {
      const href = link.getAttribute("href");

      if (currentLocation === href) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

//   function backButtonToHome() {
//     // Back Button click to home
//     const backButtonHome = document.querySelector(".back-home");
//     const backButtonInventory = document.querySelector("#backToInventory");

//     if (backButtonHome) {
//       backButtonHome.addEventListener("click", (e) => {
//         e.preventDefault();
//         window.location.href = "/sassoWebsite/index.html";
//       });
//     }
//     if (backButtonInventory) {
//       backButtonInventory.addEventListener("click", (e) => {
//         e.preventDefault();
//         window.location.href = "/sassoWebsite/inventory.html";
//       });
//     }
//   }
  setTimeout(() => {
    ActiveMenuLink();
    backButtonToHome();
  }, 1000);
});

window.addEventListener("DOMContentLoaded", () => {
  (() => {
    // Inject CSS dynamically
    const style = document.createElement("style");
    style.textContent = `
    #Appliedfilters.hidden {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
    }

    #Appliedfilters.visible {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
    }
  `;
    document.head.appendChild(style);

    // Select elements
    const toggleFilter = document.querySelector("#toggleFiltersBtn");
    const appliedFilters = document.querySelector("#Appliedfilters");

    // Make sure it's hidden by default
    if (appliedFilters) {
      appliedFilters.classList.remove("visible");
      appliedFilters.classList.add("hidden");
    }

    // Toggle visibility on button click
    if (toggleFilter && appliedFilters) {
      toggleFilter.addEventListener("click", () => {
        appliedFilters.classList.toggle("visible");
        appliedFilters.classList.toggle("hidden");
      });
    }
  })();
});

document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".cardContainer");

  if (card) {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".badgeButtons")) {
        return;
      }
      window.location.href = "inventoryDetail.html";
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const appModalEl = document.getElementById("appModal");
  const appModal = new bootstrap.Modal(appModalEl);
  const modalTitle = document.getElementById("appModalLabel");
  const modalBody = document.getElementById("appModalBody");
  const modalFooter = document.getElementById("appModalFooter");

  function openModal({ title, body, footer }) {
    modalTitle.textContent = title;
    modalBody.innerHTML = body;
    modalFooter.innerHTML = footer || ``;
    appModal.show();
  }

  // Finance Modal
  document.querySelector("#Finance").addEventListener("click", () => {
    openModal({
      title: "Finance Form",
      body: `<iframe src="https://app2.starautocrm.com/+/-Eb71UihF/wchAnCRHH?dealerIdVal=geAOl3NEW1iIKIWheJcj&inventoryId=3274" style="width:100%; height:100%; border:none;"><iframe>`,
    });
  });

  // Inquire Modal
document.querySelector("#Inquire").addEventListener("click", () => {
  openModal({
    title: "Live Chat",
    body: `<div id="ghl-chat-container" style="width:100%; height:500px;"></div>`
  });

  const container = document.getElementById("ghl-chat-container");
  if (!document.getElementById("ghl-chat-script")) {
    const s = document.createElement("script");
    s.id = "ghl-chat-script";
    s.src = "https://beta.leadconnectorhq.com/loader.js";
    s.setAttribute("data-resources-url", "https://beta.leadconnectorhq.com/chat-widget/loader.js");
    s.setAttribute("data-widget-id", "66f5c1c72e885223a2e2cfb0");
    container.appendChild(s);
  }
});




  // Calculator Modal
  document.querySelector("#Calculator").addEventListener("click", () => {
    openModal({
      title: "Payment Calculator",
      body: getCalculator(42900),
    });
  });

  function getCalculator(price) {
    return `<div  class="payment-calculator ">
                    <h3 >Payment Calculator</h3>
                    <form >
                      <div class="form-group-attached">
                        <div class="form-group form-group-default">
                          <p>Vehicle Price</p>
                          <input class="form-control field" type="number" step="0.1" id="vehicle_price" data-v-min="0" value="${price}" placeholder="Vehicle Price" autocomplete="off">
                        </div>
                        <div class="row">
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Down Payment</p>
                              <input class="form-control field" type="number" id="down_payment" value="0" placeholder="Down Payment">
                            </div>
                          </div>
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Trade-In Value</p>
                              <input class="form-control field" type="number" id="trade_in" value="0" placeholder="Trade-In Value">
                            </div>
                          </div>
                        </div>
                        <div class="form-group form-group-default">
                          <p>Sales Tax Percentage</p>
                          <input class="form-control field" type="number" step="0.1" id="sales_tax" value="2.90" placeholder="Sales Tax Percentage">
                        </div>
                        <div class="row">
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Interest Rate</p>
                              <input class="form-control field" type="number" step="0.1"  id="interest_rate" value="2.88" placeholder="Interest Rate">
                            </div>
                          </div>
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Term</p>
                              <select class="form-control field" id="term" placeholder="Term">
                                                                  <option>12</option>
                                                                  <option>24</option>
                                                                  <option>36</option>
                                                                  <option>48</option>
                                                                  <option>60</option>
                                                                  <option>66</option>
                                                                  <option>72</option>
                                                                  <option>84</option>
                                                      </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="form-group-attached m-t-10 finance-totals">
                        <div class="row">
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Amount Financed</p>
                              <input class="form-control " type="text" id="amount_financed" value="0" placeholder="Amount Financed" disabled="">
                            </div>
                          </div>
                          <div class="col-sm-6">
                            <div class="form-group form-group-default">
                              <p>Monthly Payment</p>
                              <input class="form-control " type="text" id="monthly_payment" value="0" placeholder="Monthly Payment" disabled="">
                            </div>
                          </div>
                        </div>
                      </div>
                      <p style="font-size: 12px; margin-top: 15px;">This calculation is only an estimate and is not an accurate representation of the actual monthly payment. Interest rate and term are subject to credit approval. It may include other taxes, fees, regulatory charges, etc.</p>
                    </form>
                  </div>`;
  }

  function calculateData() {
    let parent = document.querySelector(".payment-calculator");
    let t = {};
    document.querySelectorAll(".payment-calculator .field").forEach((xt) => {
      let value = xt.value == "" ? 0 : xt.value;
      value = value.includes(".") ? parseFloat(value) : parseInt(value);
      t[xt.id] = value;
    });
    if (t?.term == "0") {
      t.term = 66;
      parent.querySelector("#term").value = 66;
    }

    t.financed_amount =
      ((t.vehicle_price - t.trade_in) * t.sales_tax) / 100 +
      t.vehicle_price -
      t.down_payment -
      t.trade_in;
    var a = (0.01 * parseFloat(t.interest_rate)) / 12,
      e = parseInt(t.term);
    (t.financed_amount += t.financed_amount * (a / (365 / 12)) * 0),
      (e =
        0 < a
          ? (function (e, a) {
              a = Math.pow(10, a);
              return Math.round(e * a) / a;
            })(
              (t.financed_amount * (a * Math.pow(1 + a, e))) /
                (Math.pow(1 + a, e) - 1),
              2
            )
          : t.financed_amount / e),
      (t.monthly_payment = e),
      (parent.querySelector("[id='amount_financed']").value =
        t.financed_amount),
      (parent.querySelector("[id='monthly_payment']").value =
        t.monthly_payment);
  }

  setTimeout(function () {
    document.querySelectorAll(".payment-calculator .field").forEach((t) => {
      t.addEventListener("change", calculateData);
      t.addEventListener("input", calculateData);
      t.addEventListener("paste", calculateData);
    });
  });

  setTimeout(()=>{
    calculateData();
  },1000)

  const inventories = [
    {
      node: {
        id: "3274",
        name: "2015 Toyota Avalon Limited",
        vehicleOptions:
          "Sunroof/Moonroof,Navigation System,Leather Seats,Heated Seats,Bluetooth,Backup Camera,Moonroof / Sunroof: anti-trapping  power glass, sliding sunshade, tilt/slide,Driver seat: heated  ventilated,Driver seat power adjustments: height  lumbar, reclining  10,Front headrests: adjustable  2,Front seat type: bucket,Passenger seat: heated,Passenger seat power adjustments: reclining  8",
      },
    },
  ];

  const vehicleOptions = inventories[0].node.vehicleOptions
    .split(",")
    .map((opt) => opt.trim())
    .filter((opt) => opt);
  const featureSpans = document.querySelectorAll("#vehicle-features span");
if(featureSpans){
  featureSpans.forEach((span, index) => {
    if (vehicleOptions[index]) {
      span.textContent = vehicleOptions[index];
    }
  });
}else{
  console.log("Not Found")
}
});

