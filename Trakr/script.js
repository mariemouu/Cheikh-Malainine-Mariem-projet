const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("click",() => menu.classList.toggle ("ouverte"));
const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));
const swiper = new Swiper(".swiper", {
  effect: "cube",
  speed: 700,
  loop: true,
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
  keyboard: { enabled: true }
});
