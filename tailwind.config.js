/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {
            screens: {
                'xs': '300px', // mobile kecil
                'sm': '640px', // tablet kecil
                'md': '768px', // tablet
                'lg': '1024px', // tablet landscape atau laptop lebih kecil
                'xl': '1280px', // laptop kecil
                '2xl': '1536px', // laptop modern
                '3xl': '1920px', // monitor full HD
                '4xl': '2560px', // monitor 2K
                '5xl': '3440px', // ultrawide monitor
                '6xl': '3840px'  // monitor 4K
            },
            
            fontFamily: {
                poppins: 'Poppins',
            },

            colors: {
                primary: '#FCFCFC',
                secondary: '#222222',
                thirdary: '#F5F5F5',
                fourthary: '#A1A0A0',
                fiftdary: '#464646',  
                accent_primary: '#F65867',
                col_edit: '#4CAF50',
                col_delete: '#FF0000',
            },
        },
    },
    plugins: [],
};
