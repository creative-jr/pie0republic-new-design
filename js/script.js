window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const scrollTop = document.getElementById('scroll-top');
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
        scrollTop.classList.add('visible');
    } else {
        navbar.classList.remove('scrolled');
        scrollTop.classList.remove('visible');
    }
});
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });
}
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = n;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}
function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    goToSlide(next);
}
setInterval(nextSlide, 8000);
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');
const tDots = document.querySelectorAll('.t-dot');
function goToTestimonial(n) {
    testimonials[currentTestimonial].classList.remove('active');
    tDots[currentTestimonial].classList.remove('active');
    currentTestimonial = n;
    testimonials[currentTestimonial].classList.add('active');
    tDots[currentTestimonial].classList.add('active');
}
setInterval(() => {
    let next = (currentTestimonial + 1) % testimonials.length;
    goToTestimonial(next);
}, 6000);
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.');
        form.reset();
    });
}
const reservation = document.querySelector('.reservation-form');
if (reservation) {
    reservation.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Бронирование отправлено! Мы свяжемся с вами для подтверждения.');
        form.reset();
    });
}