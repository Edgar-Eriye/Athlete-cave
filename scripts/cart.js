const cart = JSON.parse(localStorage.getItem("cart"));
let HTML = '';

let subTotal = 0;
let itemPrice = 0;
let total = 0;
let shipping = 0;

    console.log(cart);

    function renderPage() {
        const newCart = JSON.parse(localStorage.getItem("cart"))
        localStorage.setItem("cart", JSON.stringify(cart));

        newCart.forEach((product) => {
            itemPrice = (product.priceCents/ 100);

            HTML += `
                <div class="item">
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
                        <select name="" id=""></select>

                        <button class="remove-item js-remove-button">Remove Item From Cart</button>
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
