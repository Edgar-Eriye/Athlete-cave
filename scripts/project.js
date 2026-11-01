import { productsNike } from "../products/nike-products.js";

const themeElement = document.querySelector('.js-theme');
const bodyElement = document.querySelector('.js-body');
const storeTextElement = document.querySelector('.js-store-text');
const shopMoreElement = document.querySelector('.js-shop-more');

themeElement.addEventListener('click', () => {
    if(themeElement.innerText === 'Dark Mode'){
    bodyElement.classList.add('dark-theme');
    storeTextElement.classList.add('dark-theme');
    shopMoreElement.classList.add('dark-theme');
    themeElement.innerText = 'Light Mode';
    }

    else if(themeElement.innerText === 'Light Mode'){
        bodyElement.classList.remove('dark-theme');
        storeTextElement.classList.remove('dark-theme');
        shopMoreElement.classList.remove('dark-theme');
        themeElement.innerText = 'Dark Mode';
    }
})

let current = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(n) {
    slides.forEach(s => s.style.display = 'none');
    current = (n + slides.length) % slides.length;
    slides[current].style.display = 'block';
}

function moveSlide(n) {
    showSlide(current + n);
}

showSlide(0);

setInterval(() => moveSlide(1), 4000);

console.log(productsNike);