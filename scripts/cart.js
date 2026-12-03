const cart = JSON.parse(localStorage.getItem("cart"));
let HTML = '';

let subTotal = 0;
let itemPrice = 0;
let total = 0;
let shipping = 0;
let position = -1;

console.log(cart);

function renderPage() {
    const newCart = JSON.parse(localStorage.getItem("cart"))
    localStorage.setItem("cart", JSON.stringify(cart));

    cart.forEach((product) => {
        itemPrice = (product.priceCents/ 100);
        const index = cart.at(product);
        position += 1;


        HTML += `
            <div class="item" data-id=${position}>
                <div class="properties">
                    <img src="${product.image}" alt="" class="product-image">
                </div>

                <div class="properties">
                    <h2 class="product-name">${product.name.shortName}</h2>
                    <p>$${itemPrice} Shipping included</p>
                    <p>${product.color}</p>
                    <h4>Size</h4>
                    <p>44</p>
                    <p>Quantity</p>
                    <p>${product.quantity}</p>
                    <select name="" id=""></select>

                    <button class="remove-item js-remove-button" onclick="
                        removeFromCart(${position})
                    ">Remove Item From Cart</button>
                </div>

                <div class="properties"></div>
            </div>
        `;

        subTotal += (product.priceCents / 100);
        total = (subTotal + shipping);
        console.log(subTotal);    

    })

}

renderPage();

const cartElement = document.querySelector('.js-cart-items');

cartElement.innerHTML += HTML;


document.querySelector('.js-back').addEventListener(
    'click', () => {
        window.history.back();
    }
);

document.querySelector('.js-sub-total').innerHTML = `$${subTotal}`;

document.querySelector('.Total').innerHTML = `$${total}`;

function removeFromCart(index) {
    cart.splice(index, 1);
    renderPage();
    window.location.reload();
    console.log(cart);
}

function removeAll() {
    cart.splice(0);
    renderPage();
    window.location.reload();
}

document.querySelector('.js-clear-cart').addEventListener(
    'click', () => {
        removeAll();
    }
)