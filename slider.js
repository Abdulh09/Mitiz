const swiper = new Swiper("#hero-slider", {
  slidesPerView: "1",
  centeredSlides: true,
  lazyLoading: true,
  loop: true,
  spaceBetween: 3,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  keyboard: {
    enabled: true,
  },
  pagination: {
    el: ".swiper-pagination",
  },
});
const recentSlider = new Swiper("#recent-slider", {
  slidesPerView: "1",
  centeredSlides: true,
  lazyLoading: true,
  loop: true,
  spaceBetween: 4,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  keyboard: {
    enabled: true,
  },
  pagination: {
    el: ".swiper-pagination",
  },

  // Responsive breakpoints
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 6,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 6,
    },
  },
});
const deployment = new Swiper("#deployment-slider", {
  slidesPerView: "1",
  centeredSlides: true,
  lazyLoading: true,
  loop: true,
  spaceBetween: 3,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  keyboard: {
    enabled: true,
  },
  pagination: {
    el: ".swiper-pagination",
  },
});
const testimonialMain = new Swiper("#testimonial-thumbnail", {
  loop: true,
  spaceBetween: 10,
  slidesPerView: 2,
  freeMode: true,
  watchSlidesProgress: true,
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 20,
    },

  },
});
const testimonialThumbnail = new Swiper("#testimonial-main-gallery", {
  loop: true,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  thumbs: {
    swiper: testimonialMain,
  },

});

// Script For Find The OverFlow Element In The Website.

// var docWidth = document.documentElement.offsetWidth;
// [].forEach.call(document.querySelectorAll('*'), function(el) {
//   if (el.offsetWidth > docWidth) {
//     console.log(el); // Logs the overflowing element to the console
//     el.style.border = '1px solid red'; // Visually highlights the element
//   }
// });
$(document).ready(function () {
  $(".navbar-toggler").click(function () {
    $(".navbar-toggler-icon .fa-bars").toggleClass("d-none");
    $(".navbar-toggler-icon .fa-xmark").toggleClass("d-block");
  });
});
