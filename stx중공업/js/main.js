$("article").mCustomScrollbar({
  theme: "minimal-dark",
});

var x = 0;
var nextButton = document.querySelector('a.next');
var prevButton = document.querySelector('a.pre');
var mainElement = document.querySelector('main');

nextButton.addEventListener('click', function () {
    x++;
    if (x >= 5) {
        mainElement.style.left = '-190px';
        setTimeout(function () {
            mainElement.style.left = '0';
            x = 0;
            prevButton.style.display = 'none';
        }, 500);
    } else {
        prevButton.style.display = 'block';
        mainElement.style.left = '-' + (x * 380) + 'px';
    }
});

prevButton.addEventListener('click', function () {
    x--;
    if (x <= 0) {
        prevButton.style.display = 'none';
        mainElement.style.left = '0';
    } else {
        mainElement.style.left = '-' + (x * 380) + 'px';
    }
});