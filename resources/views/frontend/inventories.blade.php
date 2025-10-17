@extends('frontend.layouts.app')
@push('style')
    <style>

    </style>
@endpush
@section('content')
    <section class="inventorySection">
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <div class="row g-2 align-items-center inventory-search-container">

                        <!-- Search Input -->
                        <div class="col-12 col-md-6 col-lg-6">
                            <div class="inventorySearchContainer d-flex align-items-center position-relative">
                                <input type="text" class="form-control search-input"
                                    placeholder="Search by make, model, or features...">
                                <i class="fas fa-search position-absolute end-0 me-3 text-muted"></i>
                            </div>
                        </div>

                        <!-- Filters + Dropdown -->
                        <div class="col-12 col-md-6 col-lg-6 d-flex justify-content-md-end justify-content-start">
                            <div class="inventoryFilterDropdown d-flex align-items-center">

                                <!-- Filters Button -->
                                <button class="btn btn-outline-secondary toggle-filters-btn me-2" id="toggleFiltersBtn">
                                    <div class="filterButton d-flex align-items-center">
                                        <i class="fas fa-sliders-h me-1"></i><span>Filters</span>
                                    </div>
                                </button>

                                <!-- Dropdown -->
                                <div class="dropdown">
                                    <button class="btn btn-outline-secondary dropdown-toggle dropdown-button"
                                        id="dropdownButton" aria-haspopup="true" aria-expanded="false" type="button"
                                        onclick="toggleDropdown()">
                                        Featured First
                                    </button>
                                    <ul class="dropdown-menu" id="dropdownMenu" role="menu" aria-orientation="vertical"
                                        aria-labelledby="dropdownButton">
                                        <li class="FeaturedList" role="menuitem" tabindex="0">Featured First</li>
                                        <li class="FeaturedList" role="menuitem" tabindex="0">Price: Low to High
                                        </li>
                                        <li class="FeaturedList" role="menuitem" tabindex="0">Price: High to Low
                                        </li>
                                        <li class="FeaturedList" role="menuitem" tabindex="0">Year: Newest First
                                        </li>
                                        <li class="FeaturedList" role="menuitem" tabindex="0">Mileage: Low to High
                                        </li>
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row" id="Appliedfilters">
                <div class="col-12">
                    <div class="row">

                        <div class="row filtersHeader align-items-center justify-content-between mb-3">
                            <!-- Left -->
                            <div class="col-6 d-flex align-items-center">
                                <p class="mb-0 fw-bold">Advanced Features</p>
                            </div>

                            <!-- Right -->
                            <div class="col-6 d-flex justify-content-end filtersClears">
                                <i id="removeFiltersBtn"
                                    class="fas fa-times d-flex align-items-center justify-content-center"
                                    style="cursor:pointer; color:white; border-radius:50%; padding:6px 8px; font-size:10px;">
                                </i>
                                <button id="clearAllBtn" class="btn btn-sm ms-2"
                                    style="background:#1a1a1d; color:white; border:none; border-radius:5px; cursor:pointer;">
                                    Clear All
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Filter Groups -->
                    <div class="row filtersGroups g-3">
                        <!-- Left column (filter groups) -->
                        <div class="col-12 col-lg-6">
                            <div class="row g-2">
                                <div class="col-12 col-sm-4">
                                    <div class="filter-group m-2">
                                        <p class="filter-title fw-semibold">Make</p>
                                        <div class="filter-options" id="make-filters">
                                            <!-- Make filters will be inserted here -->
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-4">
                                    <div class="filter-group m-2">
                                        <p class="filter-title fw-semibold">Body Type</p>
                                        <div class="filter-options" id="body-type-filters">
                                            <!-- Body type filters will be inserted here -->
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-4">
                                    <div class="filter-group m-2">
                                        <p class="filter-title fw-semibold">Status</p>
                                        <div class="filter-options" id="status-filters">
                                            <!-- Status filters will be inserted here -->
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Right column (sliders) -->
                        <div class="col-12 col-lg-5">
                            <div class="row ">
                                <div class="col-12 col-sm-6 col-md-6">
                                    <div class="slider">
                                        <div class="range-slider">
                                            <div class="range-values">
                                                <span id="mileageMinValue"></span> - <span id="mileageMaxValue"></span>
                                            </div>
                                            <input type="range" id="mileageRangeMin" min="0" max="200000"
                                                step="1000">
                                            <input type="range" id="mileageRangeMax" min="0" max="200000"
                                                step="1000">
                                            <div class="slider-track" id="mileageTrack"></div>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-12 col-sm-6 col-md-6">
                                    <div class="slider">
                                        <div class="range-slider">
                                            <div class="range-values">
                                                <span id="priceMinValue"></span> - <span id="priceMaxValue"></span>
                                            </div>
                                            <input type="range" id="priceRangeMin" min="0" max="500000"
                                                step="1000">
                                            <input type="range" id="priceRangeMax" min="0" max="500000"
                                                step="1000">
                                            <div class="slider-track" id="priceTrack"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <div class="row">
                <div class="products-container" id="products-container">
                    <!-- Vehicle cards will be inserted here -->
                </div>
                <div class="pagination">
                    <button id="prevBtn" class="Theme-button">Previous</button>
                    <span>Page</span>
                    <select id="pageSelect"></select>
                    <span id="totalPages"></span>
                    <button id="nextBtn" class="Theme-button">Next</button>
                </div>
            </div>
        </div>
        </div>
    </section>
    <!-- Boot strap model structure for buttons -->
    <div class="modal fade" id="appModal" tabindex="-1" aria-labelledby="appModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-scrollable custom-size custom-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="appModalLabel"></h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body" id="appModalBody">
                    <!-- Content injected here -->
                </div>
                <div class="modal-footer" id="appModalFooter">
                    <!-- Footer injected here -->
                </div>
            </div>
        </div>
    </div>
@endsection

@push('script')
@endpush
