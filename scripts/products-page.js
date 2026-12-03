import { nikeProducts, adidasProducts , pumaProducts, vansProducts, underArmourProducts, skechersProducts, newBalanceProducts, jordanProducts } from "../products/products.js";

import dayjs from 'https://cdn.jsdelivr.net/npm/dayjs@1.11.23/+esm';

console.log(dayjs());
console.log(dayjs().format('D, MMMM, YYYY'));
const day = dayjs();
console.log(day);
const today = day.format('D dddd, MMMM, YYYY');
console.log(today);

const params = new URLSearchParams(window.location.search);

const brand = params.get('brand');
const productId = Number(params.get("id"));

const databases = {
    nike: nikeProducts,
    adidas: adidasProducts,
    puma: pumaProducts,
    newbalance: newBalanceProducts,
    vans: vansProducts,
    skechers: skechersProducts,
    underarmour: underArmourProducts,
    jordan: jordanProducts
};

const selectedDatabase = databases[brand];

const product = selectedDatabase?.find(item => item.id === productId);

let HTML = '';

const bodyElement = document.querySelector('.js-body');

const shippingPrices = {
    today: 9.00,
    tomorrow: 7.99,
    nextWeek: 6.00
};

if (product && bodyElement) {
    bodyElement.innerHTML += `

    <div class="dropdown js-dropdown">
        <div>
        <img src="${product.image}" class="dropdown-image" alt="">
        </div>
        <div>
        <h3>${product.name.longName} Added To Cart</h3>
        
        </div>
        <div class="sect-3">
        <button class="back-button js-close-button">
            <img src="icons/close_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg">
        </button>
        <button class="view-cart js-view-orders">View Cart</button>
        </div>
    </div>
    
    <div class="checkout js-checkout">
        <div class="checkout-header">
            <h1>${product.name.longName}</h1>
            <button class="close js-close">
                <img src="icons/close_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="" class"close-image">
            </button>
        </div>

        <div class="checkout-info"> 
            <img src="${product.image}" alt="" class="checkout-image">
            <div>
                <h3>Quantity</h3>
                <p>
                    <button class="reduce-button">
                        <img src="images/add_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png">
                    </button> 

                    <span class="js-quantity"></span> 

                    <button class="increase-button">
                        <img src="images/add_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png">
                    </button> 
                </p>
                <h3>Size</h3>
                <h3>Price</h3>
                <p class="ordinary-price">$${product.priceCents}</p>
                <h3>Shipping</h3>
                    <p>$${shippingPrices.today.toFixed(2)}</p>
                <h3>Total Price</h3>
                <p>$${(product.priceCents + shippingPrices.today).toFixed(2)}</p>
                <button class="product-buttons js-place-order">Place Order</button>
                
            </div>
            <div>
                <h1>Description</h1>
                <h2>Sizes</h2>
            </div>
        </div>
    </div>


    <button class="back-button js-back-button">Back</button>
    <button class="products-button js-view-cart">
        <img src="images/shopping_cart_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png" class="add-icon">
    </button>

    <h1 class="product-name js-product-brand">${product.brand}</h1>

    <section class="product-info">
        <div class="product-image-box">
            <button class="add-button">
                <img src="images/add_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png" alt="" class="add-icon">
            </button>
            <button class="save-button">
                <img src="icons/star_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="" class="add-icon">
            </button>
            <img src="${product.image}" alt="" class="product-image js-product-image">
            
        </div>
        <div>
            <h1 class="product-title js-product-title">
                ${product.name.longName}
                 <span class="inventory-amount js-inventory-amount">(${product.inventory})</span>
            </h1>

            <div class="product-options">
                <button class="product-buttons js-buy-now">
                    Buy Now
                </button>
                <button class="product-buttons">
                    Buy Later
                </button>
            </div>
            <div>
                <p><b>SIZES</b></p>
                <div>

                </div>
            </div>

            <p><b>RATINGS</b></p>

            <p>
                <b>REVIEWS</b>
                <p>${product.ratings.reviews}</p>
            </p>

            <p>
                <b>OVERALL</b>
                <p>${product.ratings.rating}</p>
            </p>

            <p>
                <b>DURABILITY</b>
                <p>7.5/10</p>
            </p>

            <p><b>KNOWN BEST FOR</b></p>
            <p><b>${product.factor}</b></p>
        </div>
    </section>

    <footer class="footer">
        <a href="" class="Subscribe-link">Subscribe to the Athletes' Cave membership and get up to 25% discounts off incoming drops
            . Join now &#10095;
        </a>
        <button class="add-to-cart js-add-to-cart">Add to cart</button>
    </footer>
    `;
}

