@extends('frontend.layouts.app')
@push('style')
    <style>

    </style>
@endpush
@section('content')
    <section class="Theme-Section-Setting">
        <div class="container">
            <div class="row">
                <div class="col-12">
                    <a href="{{ route('frontend.index') }}" class="back-home mb-4 d-inline-flex align-items-center">
                        <i class="fas fa-arrow-left"></i> Back to Home
                    </a>
                </div>
            </div>
        </div>
    </section>
    <section>
        <div class="container">
            <div class="row g-4">
                <!-- Left form -->
                <div class="col-lg-8">
                    <form class="Card-Background-Color rounded-3 p-4 h-100 d-flex flex-column justify-content-between"
                        aria-label="Send Us a Message Form" novalidate>
                        <div>
                            <div class="d-flex align-items-center gap-2 mb-2 fw-semibold small">
                                <i class="far fa-comment-alt Theme-Icon-style"></i>
                                <span>Send Us a Message</span>
                            </div>
                            <p class="form-text mb-4">Fill out the form below and we'll get back to you within 2
                                hours
                                during business hours.</p>
                            <div class="row g-3 mb-3">
                                <div class="col-sm-6 d-flex flex-column">
                                    <label for="firstName" class="form-label Theme-fields-Label">First Name</label>
                                    <input type="text" class="Theme-form-input-field" id="firstName"
                                        placeholder="Enter your first name" required />
                                </div>
                                <div class="col-sm-6 d-flex flex-column">
                                    <label for="lastName" class="form-label Theme-fields-Label">Last Name</label>
                                    <input type="text" class="Theme-form-input-field" id="lastName"
                                        placeholder="Enter your last name" required />
                                </div>
                                <div class="col-sm-6 d-flex flex-column">
                                    <label for="email" class="form-label Theme-fields-Label">Email Address</label>
                                    <input type="email" class="Theme-form-input-field" id="email"
                                        placeholder="your.email@example.com" required />
                                </div>
                                <div class="col-sm-6 d-flex flex-column">
                                    <label for="phone" class="form-label Theme-fields-Label">Phone Number</label>
                                    <input type="tel" class="Theme-form-input-field" id="phone"
                                        placeholder="+1 (555) 123-4567" />
                                </div>
                            </div>
                            <div class="mb-3 d-flex flex-column">
                                <label for="vehicle" class="form-label Theme-fields-Label">Vehicle of
                                    Interest</label>
                                <select class=".Theme-form-select-option form-select" id="vehicle"
                                    aria-label="Select a vehicle">
                                    <option selected disabled>Select a vehicle</option>
                                    <option>Vehicle 1</option>
                                    <option>Vehicle 2</option>
                                    <option>Vehicle 3</option>
                                </select>
                            </div>
                            <div class="mb-4 d-flex flex-column">
                                <label for="message" class="form-label Theme-fields-Label">Message *</label>
                                <textarea class="Theme-textarea-input-field form-control" id="message" rows="5"
                                    placeholder="Tell us about your automotive needs, questions, or how we can assist you..." required></textarea>
                            </div>
                        </div>
                        <div class="d-flex gap-3 flex-wrap ">
                            <button type="submit"
                                class="btn theme-gradient-button  d-flex align-items-center gap-2 flex-grow-1 flex-sm-grow-0">
                                <i class="fas fa-paper-plane"></i> Send Message
                            </button>
                            <button type="button"
                                class="btn Theme-dark-button  align-items-center gap-2 flex-grow-1 flex-sm-grow-0">
                                <i class="fas fa-car"></i> Browse Inventory
                            </button>
                        </div>
                    </form>
                </div>
                <!-- Right side contact and location -->
                <div class="col-lg-4 d-flex flex-column gap-4">
                    <!-- Quick Contact -->
                    <section class="Card-Background-Color rounded-3 p-4">
                        <div class="d-flex align-items-center gap-2 fw-semibold small mb-3">
                            <i class="fas fa-phone-alt Theme-Icon-style"></i>
                            <span>Quick Contact</span>
                        </div>
                        <div class="d-flex align-items-start mb-3">
                            <div class="Theme-Icon-With-Text">
                                <i class="fas fa-phone-alt"></i>
                            </div>
                            <div class="small-text-gray">
                                <div class="fw-semibold text-white">Sales Hotline</div>
                                +1 (555) 123-LUXE
                            </div>
                        </div>
                        <div class="d-flex align-items-start mb-3">
                            <div class="Theme-Icon-With-Text">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div class="small-text-gray">
                                <div class="fw-semibold text-white">Email</div>
                                sales@PremiumMotors.com
                            </div>
                        </div>
                        <div class="d-flex align-items-start mb-3">
                            <div class="Theme-Icon-With-Text">
                                <i class="far fa-comment-alt"></i>
                            </div>
                            <div class="small-text-gray">
                                <div class="fw-semibold text-white">Live Chat</div>
                                Available 9AM-8PM
                            </div>
                        </div>
                        <hr />
                        <button type="button"
                            class="btn theme-gradient-button w-100 d-flex align-items-center justify-content-center gap-2 mt-3">
                            <i class="far fa-calendar-alt"></i> Schedule Appointment
                        </button>
                    </section>
                    <!-- Our Locations -->
                    <section class="Card-Background-Color rounded-3 p-4">
                        <div class="d-flex align-items-center gap-2 fw-semibold small mb-3">
                            <i class="fas fa-map-marker-alt Theme-Icon-style"></i>
                            <span>Our Locations</span>
                        </div>
                        <hr />
                        <div class="small-text-gray location-details mb-3">
                            <div><strong><i class="fas fa-wrench"></i> Service Center</strong></div>
                            <div>456 Service Boulevard</div>
                            <div>Premium City, PC 12346</div>
                            <div class="d-flex align-items-center">
                                <i class="far fa-clock"></i>
                                Mon-Fri: <strong>8AM-6PM</strong>, Sat: <strong>9AM-4PM</strong>
                            </div>
                        </div>
                        <button type="button"
                            class="btn Theme-dark-button w-100 d-flex align-items-center justify-content-center gap-2">
                            <i class="fas fa-paper-plane"></i> Get Directions
                        </button>
                    </section>
                </div>
            </div>
        </div>
    </section>
    <!-- Showroom section -->
    <section class="Theme-Section-Setting">
        <div class="container">
            <div class="row Card-Background-Color">
                <div class="col-12">
                    <div class="d-flex align-items-center gap-2 fw-semibold small mb-2">
                        <i class="fas fa-map-marker-alt Theme-Icon-style"></i>
                        <span>Visit Our Showroom</span>
                    </div>
                    <p class="small-text-gray mb-3">Experience luxury automotive excellence in person at our
                        state-of-the-art
                        facility</p>
                    <div class="position-relative rounded-3 overflow-hidden" style="width: 100%; max-width: 100%;">
                        <img src="https://storage.googleapis.com/a1aa/image/7527e7b9-d85e-4102-7e73-60365352723e.jpg"
                            alt="Black SUV vehicle driving on a road with autumn colored trees in the background"
                            class="w-100 h-100 object-fit-cover" style="max-height: 320px; object-fit: cover;"
                            width="1200" height="320" />
                        <div class="showroom-overlay">
                            <i class="fas fa-map-marker-alt Theme-Icon-style"></i>
                            <div>Premium Motors <strong>Showroom</strong></div>
                            <div class="small-text-gray">123 Luxury Drive, Premium City</div>
                            <button type="button"
                                class="theme-gradient-button d-flex align-items-center gap-2 flex-sm-grow-0 fx-10 py-1 rounded-3">
                                <i class="fas fa-paper-plane"></i> Get Directions
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
@endsection

@push('script')
@endpush
