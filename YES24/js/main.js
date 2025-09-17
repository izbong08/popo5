document.querySelectorAll('ul.sec_tab li').forEach(function (item) {
    item.addEventListener('click', function (e) {
        e.preventDefault();
 
        let idx = Array.from(this.parentNode.children).indexOf(this);

        let secImgElements = this.parentNode.nextElementSibling.querySelectorAll('ul.sec_img');
        secImgElements.forEach(function (secImg) {
            secImg.classList.remove('on');
        });
        secImgElements[idx].classList.add('on');

        let siblingLiElements = this.parentNode.querySelectorAll('li');
        siblingLiElements.forEach(function (siblingLi) {
            siblingLi.classList.remove('on');
        });
        this.classList.add('on');
    });
});

// swiper
        var swiper = new Swiper(".sec1", {
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
        function activeBtn() {
            let idx = swiper.activeIndex
            var x = $('.thumbnail-slide').eq(idx).offset().left
            let w = $('.thumbnail-slide').width() / 2
            $('.swiper-horizontal>.swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal, .swiper-pagination-custom, .swiper-pagination-fraction').css({ 'left': x + w, 'transform': 'translateX(-50%)' })
        }
        activeBtn()
        swiper.on('slideChange', function () {
            activeBtn()
        });
        $('.thumb').mouseenter(function () {
            $('.swiper-horizontal>.swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal, .swiper-pagination-custom, .swiper-pagination-fraction').css({ 'bottom': '150px' })
        })
        $('.thumb').mouseleave(function () {
            $('.swiper-horizontal>.swiper-pagination-bullets, .swiper-pagination-bullets.swiper-pagination-horizontal, .swiper-pagination-custom, .swiper-pagination-fraction').css({ 'bottom': '30px' })
        })

        $('.thumb ul li').click(function () {
            let z = $(this).index()
            swiper.slideTo(z, 500)
        })

        var swiper3 = new Swiper(".sec4", {
            centeredSlides: true,
            loop: true,
            spaceBetween: 10,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });