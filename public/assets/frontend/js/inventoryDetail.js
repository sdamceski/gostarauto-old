// Image gallery logic
(function () {
  const images = [
    {
      main: "https://cdn.dealrimages.com/RW%2FZZ%2FPJ%2FG1BNXBQ2V9CQ5Z.jpg?h=800",
      thumb:
        "https://storage.googleapis.com/a1aa/image/3a1727f9-fbf1-4880-486f-ee85fb8c17df.jpg",
      altMain:
        "Silver Mercedes-Benz S-Class S580 parked outdoors with yellow accents on grille, wheels, and side trim, overcast sky background",
      altThumb:
        "Thumbnail of silver Mercedes-Benz S-Class S580 side view with yellow accents",
    },
    {
      main:  "https://cdn.dealrimages.com/RW%2FZZ%2FPJ%2FG1BNXBQ2V9CQ5Z.jpg?h=800",
      thumb:
        "https://storage.googleapis.com/a1aa/image/7aa339a2-09ed-4a28-3fdc-c8b5634da525.jpg",
      altMain:
        "Placeholder image 2 with black line art of mountain and sun on white background",
      altThumb:
        "Placeholder thumbnail 2 with black line art of mountain and sun on white background",
    },
    {
      main:  "https://cdn.dealrimages.com/RW%2FZZ%2FPJ%2FG1BNXBQ2V9CQ5Z.jpg?h=800",
      thumb:
        "https://storage.googleapis.com/a1aa/image/95edd898-fd63-4ceb-b05b-5142ee3b119f.jpg",
      altMain:
        "Placeholder image 3 with black line art of mountain and sun on white background",
      altThumb:
        "Placeholder thumbnail 3 with black line art of mountain and sun on white background",
    },
    {
      main:  "https://cdn.dealrimages.com/RW%2FZZ%2FPJ%2FG1BNXBQ2V9CQ5Z.jpg?h=800",
      thumb:
        "https://storage.googleapis.com/a1aa/image/95edd898-fd63-4ceb-b05b-5142ee3b119f.jpg",
      altMain:
        "Placeholder image 3 with black line art of mountain and sun on white background",
      altThumb:
        "Placeholder thumbnail 3 with black line art of mountain and sun on white background",
    },
  ];
  
  let currentIndex = 0;
  const mainImage = document.getElementById("mainImage");
  const imageCount = document.getElementById("imageCount");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const thumbnails = document.querySelectorAll(".thumbnail-btn");

  function updateGallery(index) {
    currentIndex = index;
    mainImage.src = images[index].main;
    mainImage.alt = images[index].altMain;
    imageCount.textContent = index + 1 + " / " + images.length;
    thumbnails.forEach((btn, i) => {
      if (i === index) {
        btn.classList.add("active");
        btn.setAttribute("aria-current", "true");
      } else {
        btn.classList.remove("active");
        btn.removeAttribute("aria-current");
      }
    });
  }

  prevBtn.addEventListener("click", () => {
    let newIndex = currentIndex - 1;
    if (newIndex < 0) newIndex = images.length - 1;
    updateGallery(newIndex);
  });

  nextBtn.addEventListener("click", () => {
    let newIndex = currentIndex + 1;
    if (newIndex >= images.length) newIndex = 0;
    updateGallery(newIndex);
  });

  thumbnails.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-index"), 10);
      updateGallery(idx);
    });
  });

  updateGallery(0);
})();

