/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: '#16A765',
                'dark-green': '#103B2A',
                background: '#FFFFFF',
                'light-green': '#F0F8F3',
                'brand-text': '#172B22',
                muted: '#718078',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
