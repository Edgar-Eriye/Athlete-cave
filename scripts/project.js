import { productsNikeFront } from "../products/nike-products.js";

const themeElement = document.querySelector('.js-theme');
const bodyElement = document.querySelector('.js-body');
const storeTextElement = document.querySelector('.js-store-text');
const shopMoreElement = document.querySelector('.js-shop-more');
const shoesLinkElement = document.querySelector('.js-shoes-link');
const optionsElement = document.querySelector('.js-opts');
const brandOptionsElement = document.querySelector('.js-brand-options');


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

brandOptionsElement.innerHTML = optionsElement.innerHTML.option;

let HTML = ''

function nikeProductsFrontHTML(){
    productsNikeFront.forEach(product => {
        HTML += `
            <a href="products-page.html" class="shoes-link">
                <div class="shoe-box">
                    <img src=${product.image} alt="" class="shoe-image">
                    <div class="shoes-info">
                        <p class="shoes-text">${product.name.shortName}</p>
                        <p class="shoes-text">${product.factor}</p>
                        <p class="shoes-text">$${product.priceCents}</p>
                    </div>
                </div>
            </a>
        `
        return HTML;
    });

        console.log(HTML)
}

nikeProductsFrontHTML();


export let productsDetails = {};
export let productInfo = {};

localStorage.setItem('productsDetails', JSON.stringify(productsDetails));


document.querySelectorAll('.js-shoes-link').forEach((shoeLink) => {
    shoeLink.addEventListener(
        'click', () => {
            productsDetails = productsNikeFront[8] /*( () => {
                return productsNikeFront[9];
            });*/

            localStorage.setItem('productsDetails', JSON.stringify(productsDetails));
            productInfo = JSON.parse(localStorage.getItem('productsDetails'))

            console.log(productsDetails);
            console.log(productInfo)
        })
}) 

