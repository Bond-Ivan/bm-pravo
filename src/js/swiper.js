export const swiper = new Swiper('.swiper-team', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    speed: 550,
    pagination: {
        el: '.swiper-pagination-team',
        clickable: true,
    },
    navigation: {
        prevEl: '.team__prev',
        nextEl: '.team__next',
    },
    on: {
        slideChange(instance) {
            const counter = document.querySelector('.team__counter');
            if (counter) {
                const total = document.querySelectorAll('.swiper-team .team__slide').length;
                counter.textContent = `${String(instance.realIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
        },
    },

    breakpoints: {
		1200: {
            slidesPerView: 2,
			spaceBetween: 22,
		},
	},
});

export const swiperTeam = new Swiper('.swiper-partners', {
    loop: true,
    slidesPerView: "auto",
	spaceBetween: 20,
	centerSlides: true,

    pagination: {
        el: '.swiper-pagination-partners',
    },
});
