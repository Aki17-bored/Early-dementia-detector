/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'medical-blue': '#0F4C75',
                'calming-teal': '#3282B8',
                'off-white': '#F9F9F9',
                'alert-amber': '#FFBF00',
                'muted-red': '#CD5C5C',
            },
            fontFamily: {
                sans: ['Inter', 'Roboto', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
