import { underArmourProducts } from "../products/products.js";

let inventory = document.querySelector('.js-total-inventory');

inventory.innerHTML = `(${underArmourProducts.length})`;

let HTML = '';

function renderPage() {
    underArmourProducts.forEach( (product) => {
        
        HTML += `
                <div class="shoe-box js-shoe-box" data-id="${product.id}">
                    <img src=${product.image} alt="" class="shoe-image">
                    <button class="add-to-cart">
                    <img src="../images/shopping_cart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png" class="cart-image">
                    </button>
                    <div class="shoes-info">
                        <p class="shoes-text">${product.name.shortName}</p>
                        <p class="shoes-text">${product.factor}</p>
                        <p class="shoes-text">$${product.priceCents}</p>
                    </div>
                </div>
        `;
 
    })
    //console.log(HTML);

}

document.querySelector('.js-back').addEventListener(
    'click', () => {
        window.history.back();
    }
);

renderPage();

let shoesGrid = document.querySelector('.js-shoes-grid');

shoesGrid.innerHTML = HTML;

shoesGrid.addEventListener('click', (event) => {
    const button = event.target.closest(".js-shoe-box");

    if(!button) return;

    const productId = button.dataset.id;

    window.location.href = `../products-page.html?brand=underarmour&id=${productId}`;
});
