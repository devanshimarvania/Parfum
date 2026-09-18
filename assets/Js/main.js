document.getElementById("closeBar").addEventListener("click", function () {
    document.querySelector(".sub-header").style.display = "none";
});

// Wrap every letter in a span
document.addEventListener("DOMContentLoaded", function () {

    const words = document.querySelectorAll('.hey .word');

    anime({
        targets: '.hey .word',
        opacity: [0, 1],
        easing: "easeInOutQuad",
        duration: '2250',
        delay: (el, i) => 150 * (i + 1)
    })
    anime({
        targets: '.hero-btn',
        opacity: [0, 1],
        easing: "easeInOutQuad",
        duration: '2250',
        delay: (el, i) => 150 * (i + 1)
    });

});

document.addEventListener("DOMContentLoaded", function () {

    new Swiper(".testimonialSwiper", {
        slidesPerView: 3,
        spaceBetween: 24,

        loop: true, // Important

        navigation: {
            nextEl: ".testimonial-next",
            prevEl: ".testimonial-prev",
        },

        breakpoints: {
            0: {
                slidesPerView: 1
            },
            768: {
                slidesPerView: 2
            },
            992: {
                slidesPerView: 3
            }
        }
    });

});