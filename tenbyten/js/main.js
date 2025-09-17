// section1
const remainTime = document.querySelector(".remain-time");

function diffDay() {
    const masTime = new Date("2023-12-25");
    const todayTime = new Date();
    
    const diff = masTime - todayTime;
    
    const diffDay = Math.floor(diff / (1000*60*60*24));
    const diffHour = Math.floor((diff / (1000*60*60)) % 24);
    const diffMin = Math.floor((diff / (1000*60)) % 60);
    const diffSec = Math.floor(diff / 1000 % 60);
    
    remainTime.innerText = `${diffHour}:${diffMin}:${diffSec}`;
}

diffDay();
setInterval(diffDay, 1000);

// section3
let $grid = $('.grid').isotope({
    itemSelector: '.grid-item',
    masonry: {
        columnWidth: 260
    }
});
$grid.isotope({
    filter: '.best100'
});
$grid.imagesLoaded().progress(function () {
    $grid.isotope('layout');
});

$('.sec3_tab ul li a').click(function(e){
    e.preventDefault()
    $('.sec3_tab ul li a').removeClass()
    var filterValue = $(this).attr('data-filter');    
    $grid.isotope({
        filter: filterValue
    })
})

// section4
let dir = -1;
let speed = 1;
let loc = 1;
let interval;

function flowBanner() {
    loc += speed * dir;
    console.log(loc);
    if (loc <= -7175) {
        loc = 0;
    } else if (loc >= 0) {
        loc = -7175;
    }

    document.querySelector('ul.banner').style.left = loc + 'px';
}

interval = setInterval(flowBanner, 100);

document.querySelector('a.next').addEventListener('mouseenter', function () {
    speed = 5;
    dir = -1;
});

document.querySelector('a.pre').addEventListener('mouseenter', function () {
    speed = 5;
    dir = 1;
});

document.querySelector('a.next').addEventListener('mouseleave', function () {
    speed = 1;
    dir = -1;
});

document.querySelector('a.pre').addEventListener('mouseleave', function () {
    speed = 1;
    dir = 1;
});

document.querySelector('ul.banner').addEventListener('mouseenter', function () {
    clearInterval(interval);
});

document.querySelector('ul.banner').addEventListener('mouseleave', function () {
    interval = setInterval(flowBanner, 10);
});

// swiper
var swiper = new Swiper(".mySwiper", {
            loop: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
        });
        swiper.on('slideChange', function () {
            let idx = swiper.activeIndex
            $('.desc').removeClass('on')
            $('.swiper-slide').eq(idx).find('.desc').addClass('on')
        });