(() => {
  // ===== CSS (injected) =====
  const style = document.createElement("style");
  style.textContent = `
    .imgbox-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      padding: 24px;
    }
    .imgbox {
      background: #111827; /* near Tailwind gray-900 */
      color: #e5e7eb;      /* gray-200 */
      border-radius: 12px;
      box-shadow: 0 15px 40px rgba(0,0,0,.55);
      width: min(600px, 92vw);      /* small preview box */
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      position: relative;
      animation: imgbox-fade .18s ease-out;
    }
    .imgbox-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 12px;
      background: #1f2937; /* gray-800 */
      border-bottom: 1px solid rgba(255,255,255,0.06);
      user-select: none;
    }
    .imgbox-title {
      font-size: 14px;
      opacity: .9;
    }
    .imgbox-actions {
      display: flex;
      gap: 6px;
      margin-left: auto;
    }
    .imgbox-btn {
      background: none;
      border: 0;
      color: inherit;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      padding: 6px 8px;
      border-radius: 8px;
    }
    .imgbox-btn:hover, .imgbox-btn:focus {
      background: rgba(255,255,255,0.08);
      outline: none;
    }
    .imgbox-img {
      width: 100%;
      height: auto;
      object-fit: contain;
      background: #0b0f19;
      max-height: calc(85vh - 44px); /* subtract toolbar */
    }

    /* Fullscreen layout adjustments */
    .imgbox.is-fullscreen {
      width: 100vw !important;
      height: 100vh !important;
      border-radius: 0;
      max-height: none;
    }
    .imgbox.is-fullscreen .imgbox-img {
      flex: 1;
      width: 100%;
      height: 100%;
      max-height: none;
      object-fit: contain;
    }
    .imgbox.is-fullscreen .imgbox-toolbar {
      position: absolute;
      top: 10px;
      left: 10px;
      right: 10px;
      border-radius: 10px;
      background: rgba(31,41,55,0.9);
      backdrop-filter: saturate(120%) blur(2px);
    }

    @keyframes imgbox-fade {
      from { opacity: 0; transform: scale(.98); }
      to   { opacity: 1; transform: scale(1); }
    }

    @media (max-width: 480px) {
      .imgbox { width: 96vw; }
      .imgbox-btn { font-size: 18px; }
    }
  `;
  document.head.appendChild(style);

  // ===== Helpers for Fullscreen (cross-browser) =====
  const fs = {
    element() {
      return (
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement ||
        null
      );
    },
    async request(el) {
      const req =
        el.requestFullscreen ||
        el.webkitRequestFullscreen ||
        el.msRequestFullscreen;
      if (req) return req.call(el);
      // no real FS available -> throw so we can fallback
      throw new Error("Fullscreen API not supported");
    },
    async exit() {
      const ex =
        document.exitFullscreen ||
        document.webkitExitFullscreen ||
        document.msExitFullscreen;
      if (ex) return ex.call(document);
    },
  };

  // ===== Main: click the image to open preview box =====
  const mainImage = document.querySelector("#mainImage");
  if (!mainImage) return;

  mainImage.addEventListener("click", () => {
    if (document.querySelector(".imgbox-overlay")) return;

    const overlay = document.createElement("div");
    overlay.className = "imgbox-overlay";

    const modal = document.createElement("div");
    modal.className = "imgbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");

    // Toolbar
    const toolbar = document.createElement("div");
    toolbar.className = "imgbox-toolbar";

    const title = document.createElement("div");
    title.className = "imgbox-title";
    title.textContent = "Image preview";

    const actions = document.createElement("div");
    actions.className = "imgbox-actions";

    const fsBtn = document.createElement("button");
    fsBtn.className = "imgbox-btn";
    fsBtn.setAttribute("aria-label", "Enter full screen");
    fsBtn.textContent = "⤢"; // enter fullscreen icon

    const closeBtn = document.createElement("button");
    closeBtn.className = "imgbox-btn";
    closeBtn.setAttribute("aria-label", "Close preview");
    closeBtn.innerHTML = "&times;";

    actions.appendChild(fsBtn);
    actions.appendChild(closeBtn);
    toolbar.appendChild(title);
    toolbar.appendChild(actions);

    // Image
    const img = document.createElement("img");
    img.className = "imgbox-img";
    img.src = mainImage.src;
    img.alt = mainImage.alt || "Preview image";

    modal.appendChild(toolbar);
    modal.appendChild(img);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // === Behavior ===
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (fs.element()) {
          fs.exit();
        } else {
          close();
        }
      }
    };

    const onFsChange = () => {
      const isFS = !!fs.element();
      modal.classList.toggle("is-fullscreen", isFS);
      fsBtn.textContent = isFS ? "⤡" : "⤢"; // ⤡ = exit fs icon
      fsBtn.setAttribute(
        "aria-label",
        isFS ? "Exit full screen" : "Enter full screen"
      );
    };

    const close = () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFsChange);
      document.removeEventListener("webkitfullscreenchange", onFsChange);
      if (fs.element()) fs.exit();
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    };

    closeBtn.addEventListener("click", close);

    // Click outside modal -> close
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        close();
      }
    });

    // Toggle fullscreen (real Fullscreen API)
    fsBtn.addEventListener("click", async () => {
      try {
        if (!fs.element()) {
          await fs.request(modal); // fullscreen the whole modal (toolbar + image)
        } else {
          await fs.exit();
        }
      } catch {
        // Fallback: if FS not supported, expand to fill viewport visually
        modal.classList.toggle("is-fullscreen");
        const isFS = modal.classList.contains("is-fullscreen");
        fsBtn.textContent = isFS ? "⤡" : "⤢";
        fsBtn.setAttribute(
          "aria-label",
          isFS ? "Exit full screen" : "Enter full screen"
        );
      }
    });

    // Double-click image also toggles fullscreen
    img.addEventListener("dblclick", () => fsBtn.click());

    // Esc handling + FS state updates
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
  });
})();
