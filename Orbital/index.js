particlesJS("particles-js", {
      "particles": {
        "number": { "value": 80 },
        "color": { "value": "#ffffff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5 },
        "size": { "value": 3 },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#ffffff",
          "opacity": 0.4,
          "width": 1
        },
        "move": { "enable": true, "speed": 2 }
      },
      "interactivity": {
        "events": {
          "onhover": { "enable": true, "mode": "grab" }
        }
      }
    });




var t1 = gsap.timeline();
t1.from(".navbar-brand,nav a,nav button",{
    y:-10,
    opacity:0,
    delay:1,
    duration:0.8,
    stagger:0.1
})
t1.from(".main-text",{
    x:-500,
    opacity:0,
    duration:0.7,
})
t1.from(".sub-text",{
  x:500,
  opacity:0,
  duration:0.8
})
t1.to(".btn-main",{
  opacity:1,
  duration:0.2
})


window.addEventListener("wheel",(dets)=>{
    if(dets.deltaY>0){
        gsap.to("#marque",{
            transform:"translateX(-200%)",
            duration:2,
            repeat:-1,
            ease:"none"
        })

        gsap.to("#marque i",{
            rotate:180
        })
    }else{
        gsap.to("#marque",{
            transform:"translateX(-8%)",
            duration:2,
            repeat:-1,
            ease:"none"
        })

        gsap.to("#marque i",{
            rotate:0
        })
    }
})



 options = {
    attribute:  'data-delighter',
    classNames: ['delighter', 'started', 'ended'],
    start:      0.75, // default start threshold
    end:        0.75, // default end threshold
    autoInit:   true  // initialize when DOMContentLoaded
  }


  $('.owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:false,
    autoplay:true,
    autoplayTimeout:1000,
    dots:false,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:4
        }
    }
})


 $(document).ready(function(){
  $(window).scroll(function(){
    if($(window).scrollTop() > 300){
      $(".fa").css({
        "opacity":"1","pointer-events":"auto"
      });
    }else{
       $(".fa").css({
        "opacity":"1","pointer-events":"auto"
      }); 
    }
  });
  $('.fa').click(function(){
    console.log("clicked");
    $('html, body').animate({ scrollTop: 0 }, 500);
});
 });

$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#services .services-video"),
    handler: function (direction) {
      const $el = $("#services .services-video");
      $el.removeClass("animate__animated animate__backInLeft");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__backInLeft");
    },
    offset: "70%"
  });
});

$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#services .services-description"),
    handler: function (direction) {
      const $el = $("#services .services-description");
      $el.removeClass("animate__animated animate__backInRight");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__backInRight");
    },
    offset: "70%"
  });
});


$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#services .single-service"),
    handler: function (direction) {
      const $el = $("#services .single-service");
      $el.removeClass("animate__animated animate__fadeIn");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__fadeIn");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#about-us .about-us-img"),
    handler: function (direction) {
      const $el = $("#about-us .about-us-img");
      $el.removeClass("animate__animatedn animate__backInRight");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__backInRight");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#about-us .about-us-img1"),
    handler: function (direction) {
      const $el = $("#about-us .about-us-img1");
      $el.removeClass("animate__animatedn animate__backInLeft");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__backInLeft");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#about-us .sub-heading"),
    handler: function (direction) {
      const $el = $("#about-us .sub-heading");
      $el.removeClass("animate__animatedn animate__fadeIn");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__fadeIn");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#about-us .card"),
    handler: function (direction) {
      const $el = $("#about-us .card");
      $el.removeClass("animate__animated animate__fadeIn");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__fadeIn");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#projects .project-dexcription"),
    handler: function (direction) {
      const $el = $("#projects .project-dexcription");
      $el.removeClass("animate__animated animate__pulse");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__pulse");
    },
    offset: "50%"
  });
});
$(document).ready(function () {
  var waypoint = new Waypoint({
    element: document.querySelector("#contact-us .contact-from .contact"),
    handler: function (direction) {
      const $el = $("#contact-us .contact-from .contact");
      $el.removeClass("animate__animated animate__pulse");
      void $el[0].offsetWidth; // trigger reflow
      $el.addClass("animate__animated animate__pulse");
    },
    offset: "50%"
  });
});


