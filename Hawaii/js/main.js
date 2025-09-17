const boxList = document.querySelectorAll('.box');
const closeList = document.querySelectorAll('.close');
const open = document.querySelector('.open')
const box1 = document.querySelector('.box1');

// close, open
closeList.forEach(function(close, index) {
  close.addEventListener('click', function (e) {
    e.stopPropagation();
    boxList[index].style.display = 'none';
  });
});
open.addEventListener('click', function () { 
  boxList.forEach(box => {
   box.style.display = 'block';
  });
  box1.style.zIndex = '99';
});

// z-index
boxList.forEach(box => {
  box.addEventListener('click', function() {    
    boxList.forEach(b => {
      b.style.zIndex = '1';
    });    
    this.style.zIndex = '2';
    
  });
});

// Drag
let container = document.querySelector('.container')
let dragging = false;
let offset = {
  x:0,
  y:0
}
let current = null
let leftValue = container.offsetLeft;
let topVallue = container.offsetTop;

document.addEventListener('mousedown', function(e) {
  if(e.target.classList.contains('box')){
    dragging = true;
    current = e.target;
    offset.x = e.offsetX;
    offset.y = e.offsetY;

    current.style.zIndex = '9';
  }  
})

document.addEventListener('mousemove', function(e) {
  if (!dragging) return;
  
  let x = e.pageX - offset.x - leftValue;
  let y = e.pageY - offset.y - topVallue;
  
  current.style.left = x + "px"
  current.style.top = y + "px"
})

document.addEventListener('mouseup', function(e){
  dragging = false;
})


// time
const clock = document.querySelector('.clock');

function getClock () {
  const now = new Date();
  const hour = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  clock.innerText = `Clock: ${hour}:${minutes}:${seconds}`;
}
getClock();
setInterval(getClock, 1000)