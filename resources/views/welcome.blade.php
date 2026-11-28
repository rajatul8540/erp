<!doctype html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="theme-color" content="#ffffff">
        @php($isLoginPage = request()->routeIs('login'))
        <meta name="description" content="{{ $isLoginPage ? 'Sign in to your SolarPulse account.' : 'Monitor, understand, and optimize your solar energy production with intelligent real-time insights from SolarPulse.' }}">
        <meta name="robots" content="{{ $isLoginPage ? 'noindex,nofollow' : 'index,follow' }}">
        <link rel="canonical" href="{{ $isLoginPage ? route('login') : route('home') }}">
        <meta property="og:type" content="website">
        <meta property="og:title" content="{{ $isLoginPage ? 'Login | SolarPulse' : 'SolarPulse — Smarter Solar Monitoring' }}">
        <meta property="og:description" content="Monitor, understand, and optimize your solar energy production with intelligent real-time insights.">
        <meta property="og:url" content="{{ $isLoginPage ? route('login') : route('home') }}">
        <meta property="og:image" content="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&amp;fit=crop&amp;w=1600&amp;q=85">
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="SolarPulse — Smarter Solar Monitoring">
        <meta name="twitter:description" content="Monitor, understand, and optimize your solar energy production with intelligent real-time insights.">
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&amp;fit=crop&amp;w=1600&amp;q=85">
        <link rel="icon" type="image/svg+xml" href="/favicon.svg">
        <title>{{ $isLoginPage ? 'Login | SolarPulse' : 'SolarPulse — Smarter Solar Monitoring' }}</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
        @vite('resources/js/app.jsx')
    </head>
    <body>
        <div id="root"></div>
    </body>
</html>
