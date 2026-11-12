import { allProducts } from "../products/all-products.js";

let inventory = document.querySelector('.js-total-inventory');

inventory.innerHTML = `(${allProducts.length})`;

let HTML = '';

function renderPage() {
    allProducts.forEach( product => {
        HTML += `
            <a href="../products-page.html" class="shoes-link">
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
    })
    console.log(HTML)

}

renderPage();

let shoesGrid = document.querySelector('.js-shoes-grid');

shoesGrid.innerHTML = HTML;



