/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{html,js}'],
    theme: {
        extend: {
            height: {
                125: '32rem',
            },
            width: {
                '70vw': '70vw',
            },
        },
    },
    plugins: [],
};
