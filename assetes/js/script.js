// navbar variables
const nav =  document.querySelector(".mobile-nav"),
   navMenuBtn =  document.querySelector(".nav-menu-btn"),
   navCloseBtn =  document.querySelector(".nav-close-btn");

// navToggle function
const navToggleFunc = ()=> nav.classList.toggle("active");
navMenuBtn.addEventListener('click', navToggleFunc);
navCloseBtn.addEventListener('click', navToggleFunc);

// digital clock
setInterval(()=>{
   const clock = document.querySelector('.display');

   let time = new Date();
   let hr = time.getHours();
   let min = time.getMinutes();
   let sec = time.getSeconds();

   let day = 'AM';
   if(hr > 12){
      day = 'PM';
      hr = hr - 12;
   }
   if(hr == 0){
      hr = 12;
   }
   if(sec < 10){
      sec = '0' + sec ;
   }
   if(min < 10){
      min = '0' + min ;
   }
   if(hr < 10){
      hr = '0' + hr ;
   }

   clock.innerHTML = `<p>${hr}</p>:<p>${min}</p>:<p>${sec}</p> <p>${day}</p>`;
},1000);