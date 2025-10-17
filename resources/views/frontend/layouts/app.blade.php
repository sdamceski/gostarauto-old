<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    @include('frontend.layouts.includes.style')
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    @stack('style')
    <style>

    </style>
</head>

<body class="OverAll-Background" style="overflow-x: hidden;">
    <div >
        @include('frontend.layouts.includes.header')
        <main class="py-5 text-light">
            @yield('content')
        </main>
        @include('frontend.layouts.includes.footer')
    </div>
    <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
        @csrf
    </form>
</body>

@include('frontend.layouts.includes.script')
@stack('script')


</html>
