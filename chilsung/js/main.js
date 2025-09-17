// nav
$('nav ul.gnb li').mouseenter(function () {    
    $('nav ul.gnb_2').stop().slideDown()
})
$('nav ul.gnb li').mouseleave(function(){    
    $('nav ul.gnb_2').stop().slideUp()
})

// section2
let tabItems = document.querySelectorAll('.sec2_tab ul li');
let contentItems = document.querySelectorAll('.box_content');
let dot = document.querySelector('.line p.dot');

tabItems.forEach(function(tabItem, idx) {
    tabItem.addEventListener('click', function(e) {
        e.preventDefault();

        contentItems.forEach(function(contentItem) {
            contentItem.classList.remove('on');
        });

        contentItems[idx].classList.add('on');

        let x = tabItem.offsetLeft + tabItem.offsetWidth / 2;
        dot.style.left = x + 'px';

        tabItems.forEach(function(item) {
            item.classList.remove('on');
        });

        tabItem.classList.add('on');
    });
});

// section3
$('ul.sec3_item li a').on('click',function(e){
    $('ul.sec3_item li a').removeClass()
    e.preventDefault()
    $(this).addClass('on')
    var filterValue = $(this).attr('data-filter');
    $grid.isotope({
        filter: filterValue
    });
})

$('ul.sec3_item li').click(function(){
    $('ul.sec3_item li').removeClass('on')
    $(this).addClass('on')
})

var swiper = new Swiper(".mySwiper", {
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
        });
        swiper.on('slideChange', function () {
            let idx = swiper.activeIndex
            $('p.summary').removeClass('on')
            $('p.summary').eq(idx).addClass('on')
        });
        let $grid = $('.grid').isotope({
            itemSelector: '.grid-item',
            masonry: {
                columnWidth: 296
            }
        });
        $grid.imagesLoaded().progress(function () {
            $grid.isotope('layout');
        });