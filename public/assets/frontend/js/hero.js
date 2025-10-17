import lightGallery from "https://cdn.skypack.dev/lightgallery@2.4.0";

import lgThumbnail from "https://cdn.skypack.dev/lightgallery@2.4.0/plugins/thumbnail";

const $lgContainer = document.getElementById("inline-gallery-container");
const $thumbnailContainer = document.getElementById("thumbnail-container");

// Car data with images and specifications
const carData = [
{
    id: 1,
    makeMode: "2024 Porsche",
    title: "911 Turbo S",
    price: "$215,000",
    certified: true,
    mileage: "1,200 miles",
    engine: "3.8L Twin-Turbo",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Porsche 911 Turbo S</h4>
                    <p>Certified Pre-Owned with only 1,200 miles</p>
                  </div>`,
  },
  {
    id: 2,
    makeMode: "2023 Audi",
    title: "R8 V10",
    price: "$185,900",
    certified: true,
    mileage: "3,500 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2023 Audi R8 V10</h4>
                    <p>Certified Pre-Owned with only 3,500 miles</p>
                  </div>`,
  },
  {
    id: 3,
    makeMode: "2024 Porsche",
    title: "911 Turbo S",
    price: "$215,000",
    certified: true,
    mileage: "1,200 miles",
    engine: "3.8L Twin-Turbo",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Porsche 911 Turbo S</h4>
                    <p>Certified Pre-Owned with only 1,200 miles</p>
                  </div>`,
  },
  {
    id: 4,
    makeMode: "2023 Audi",
    title: "R8 V10",
    price: "$185,900",
    certified: true,
    mileage: "3,500 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2023 Audi R8 V10</h4>
                    <p>Certified Pre-Owned with only 3,500 miles</p>
                  </div>`,
  },
  {
    id: 5,
    makeMode: "2024 Lamborghini",
    title: "Huracán",
    price: "$245,000",
    certified: true,
    mileage: "800 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1503376780353-7b66b6321a12?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Lamborghini Huracán</h4>
                    <p>Certified Pre-Owned with only 800 miles</p>
                  </div>`,
  },
  {
    id: 6,
    makeMode: "2024 Porsche",
    title: "911 Turbo S",
    price: "$215,000",
    certified: true,
    mileage: "1,200 miles",
    engine: "3.8L Twin-Turbo",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Porsche 911 Turbo S</h4>
                    <p>Certified Pre-Owned with only 1,200 miles</p>
                  </div>`,
  },
  {
    id: 7,
    makeMode: "2023 Audi",
    title: "R8 V10",
    price: "$185,900",
    certified: true,
    mileage: "3,500 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2023 Audi R8 V10</h4>
                    <p>Certified Pre-Owned with only 3,500 miles</p>
                  </div>`,
  },
  {
    id: 8,
    makeMode: "2024 Porsche",
    title: "911 Turbo S",
    price: "$215,000",
    certified: true,
    mileage: "1,200 miles",
    engine: "3.8L Twin-Turbo",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Porsche 911 Turbo S</h4>
                    <p>Certified Pre-Owned with only 1,200 miles</p>
                  </div>`,
  },
  {
    id: 9,
    makeMode: "2023 Audi",
    title: "R8 V10",
    price: "$185,900",
    certified: true,
    mileage: "3,500 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2023 Audi R8 V10</h4>
                    <p>Certified Pre-Owned with only 3,500 miles</p>
                  </div>`,
  },
  {
    id: 10,
    makeMode: "2024 Porsche",
    title: "911 Turbo S",
    price: "$215,000",
    certified: true,
    mileage: "1,200 miles",
    engine: "3.8L Twin-Turbo",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2024 Porsche 911 Turbo S</h4>
                    <p>Certified Pre-Owned with only 1,200 miles</p>
                  </div>`,
  },
  {
    id: 11,
    makeMode: "2023 Audi",
    title: "R8 V10",
    price: "$185,900",
    certified: true,
    mileage: "3,500 miles",
    engine: "5.2L V10",
    transmission: "Automatic",
    thumb:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=240&q=80",
    subHtml: `<div class="lightGallery-captions">
                    <h4>2023 Audi R8 V10</h4>
                    <p>Certified Pre-Owned with only 3,500 miles</p>
                  </div>`,
  },
  
];

const STATIC_IMAGE =
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=80";


const dynamicEl = carData.map((car) => ({
  src: STATIC_IMAGE,
    subHtml: car.subHtml,
}));
const dynamicEl2 = carData.map((car) => ({
  thumb: car.thumb,
  subHtml: car.subHtml,
}));

let thumbnailsToRender = [...carData];

if (carData.length < 5) {
  let i = 0;
  while (thumbnailsToRender.length < 5) {
    thumbnailsToRender.push(carData[i % carData.length]);
    i++;
  }
}

thumbnailsToRender.forEach((car, index=3) => {
  const thumbnail = document.createElement("img");
  thumbnail.src = car.thumb;
  thumbnail.alt = car.title;
  thumbnail.className = "car-thumbnail";

  if (index === 3) {
    thumbnail.classList.add("active");
  }

  thumbnail.addEventListener("click", () => {
    document.querySelectorAll(".car-thumbnail").forEach((t) =>
      t.classList.remove("active")
    );
    thumbnail.classList.add("active");
    inlineGallery.slide(index % carData.length); 
    updateCarInfo(car);
  });
  $thumbnailContainer.appendChild(thumbnail);
});


const inlineGallery = lightGallery($lgContainer, {
  container: $lgContainer,
  dynamic: true,
  hash: false,
  closable: false,
  showMaximizeIcon: true,
  appendSubHtmlTo: ".lg-item",
  slideDelay: 50,
  plugins: [lgThumbnail],
  dynamicEl: dynamicEl,
  dynamicEl: dynamicEl2,
  thumbWidth: 250,
  thumbHeight: "150px",
  thumbMargin: 20,
  mobileSettings: {
    controls: true,
    showCloseIcon: true,
    download: false,
    rotate: false,
  },
});

function updateCarInfo(car) {
  document.getElementById("car-makemodel").textContent = car.makeMode;
  document.getElementById("car-title").textContent = car.title;
  document.getElementById("car-price").textContent = car.price;
  document.getElementById("car-mileage").textContent = car.mileage;
  document.getElementById("car-engine").textContent = car.engine;
  document.getElementById("car-transmission").textContent = car.transmission;

  const certifiedBadge = document.querySelector(".certified-badge");
  if (car.certified) {
    certifiedBadge.style.display = "inline-block";
  } else {
    certifiedBadge.style.display = "none";
  }
}

$lgContainer.addEventListener("lgBeforeSlide", (event) => {
  const { index } = event.detail;
  const car = carData[index];

  document.querySelectorAll(".car-thumbnail").forEach((t, i) => {
    if (i === index) {
      t.classList.add("active");
    } else {
      t.classList.remove("active");
    }
  });

  updateCarInfo(car);
});




let currentIndex = 0;
const autoRotateInterval = 4000; 

function autoRotate() {
  currentIndex = (currentIndex + 1) % carData.length;
  inlineGallery.slide(currentIndex);
}
setTimeout(() => {
  inlineGallery.openGallery();

  // Start auto rotate
  setInterval(autoRotate, autoRotateInterval);
}, 200);




