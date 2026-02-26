//nav menu
let navIcon = document.querySelector("#nav-icon");
let navUl = document.querySelector("#navUl");

function nav() {
  if (navIcon.className == "ri-menu-line" || navUl.style.left == "-100%") {
    navIcon.className = "ri-close-line";
    navUl.style.left = "0%";
  } else {
    navIcon.className = "ri-menu-line";
    navUl.style.left = "-100%";
  }
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('.smooth-scroll').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const targetPosition = targetSection.offsetTop - 80;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// Add CSS for slower smooth scrolling
const style = document.createElement('style');
style.textContent = `
  html {
    scroll-behavior: smooth;
  }
  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }
`;
document.head.appendChild(style);

// Car Engine Start Sound & Scroll
const startBtn = document.querySelector('#start-btn');
const carEngineSound = document.querySelector('#car-engine-sound');

startBtn.addEventListener('click', function() {
  // Play car engine sound
  carEngineSound.currentTime = 0;
  carEngineSound.play().catch(e => console.log('Audio play failed:', e));
  
  // Smooth scroll to about section after sound starts
  setTimeout(() => {
    document.querySelector('#about').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }, 500);
});
//slider 
let swiper = new Swiper(".popular-section", {
  loop: true,
  spaceBetween: 24,
  slidesPerView: "auto", 
  grabCursor: true,
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 16, 
    },
    768: {
      slidesPerView: 3,
    },
    900: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});
//car mixitup - brand filtering with smoother animation
let filterButtons = document.querySelectorAll('[data-filter]');
let cars = document.querySelectorAll('.cars');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.getAttribute('data-filter');
    
    // Hide all cars with smooth fade out
    cars.forEach(car => {
      car.style.opacity = '0';
      car.style.transform = 'scale(0.9) translateY(20px)';
      car.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
    
    // Show filtered cars with smooth fade in
    setTimeout(() => {
      cars.forEach(car => {
        if (filter === 'all' || car.classList.contains(filter.replace('.', ''))) {
          car.style.display = 'grid';
          setTimeout(() => {
            car.style.opacity = '1';
            car.style.transform = 'scale(1) translateY(0px)';
          }, 100);
        } else {
          car.style.display = 'none';
        }
      });
    }, 400);
  });
});
//active car option
let carLogo = document.querySelectorAll('.car-logo');

function activeLogo() {
  carLogo.forEach(l=> l.classList.remove("active-fc"))
  this.classList.add("active-fc")
}
carLogo.forEach(l => l.addEventListener('click', activeLogo))

// scroll up
function scrollUp() {
	const scrollUp = document.querySelector(".scroll-up");
	if (this.scrollY >= 400) scrollUp.classList.add("show-scroll");
	else scrollUp.classList.remove("show-scroll");
}
window.addEventListener("scroll", scrollUp);
//ScrollReveal
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2500,
  delay: 400
})

sr.reveal(`.home-title, .popular-title, .feature-title, .footer-title `);
sr.reveal(`.home-subtitle, .home-elec, .car-option`, {delay: 450});
sr.reveal(`.home-img, .popular-section, .all-car, .footer-list`, {delay: 500});
sr.reveal(`.logos`, {delay: 500, interval: 600});
sr.reveal(`.home-info, .start-btn`, {delay: 400,interval: 100 , origin: 'bottom'})
sr.reveal(`.about-img, .map-img, .car-info`, {delay: 400 ,interval: 100 , origin: 'left'})
sr.reveal(`.about-title, .car-img`, {delay: 400 ,interval: 100 , origin: 'right'})
sr.reveal(`.card-box`, {delay: 400 ,interval: 200 , origin: 'right'})