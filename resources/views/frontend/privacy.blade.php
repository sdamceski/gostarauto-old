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
                    <header class="text-center mb-5">
                        <div class="d-flex justify-content-center align-items-center mb-2 gap-2 header-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            <h1 class="mb-0 theme-heading">Privacy Policy</h1>
                        </div>
                        <p class="mb-2"
                            style="max-width: 36rem; margin-left:auto; margin-right:auto; font-size: 0.875rem;">
                            Your privacy is paramount to us at Premium Motors. This policy outlines how we collect,
                            use, and protect your personal information.
                        </p>
                        <div class="last-updated d-flex justify-content-center align-items-center gap-1">
                            <i class="far fa-clock"></i>
                            <span>Last updated: December 2024</span>
                        </div>
                    </header>
                </div>
            </div>
        </div>
    </section>
    <section class="Theme-Section-Setting">
        <div class="container">
            <div class="row Card-Background-Color">
                <div class="col-12">
                    <div class="card card-custom mb-4">
                        <div class="card-body">
                            <div class="d-flex align-items-start mb-2 gap-2">
                                <i class="fas fa-eye mt-1 Theme-Icon-style"></i>
                                <span>Privacy at a Glance</span>
                            </div>
                            <p class="section-subtitle">Key points about how we handle your data</p>
                            <div class="row text-start">
                                <div class="col-md-6 d-flex mb-3">
                                    <div class="icon-box">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"
                                            focusable="false">
                                            <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
                                            <path d="M3 10h18" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="section-title mb-1">Data Collection</p>
                                        <p style="font-size: 0.75rem; color: #d4d4d4; margin-bottom: 0;">
                                            We collect only essential information needed to provide you with
                                            exceptional automotive services.
                                        </p>
                                    </div>
                                </div>
                                <div class="col-md-6 d-flex mb-3">
                                    <div class="icon-box">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"
                                            focusable="false">
                                            <rect x="9" y="11" width="6" height="5" rx="1"
                                                ry="1" />
                                            <path d="M12 17v1" />
                                            <path d="M12 11V7a3 3 0 0 1 6 0v4" />
                                            <path d="M6 11v-1a3 3 0 0 1 6 0v1" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="section-title mb-1">Data Security</p>
                                        <p style="font-size: 0.75rem; color: #d4d4d4; margin-bottom: 0;">
                                            Your information is protected with industry-leading encryption and
                                            security measures.
                                        </p>
                                    </div>
                                </div>
                                <div class="col-md-6 d-flex mb-3">
                                    <div class="icon-box">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"
                                            focusable="false">
                                            <path d="M17 10h4v10H3V10h4" />
                                            <path d="M9 10V6a3 3 0 0 1 6 0v4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="section-title mb-1">No Sharing</p>
                                        <p style="font-size: 0.75rem; color: #d4d4d4; margin-bottom: 0;">
                                            We never sell your personal information to third parties without your
                                            explicit consent.
                                        </p>
                                    </div>
                                </div>
                                <div class="col-md-6 d-flex mb-3">
                                    <div class="icon-box">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"
                                            focusable="false">
                                            <rect x="9" y="7" width="6" height="8" rx="1" ry="1" />
                                            <path d="M9 7v-2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p class="section-title mb-1">Your Rights</p>
                                        <p style="font-size: 0.75rem; color: #d4d4d4; margin-bottom: 0;">
                                            You have full control over your data with rights to access, modify, or
                                            delete your information.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
    <section class="Theme-Section-Setting">
        <div class="container">
            <div class="row Card-Background-Color">
                <div class="col-12"></div>
                <div class="card card-custom">
                    <div class="card-body">
                        <p class="mb-1" style="font-size: 0.875rem;">1. Information We Collect</p>
                        <p class="mb-4" style="font-size: 0.875rem;">Details about the types of information we
                            gather</p>

                        <div class="mb-4">
                            <p class="section-title mb-2">Personal Information</p>
                            <ul class="list-custom">
                                <li><span>Contact Details:</span> Name, email address, phone number, mailing
                                    address</li>
                                <li><span>Financial Information:</span> Credit score range, income verification
                                    (for financing applications)</li>
                                <li><span>Vehicle Preferences:</span> Preferred makes, models, features, and
                                    budget range</li>
                                <li><span>Trade-in Information:</span> Current vehicle details, condition, and
                                    estimated value</li>
                            </ul>
                        </div>

                        <hr class="divider" />

                        <div>
                            <p class="section-title mb-2">Technical Information</p>
                            <ul class="list-custom">
                                <li><span>Device Information:</span> Browser type, operating system, device
                                    identifiers</li>
                                <li><span>Usage Data:</span> Pages visited, time spent, search queries,
                                    interaction patterns</li>
                                <li><span>Location Data:</span> IP address-based location (with your consent)
                                </li>
                            </ul>
                        </div>
                        <hr class="divider" />

                        <div>
                            <ul class="list-custom">
                                <li>Access the personal information we hold about you</li>
                                <li>Request correction or deletion of your personal information</li>
                                <li>Object to or restrict certain processing activities</li>
                                <li>Withdraw consent (where applicable)</li>
                                <li>Opt out of marketing communications at any time</li>
                                <li>Respond to your communications and service requests promptly.</li>
                                <li>Improve the Site’s performance, user experience, and content relevance.</li>
                                <li>Send marketing and promotional communications (with your consent), and manage
                                    subscription preferences.</li>
                                <li>Our Site may include links to third-party platforms (e.g., payment processors, insurers,
                                    classifieds). We are not responsible for their content or privacy policies. Please
                                    review their policies directly before sharing any personal information.</li>
                            </ul>
                        </div>
                        <hr class="divider" />
                        <div>
                            <ul class="list-custom">
                                <li>Remember your preferences</li>
                                <li>Understand how you use the site</li>
                                <li>Improve performance and functionality</li>
                                <li>Personalize content and ads (where applicable)</li>
                                <li>Deliver and personalize vehicle-related services, including inquiries, trade-ins, and
                                    financing support.</li>
                                <li>Comply with legal and regulatory obligations, and enhance system security and fraud
                                    prevention.</li>
                                <li>Our services are intended for individuals aged 16 and above. We do not knowingly collect
                                    personal information from anyone under 16. If such data is discovered, it will be
                                    promptly deleted.</li>
                            </ul>
                        </div>
                        <hr class="divider" />
                        <div>
                            <ul class="list-custom">
                                <li>Access, correct, or delete personal information we hold about you.</li>
                                <li>Restrict or object to specific data processing activities.</li>
                                <li>Withdraw consent for marketing communications at any time.</li>
                                <li>Lodge a complaint with a supervisory authority regarding data protection violations.
                                </li>
                                <li>We may revise this Privacy Policy over time. Updates will be reflected by adjusting the
                                    “Effective Date” and posting the new version here. Continued use of our Site after
                                    modifications indicates acceptance of the revised policy.</li>
                                <li>If you access our Site from outside your country, your data may be transferred to and
                                    processed in the United States, where data protection laws may differ. We will apply
                                    standard contractual clauses or other safeguards where required.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    </section>
@endsection

@push('script')
@endpush
