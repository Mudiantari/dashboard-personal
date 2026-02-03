/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {
            screens: {
                'xs': '300px',
                'sm': '640px',
                'md': '768px',
                'lg': '1024px',
                'xl': '1280px',
                '2xl': '1536px',
                '3xl': '1700px',
                '4xl': '2000px',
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
                accent_secondary: '#4CAF50',
                accent_thirdary: '#FF0000',
                col_edit: '#4CAF50',
                col_delete: '#FF0000',
            },
        },
    },
    plugins: [],
};
