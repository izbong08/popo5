function mainHide(){
    $('figure').addClass('on')
    $('ul.menu').addClass('on')
    $('span.car').addClass('on')
}
function mainShow(){
    $('figure').removeClass('on')
    $('ul.menu').removeClass('on')
    $('span.car').removeClass('on')
}
function sect1Show(){
    $('#sect1').fadeIn()
    $('span.line1').animate({'width':'100%'},function(){
        $('span.line2').animate({'height':'100%'},function(){
            $('span.line3').animate({'width':'100%'},function(){
                $('span.line4').animate({'height':'100%'},function(){
                    $('#sect1 ul').animate({'opacity' : '1'})
                })
            })
        })
    })       
}
function sect1Hide(){
    $('#sect1').fadeOut()
    $('span.line1').animate({'width':'0%'})
        $('span.line2').animate({'height':'0%'})
            $('span.line3').animate({'width':'0%'})
                $('span.line4').animate({'height':'0%'})
                    $('#sect1 ul').animate({'opacity' : '0'}) 
}
function sect2Show(){
    $('#sect2').delay(500).animate({'height':'400px'})
}
function sect2Hide(){
    $('#sect2').animate({'height':'0'})
}

$('.menu1').click(function(){    
    mainHide()
    sect1Show()
})
$('.menu2').click(function(){    
    mainHide()
    sect2Show()
})
$('.span.car').click(function(){
    mainShow()
})

$('a.sect2-close').click(function(){
    sect2Hide()
    mainShow()
})
$('a.close').click(function(){
    sect1Hide()
    mainShow()
})