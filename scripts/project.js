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
            
                <div class="shoe-box">
                    <a href="products-page.html?id=prod-quo" class="shoes-link">
                        <img src=${product.image} alt="" class="shoe-image">
                        <div class="shoes-info">
                            <p class="shoes-text">${product.name.shortName}</p>
                            <p class="shoes-text">${product.factor}</p>
                            <p class="shoes-text">$${product.priceCents}</p>
                        </div> 
                    </a>
                </div>
           
        `
        return HTML;
    });

        console.log(HTML)
}

nikeProductsFrontHTML();


export let productsDetails = {};


document.querySelectorAll('.js-shoes-link').forEach((shoeLink) => {
    shoeLink.addEventListener(
        'click', () => {
            productsDetails = productsNikeFront[8] /*( () => {
                return productsNikeFront[9];
            });*/

            //localStorage.setItem('productsDetails', JSON.stringify(productsDetails));
            
            return(productsDetails);
        }
    )
    
    return (productsDetails);
    
}); 

localStorage.setItem("productdetes", JSON.stringify(productsDetails));


console.log(productsDetails);
