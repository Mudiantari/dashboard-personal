const topContentDashboard = new Swiper('.top-content-dashboard-slider', {
    direction: 'horizontal',
    spaceBetween: 20,
    loop: false,

    pagination: {
        el: '.swiper-pagination',
        type: 'bullets',
        clickable: true
    },

    breakpoints: {
        640: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2.3,
        },
        1024: {
            slidesPerView: 3,
        },
        1280: {
            slidesPerView: 3,
        },
        1536: {
            slidesPerView: 4,
        },
    }
});