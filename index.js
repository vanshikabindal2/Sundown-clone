// import LocomotiveScroll from 'locomotive-scroll';

const scroll = new LocomotiveScroll({
    el:document.querySelector('.main'),
     smooth:true
});

// var a = document.querySelector("#elem1")
// var image = a.getAttribute("data-image") 
// console.log(image)


function page4Animation(){
  var elemC = document.querySelector("#elem-container");
var fixed = document.querySelector("#fixed-image")
elemC.addEventListener("mouseenter", function () {
    fixed.style.display = "block"
})
elemC.addEventListener("mouseleave", function () {
    fixed.style.display = "none"
})

var elems = document.querySelectorAll(".elem")
elems.forEach(function(e){
    e.addEventListener("mouseenter",function(){
       var image = e.getAttribute("data-image") 
       fixed.style.backgroundImage = `url(${image})`
    })
})

}
page4Animation()
  // const h1 = document.getElementById("h1"); // Design
  // const h2 = document.getElementById("h2"); // Project
  // const h3 = document.getElementById("h3"); // Execution

  // const designImg = document.querySelector(".design-img");
  // const projectImg = document.querySelector(".project-img");
  // const executionImg = document.querySelector(".execution-img");

  // const imageText = document.getElementById("imageText");

  // function showImage(imageToShow, text) {
  //   designImg.style.opacity = "0";
  //   projectImg.style.opacity = "0";
  //   executionImg.style.opacity = "0";

  //   imageToShow.style.opacity = "1";
  //   imageText.textContent = text;
  // }

  // h1.addEventListener("mouseenter", () => showImage(designImg, "Design"));
  // h2.addEventListener("mouseenter", () => showImage(projectImg, "Project"));
  // h3.addEventListener("mouseenter", () => showImage(executionImg, "Execution"));

  // document.querySelector(".left").addEventListener("mouseleave", () => {
  //   showImage(designImg, "Design");
  // });

  function swiperAnimation(){
      var swiper = new Swiper(".mySwiper", {
      slidesPerView: "auto",
      centeredSlides: true,
      spaceBetween: 100,
    });
  }
swiperAnimation();

function menuAnimation(){
  
var menu=document.querySelector("nav h3")
var full= document.querySelector("#full-scr")
var navimg=document.querySelector("nav img")
var flag=0;
menu.addEventListener("click", function () {
  if (flag==0){
     full.style.top=0;
  navimg.style.opacity=0
  flag=1
  } 
  else{
    full.style.top="-100%"
    navimg.style.opacity = 1
    flag=0
  
  }
})
}
menuAnimation()

function loaderr(){
var loader=document.querySelector('#loader')
setTimeout(function(){
  loader.style.top="-100%"
},4200)
}
loaderr()  
