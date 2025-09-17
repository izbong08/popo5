$('nav li').mouseenter(function () {
    $('nav li').removeClass('on')
    $(this).addClass('on')
    $(this).find('.sub-menu').stop().slideDown()
})
$('nav li').mouseleave(function () {
    $('nav li').removeClass('on')
    $('.sub-menu').stop().slideUp()
})

$('ul.menu li a').click(function () {
    let href = $(this).attr('href')        
    $('article').stop().fadeOut()
    $(href).stop().fadeIn()
    $('ul.menu li a').removeClass('on')
    $(this).addClass('on')
})    
$('.story-menu li').click(function (e) {
    $('.story-menu li').removeClass('on')
    $(this).addClass('on')
    e.preventDefault()
    let idxx = $(this).index()
    $('.story-content li').removeClass('on')
    $('.story-content li').eq(idxx).addClass('on')
})