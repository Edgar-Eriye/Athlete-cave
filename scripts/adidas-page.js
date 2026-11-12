import { adidasProducts } from "../products/adidas-product.js";

let inventory = document.querySelector('.js-total-inventory');

inventory.innerHTML = `(${adidasProducts.length})`;

let HTML = '';

function renderPage() {
    adidasProducts.forEach( (product) => {
        
        HTML += `
            <a href="../products-page.html" id="nav-link" class="shoes-link js-shoes-link">
                <div class="shoe-box js-shoes-box">
                    <img src=${product.image} alt="" class="shoe-image">
                    <div class="shoes-info">
                        <p class="shoes-text">${product.name.shortName}</p>
                        <p class="shoes-text">${product.factor}</p>
                        <p class="shoes-text">$${product.priceCents}</p>
                    </div>
                </div>
            </a>
        `

        

        //return HTML;  
    })
    //console.log(HTML);

}



renderPage();

let shoesGrid = document.querySelector('.js-shoes-grid');

shoesGrid.innerHTML = HTML;

const myLink = document.getElementById('nav-link');
    myLink.addEventListener('click', () => { 
        const userSession = adidasProducts[0];
        localStorage.setItem("sharedUserData", JSON.stringify(userSession));
    })