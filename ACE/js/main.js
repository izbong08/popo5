// Nav
$('.gnb1 li.one_dep').mouseenter(function () {    
    $('.gnb1 .two_dep').stop().slideDown()
    $('a.logo').stop().fadeOut()
    $('span.one').stop().fadeOut()
    $('span.hover').stop().fadeIn()
    $('nav').stop().animate({'height': '240px'})
})
$('.gnb1 li.one_dep').mouseleave(function(){    
    $('.gnb1 .two_dep').stop().slideUp()
    $('a.logo').stop().fadeIn()
    $('span.one').stop().fadeIn()
    $('span.hover').stop().fadeOut()
    $('nav').stop().animate({'height': '78px'})
})
$('.gnb2 li.one_dep').mouseenter(function(){    
    $('a.logo').stop().fadeOut()
    $('.gnb2 .two_dep').stop().slideDown()
    $('nav').stop().animate({'height': '240px'})
})
$('.gnb2 li.one_dep').mouseleave(function(){    
    $('.gnb2 .two_dep').stop().slideUp()
    $('a.logo').stop().fadeIn()
    $('nav').stop().animate({'height': '78px'})
})

// section1
let pathElement = document.querySelector('#sec1 a').querySelector('path');
let originalPath = pathElement.getAttribute('d');

function setPath(pathData) {
  pathElement.setAttribute('d', pathData);
}

document.querySelector('#sec1 a.next').addEventListener('mouseenter', () => {
  setPath('M 10 10 Q 40 65 10 140');
});

document.querySelector('#sec1 a.next').addEventListener('mouseleave', () => {
  setPath(originalPath);
});

document.querySelector('#sec1 a.pre').addEventListener('mouseenter', () => {
  setPath('M 40 10 Q 10 65 40 140');
});

document.querySelector('#sec1 a.pre').addEventListener('mouseleave', () => {
  setPath(originalPath);
});


// section2
var x = 0;
$('.tab_btn li').click(function(e){
    e.preventDefault()
    let idx =  $(this).index()    
    $('.video_wrap').animate({'margin-left':idx*-100+'%'},'slow')        
    $('.txt_wrap').animate({'margin-top':idx*-800},'slow')     
    $('.txt .txt_inner').removeClass('on')
    $('.txt').eq(idx).find('.txt_inner').addClass('on')
    $('.tab_btn li').removeClass('on') 
    $(this).addClass('on')
})


// 초기 탭 설정
setActiveTab(DEFAULT_INDEX);

// section3
let tabItems3 = document.querySelectorAll('#sec3 .tab ul li');
let sec3Rolls = document.querySelectorAll('.sec3_roll');

tabItems3.forEach(function(tabItem, idx) {
    tabItem.addEventListener('click', function(e) {
        e.preventDefault();
        tabItems3.forEach(function(item) {
            item.classList.remove('on');
        });
        this.classList.add('on');
        sec3Rolls.forEach(function(roll) {
            roll.classList.remove('on');
        });
        sec3Rolls[idx].classList.add('on');
    });
});

let path3 = document.querySelector('#sec3 a.next path');

document.querySelector('#sec3 a.next').addEventListener('mouseenter', function() {
    path3.setAttribute('d', 'M 10 10 Q 40 65 10 140');
});

document.querySelector('#sec3 a.next').addEventListener('mouseleave', function() {
    path3.setAttribute('d', 'M 10 10 Q 10 65 10 140');
});

document.querySelector('#sec3 a.pre').addEventListener('mouseenter', function() {
    path3.setAttribute('d', 'M 40 10 Q 10 65 40 140');
});

document.querySelector('#sec3 a.pre').addEventListener('mouseleave', function() {
    path3.setAttribute('d', 'M 40 10 Q 40 65 40 140');
});

// section4
let tabItems4 = document.querySelectorAll('#sec4 .tab_btn4 ul li');
let imgWrap = document.querySelector('#sec4 .img_wrap');

tabItems4.forEach(function(tabItem, idx) {
    tabItem.addEventListener('click', function(e) {
        e.preventDefault();
        let margin = idx * -100 + '%';
        imgWrap.style.marginLeft = margin;

        tabItems4.forEach(function(item) {
            item.classList.remove('on');
        });
        this.classList.add('on');
    });
});

// footer
let blackLinks = document.querySelectorAll('.familysite a.black');
let whiteLinks = document.querySelectorAll('.familysite a.white');
let whiteList = document.querySelector('.white_list');

blackLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    whiteList.style.display = 'block';
  });
});

whiteLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    whiteList.style.display = 'none';
  });
});

// swiper
var swiper1 = new Swiper(".section_one", {
        });
        var swiper2 = new Swiper(".section_third1", {
            spaceBetween: 50,
            centeredSlides: true,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            scrollbar: {
                el: ".swiper-scrollbar",
                hide: false,
            },
        });
        var swiper3 = new Swiper(".section_third2", {
            spaceBetween: 50,
            centeredSlides: true,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            scrollbar: {
                el: ".swiper-scrollbar",
                hide: false,
            },
        });

        let idx = 0
        idx = swiper1.activeIndex
        $('#sec1 a.next').click(function () {
            let idx = swiper1.activeIndex
            if (idx < 0) {
                $('#sec1 a.pre').css({ 'pointer-events': 'none' })
            } else if (idx >= 5) {
                $('#sec1 a.next').css({ 'pointer-events': 'none' })
            }
            else {
                $('#sec1 a.pre').css({ 'pointer-events': 'auto' })
                $('#sec1 a.next').css({ 'pointer-events': 'auto' })
            }
            swiper1.slideNext()
        })
        $('#sec1 a.pre').click(function () {
            let idx = swiper1.activeIndex
            if (idx <= 1) {
                $('#sec1 a.pre').css({ 'pointer-events': 'none' })
            }
            else {
                $('#sec1 a.pre').css({ 'pointer-events': 'auto' })
                $('#sec1 a.next').css({ 'pointer-events': 'auto' })
            }
            swiper1.slidePrev()
        })