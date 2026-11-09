import { productsNikeFront } from "../products/nike-products.js";


const rawData = localStorage.getItem("sharedUserData");

const userSession = JSON.parse(rawData);

console.log(userSession);

let HTML = '';

function renderProductsPage( ) {
    HTML += `
            <a href="Athletes'-cave.html">
        <button class="back-button">Back</button>
    </a>
    <h1 class="product-name js-product-brand">${userSession.brand}</h1>

    <section class="product-info">
        <div class="product-image-box">
            <button class="add-button">
                <img src="images/add_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png" alt="" class="add-icon">
            </button>
            <button class="save-button">
                <img src="icons/star_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="" class="add-icon">
            </button>
            <img src="${userSession.image}" alt="" class="product-image js-product-image">
            
        </div>
        <div>
            <h1 class="product-title js-product-title">
                ${userSession.name.longName}
                 <span class="inventory-amount js-inventory-amount">(${userSession.inventory})</span>
            </h1>
            
            <p class="product-text">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facere ab dolore impedit adipisci iste aperiam numquam expedita nostrum, blanditiis rem repudiandae voluptatum. Eligendi dolor ut impedit animi expedita iusto vero.</p>

            <div class="product-options">
                <button class="product-buttons">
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
                <p>${userSession.ratings.reviews}</p>
            </p>

            <p>
                <b>OVERALL</b>
                <p>${userSession.ratings.rating}</p>
            </p>

            <p>
                <b>DURABILITY</b>
                <p>7.5/10</p>
            </p>

            <p><b>KNOWN BEST FOR</b></p>
            <p><b>${userSession.factor}</b></p>
        </div>
    </section>

    <footer class="footer">
        <a href="" class="Subscribe-link">Subscribe to the Athletes' Cave membership and get up to 25% discounts off incoming drops
            . Join now &#10095;
        </a>
        <button class="add-to-cart">Add to cart</button>
    </footer>
    `;

    return HTML;
}

renderProductsPage();

document.querySelector('.js-body').innerHTML += HTML;

console.log('No object data found in Storage');
  