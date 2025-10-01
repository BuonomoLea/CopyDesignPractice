ScrollReveal({ reset: true });

const title = document.getElementById('title');
const logo = document.getElementById('logo');

window.onload = function() {
    title.classList.add("h2-reveal");
    logo.classList.add("logo-reveal");
}

ScrollReveal().reveal('.header', { delay: 100 });
ScrollReveal().reveal('.revealed', { interval: 100 });

ScrollReveal().reveal('.social-reveal', { interval: 100 });
ScrollReveal().reveal('.main', { delay: 500 });
ScrollReveal().reveal('section');
ScrollReveal().reveal('.h3');
ScrollReveal().reveal('.li', { interval: 100 });

ScrollReveal().reveal('.footer', { delay: 100 });