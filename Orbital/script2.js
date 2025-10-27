
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });

    let activated = false
    if(pageYOffset > container.offsetTop - container.offsetHeight - 200 && activated  === false){
      counters.forEach(counter =>{
        counter.innerText = 0
        let count = 0

        function updateCount(){
          const target = parseInt(counter.dataset.count);
          if(count<target){
            count++
            counter.innerText= count
            setTimeout(updateCount,10)
          }else{
            counter.innerText = target
          }
        }
        updateCount();
        activated=true;
      })
    }else if(pageYOffset < container.offsetTop - container.offsetHeight-500 || pageYOffset===0 && activated === true){
      counters.forEach(counter=>{
        counter.innerText = 0;
      });
      activated=false
    }
    
  });

  document.querySelectorAll('.nav-link').forEach(function(navLink) {
    navLink.addEventListener('click', function () {
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: true
        });
      }
    });
  });

const counters = document.querySelectorAll(".counters span")
const container = document.querySelector(".counters")

