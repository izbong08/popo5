// main menu
document.addEventListener("DOMContentLoaded", function() {
    const main = document.querySelectorAll(".main > li");
  
    main.forEach(item => {
      const submenu = item.querySelector(".sub");
  
      item.addEventListener("mouseenter", function() {
        if (submenu) {
          submenu.style.display = "block";
        }
      });
  
      item.addEventListener("mouseleave", function() {
        if (submenu) {
          submenu.style.display = "none";
        }
      });
    });
});
  
// swiper
var swiper = new Swiper(".mySwiper1", {
    effect: "fade",
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
});  

var swiper = new Swiper(".mySwiper2", {
  spaceBetween: 70,
  loop: true,
    
  });
  $('.pre').click(function(e){
    e.preventDefault()

    swiper.slidePrev();
    
  })
  $('.next').click(function(e){
    e.preventDefault()
    swiper.slideNext();
    
  })

// section4
  let tabItems = document.querySelectorAll('.tab-list li');

tabItems.forEach(function(tabItem, idx) {
    tabItem.addEventListener('click', function(e) {
        e.preventDefault();

        tabItems.forEach(function(item) {
            item.classList.remove('on');
        });

        this.classList.add('on');

        let tabs = document.querySelectorAll('.tab');
        tabs.forEach(function(tab) {
            tab.classList.remove('on');
        });
        tabs[idx].classList.add('on');
    });
});