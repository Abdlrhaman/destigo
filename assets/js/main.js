// check user is login
if (localStorage.getItem("user")) {
  document.querySelector(".Dlogin").classList.toggle("hideme");
  document.querySelector(".Dsignup").classList.toggle("hideme");

  // click sign out
  document.querySelector(".Dsignout").addEventListener("click", function () {
    window.location.assign("login.html");
  });
}

// icon or image for user  <img style="width: 100px ; padding:10px;" src="assets/img/adventure.png" alt="">
// name
document.querySelector(".useimg").innerHTML = `<h4>${
  JSON.parse(localStorage.getItem("user")).name
}<h4>`;

let x, y, xx, yy, newTrips, newPlaces;
let elm = document.querySelector(".con");
let fakeimage =
  "https://a.travel-assets.com/findyours-php/viewfinder/images/res70/408000/408515-Greece.jpg";
(async function () {
  x = await fetch("/assets/PublicTrips.json");
  y = await x.json();

  newTrips = y.trips;

  let html = "";
  for (let index = 0; index < newTrips.length; index++) {
    html += `
        <div class="explore_content__ swiper-slide">
        <img src="${
          newTrips[index].image ? newTrips[index].image : fakeimage
        }" alt="" class="new__img">
        <h3 class="new__title">${newTrips[index].title}</h3>
        <span class="new__subtitle">${newTrips[index].reason_for_travel}</span>
        <button class="button new__button">
        <i class='bx bx-like new__icon'></i>
        </button>
        </div>`;
  }

  elm.innerHTML = html;
})();

let el = document.querySelector(".conn");
let fakeI =
  "https://a.travel-assets.com/findyours-php/viewfinder/images/res70/408000/408515-Greece.jpg";
(async function () {
  xx = await fetch("/assets/places.json");
  yy = await xx.json();

  newPlaces = yy.places;

  let html = "";
  for (let index = 0; index < newPlaces.length; index++) {
    html += `
        <div class="explore_content__ swiper-slide">
        <img src="${
          newPlaces[index].image ? newPlaces[index].image : fakeI
        }" alt="" class="new__img">
        <h3 class="new__title">${newPlaces[index].name}</h3>
        <span class="new__subtitle">${newPlaces[index].category}</span>
        <button class="button new__button">
        <i class='bx bx-like new__icon'></i>
        </button>
        </div>`;
  }

  el.innerHTML = html;
})();

// let hoverimg = document.querySelectorAll(".explore_content__ img");
// for (let i = 0; i < hoverimg.length; i++) {
//   hoverimg[i].addEventListener("click", (info) => {
//     console.log(info.target.src);
//   });
// }

/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show-menu");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

let homeSwiper = new Swiper(".home-swiper", {
  spaceBetween: 30,
  loop: "true",

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

function scrollHeader() {
  const header = document.getElementById("header");
  // When the scroll is greater than 50 viewport height, add the scroll-header class to the header tag
  if (this.scrollY >= 50) header.classList.add("scroll-header");
  else header.classList.remove("scroll-header");
}
window.addEventListener("scroll", scrollHeader);

/*=============== NEW SWIPER ===============*/
let newSwiper = new Swiper(".new-swiper", {
  centeredSlides: true,
  slidesPerView: "auto",
  loop: "true",
  spaceBetween: 16,
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.add("active-link");
    } else {
      document
        .querySelector(".nav__menu a[href*=" + sectionId + "]")
        .classList.remove("active-link");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/*=============== SHOW SCROLL UP ===============*/
function scrollUp() {
  const scrollUp = document.getElementById("scroll-up");
  if (this.scrollY >= 460) scrollUp.classList.add("show-scroll");
  else scrollUp.classList.remove("show-scroll");
}
window.addEventListener("scroll", scrollUp);

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 400,
  // reset: true
});

sr.reveal(`.home-swiper, .new-swiper, .newsletter__container`);
sr.reveal(`.category__data, .trick__content, .footer__content`, {
  interval: 100,
});
sr.reveal(`.about__data, .discount__img`, { origin: "left" });
sr.reveal(`.about__img, .discount__data`, { origin: "right" });
