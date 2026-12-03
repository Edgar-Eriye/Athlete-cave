const orders = JSON.parse(localStorage.getItem('Orders'));
let HTML = '';
const container = document.querySelector('.js-orders-section');

if(orders) {
    console.log(orders);

    function renderPage() {
        localStorage.setItem('orders', JSON.stringify(orders));

        orders.forEach(order => {
            HTML += `
                <div class="order">
                    <div class="image-box">
                        <img src="${order.image}" alt="" class="order-image">
                    </div>

                    <div class="order-details">
                        <h1>${order.name.shortName}</h1>
                        <p>$${order.priceCents / 100}</p>
                        <p>${order.color}</p>
                        <p>Size: M/44</p>
                        <h2>Ordered: ${order.deliveryDate}</h2>
                    </div>

                </div>
            `;
        });

        container.innerHTML += HTML;
    };
    
    renderPage();

}

else {
    console.log('Object data not found');
};

const backButton = document.querySelector('.js-back');

backButton.addEventListener(
    'click', () => {
        window.history.back();s
    }
)