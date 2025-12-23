/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}", // Pastikan baris ini ada
    ],
    theme: {
        extend: {
            colors: {
                primary: '#FF6B35',
                secondary: '#F7931E',
                dark: '#1A1A1A',
                light: '#FAFAFA',
            },
            fontFamily: {
                'poppins': ['Poppins', 'sans-serif'],
            },
        },
    },
    plugins: [],
}