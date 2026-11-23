const cart = JSON.parse(localStorage.getItem("cart"));
let HTML = '';

let subTotal = 0;

if(cart) {
    console.log(cart);

    function renderPage() {
        const newCart = JSON.parse(localStorage.getItem("cart"))
        localStorage.setItem("cart", JSON.stringify(cart));
        newCart.forEach((product) => {
            HTML += `
                <div class="item">
                    <div class="properties">
                        <img src="${product.image}" alt="" class="product-image">
                    </div>

                    <div class="properties">
                        <h2 class="product-name">${product.name.shortName}</h2>
                        <p>$78.33 Shipping included</p>
                        <p>Maroon</p>
                        <h4>Size</h4>
                        <p>44</p>
                        <p>Quantity</p>
                        <select name="" id=""></select>

                        <button class="remove-item js-remove-button" onclick="
                            
                        ">Remove Item From Cart</button>
                    </div>

                    <div class="properties"></div>
                </div>
            `;

            subTotal += (product.priceCents / 100);
            console.log(subTotal);
        })
    }
    renderPage();
}

else {
    console.log('No data found in Object Storage');
}


const cartElement = document.querySelector('.js-cart-items');

cartElement.innerHTML += HTML;


document.querySelector('.js-back').addEventListener(
    'click', () => {
        window.history.back();
    }
);
