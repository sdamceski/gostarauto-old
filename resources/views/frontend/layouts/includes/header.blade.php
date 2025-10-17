
  <!-- Header -->
  <nav class="navbar navbar-expand-lg navbar-dark  border-bottom border-secondary">
    <div class="container">
      <!-- Logo -->
      <a class="navbar-brand d-flex align-items-center" href="index.html">
        <img src="https://storage.googleapis.com/msgsndr/m8DUw8YqG0op3R2z9mov/media/68a733c6e2fbddfb893b6fa8.svg"
          alt="Premium Motors" height="40" class="me-2">
      </a>

      <!-- Mobile toggle (no JS needed, handled by Bootstrap) -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
        aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Menu items -->
      <div class="collapse navbar-collapse flex-grow-0" id="mainNav">
        <ul class="navbar-nav me-5 mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link d-flex align-items-center gap-1" href="{{ route('frontend.index') }}">
              <i class="fas fa-home"></i> Home
            </a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="{{ route('frontend.inventories') }}"><i class="fas fa-car"></i> Inventory</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="{{ route('frontend.privacy') }}"><i class="fas fa-chart-bar"></i> Privacy Policy</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="{{ route('frontend.contact') }}"><i class="fas fa-phone-alt"></i> Contact Us</a>
          </li>
        </ul>

        <!-- Right buttons -->
        <div class="row g-2">
          <div class="col-12 col-md-auto">
            <a href="tel:(555)123-AUTO"
              class="btn btn-outline-light btn-sm w-100 d-flex justify-content-center align-items-center gap-2 balckThemButton">
              <i class="fas fa-phone-alt"></i> (555) 123-AUTO
            </a>
          </div>
          <div class="col-12 col-md-auto">
            <a href="contact.html#schedule"
              class="btn btn-warning btn-sm w-100 d-flex justify-content-center align-items-center gap-2 theme-gradient-button">
              <i class="fas fa-calendar-alt"></i> Schedule Visit
            </a>
          </div>
        </div>
      </div>
    </div>
  </nav>

  <!-- Bootstrap JS (required for toggler to work) -->