else {
    bodyElement.innerHTML = `
        <button class="back-button js-back-button">Back</button>
        <h2> Product Not Found </h2>`;
}

const viewOrdersButton = document.querySelectorAll('.js-view-orders');
viewOrdersButton.forEach(button => {
    button.addEventListener('click', () => {
        window.location.href = '../cart.html';
    });
})

const backButton = document.querySelector('.js-back-button');

const checkoutElement = document.querySelector('.js-checkout')

backButton.addEventListener('click', () => {
    window.history.back();
});


const dropDownElement = document.querySelector('.js-dropdown');
const closeDropdown = document.querySelector('.js-close-button');

document.querySelector('.js-place-order').addEventListener('click', () => {
    placeOrder(product.id);
})

export function addToCart(productId) {
    let matchingItem;
    product.quantity = productQuantity;

    const cart = JSON.parse(localStorage.getItem("cart"));

    cart.forEach(item => {
        if (productId === item.id) {
            matchingItem = item;
        }
    })

    if(matchingItem){
        matchingItem.quantity += 1;
    }

    else {
        cart.push(product);
        product.quantity +=1;
    }

    dropDownElement.classList.add('visible');
    dropDownElement.classList.add('animate');
    
    console.log(cart);

    return localStorage.setItem("cart", JSON.stringify(cart));
};

export function placeOrder(productId) {
    //const cart = JSON.parse(localStorage.getItem("cart"));
    product.deliveryDate = today;
    let matchingItem;

    const orders = JSON.parse(localStorage.getItem("Orders"));

    orders.forEach(order => {
        if(productId === order.id){
            matchingItem = order;
        }
    });

    if(!matchingItem) {
        orders.push(product);
    }

    dropDownElement.classList.add('visible');
    dropDownElement.classList.add('animate');

    console.log(orders);
    return localStorage.setItem('Orders', JSON.stringify(orders));
    
};



document.querySelector('.js-add-to-cart').addEventListener('click', () => {
    addToCart(product.id);
});


closeDropdown.addEventListener('click', () => {
    dropDownElement.classList.remove('visible');
    dropDownElement.classList.remove('animate');

})



const buyNow = document.querySelector('.js-buy-now');

buyNow.addEventListener('click', () => {
    checkoutElement.classList.add('visible');
})

document.querySelector('.js-close').addEventListener(
    'click', () => {
        checkoutElement.classList.remove('visible')
    }
);


let productQuantity = 0;
console.log(productQuantity);

let orderQuantity = document.querySelector('.js-quantity');
orderQuantity.innerText += productQuantity;

const increaseButton = document.querySelector('.increase-button');
const reduceButton = document.querySelector('.reduce-button');

function increaseQuantity() {
    if(productQuantity < product.inventory) {
        productQuantity +=1;
        orderQuantity.innerText = productQuantity;
    }

    else {
        productQuantity += 0;
        orderQuantity.innerText = productQuantity;
    }


};

function reduceQuantity() {
    if(productQuantity > 0) {
        productQuantity -=1;
        orderQuantity.innerText = productQuantity;
    }

    else {
        productQuantity -= 0;
        orderQuantity.innerText = productQuantity;
    }
};

increaseButton.addEventListener(
    'click', () => {
        increaseQuantity();
    }
);

reduceButton.addEventListener(
    'click', () => {
        reduceQuantity();
    }
);

document.querySelector('.js-view-cart').addEventListener(
    'click', () => {
        window.location.href= `cart.html`;
    }
)