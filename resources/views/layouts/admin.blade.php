<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    @include('layouts.include.admin.style')
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('style')
    <style>
        .main-menu.menu-light .navigation>li ul .active {
            color: white;
        }

        .pagination {
            justify-content: end;
        }

        .dataTables_length label {
            display: flex;
        }

        .dataTables_length label select {
            width: 72px;
        }

        .dataTables_filter label {
            justify-content: end;
            display: flex;
        }

        .dataTables_filter label input {
            width: 200px;
        }

        .dt-row {
            /* margin-top: 20px; */
        }

        .dropbtn {
            background: transparent;
            border: none;
        }

        @media (max-width: 700px) {
            .dataTables_filter label input {
                width: 100%;
                margin-top: 10px;
            }
        }

        @media (max-width: 567px) {
            .fc-header-toolbar {
                display: flex;
                flex-direction: column;
                align-items: center;
                /* center align */
                gap: 10px;
                /* thoda space between chunks */
            }

            .fc-header-toolbar .fc-toolbar-chunk {
                width: 100%;
                text-align: center;
            }
        }

        div.dataTables_wrapper div.dataTables_length select {
            width: 5rem;
            margin: 0 0.5rem;
        }

        .form-select-sm {
            padding: 0.571rem 1rem 0.571rem 1rem !important;
        }

        .dark-layout .table:not(.table-dark):not(.table-light) thead:not(.table-dark) th,
        .dark-layout .table:not(.table-dark):not(.table-light) tfoot:not(.table-dark) th {
            background-color: #343d55;
        }

        .table:not(.table-dark):not(.table-light) thead:not(.table-dark) th,
        .table:not(.table-dark):not(.table-light) tfoot:not(.table-dark) th {
            background-color: white;
        }
    </style>
</head>

<body
    class="pace-done vertical-layout vertical-menu-modern content-left-sidebar navbar-floating footer-static menu-expanded"
    data-open="click" data-menu="vertical-menu-modern" data-col="content-left-sidebar">
    <div id="app" class="position-relative">
        @include('layouts.include.admin.header')
        @include('layouts.include.admin.sidebar')

        <div class="app-content content ">
            <div class="content-overlay"></div>
            <div class="header-navbar-shadow"></div>
            @yield('content')
        </div>
        {{-- <main class="ptc-100 pbc-50">
            @yield('content')
        </main> --}}
    </div>
    <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
        @csrf
    </form>
</body>

@include('layouts.include.admin.script')
@stack('script')
<script>
    $(window).on('load', function() {
        if (feather) {
            feather.replace({
                width: 14,
                height: 14
            });
        }
    })
</script>

<script>
    $(document).ready(function() {
        $('#datatable').DataTable({
            responsive: true,
            pageLength: 10,
            language: {
                lengthMenu: "_MENU_", // sirf dropdown dikhayega, text hide ho jayega
                search: "_INPUT_", // sirf search box dikhayega, label hide ho jayega
                searchPlaceholder: "Search..."
            }
        });
    });
</script>

</html>
