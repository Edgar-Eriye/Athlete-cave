import { underArmourProducts } from "../products/under-armour-product.js";

let inventory = document.querySelector('.js-total-inventory');
inventory.innerHTML = `(${underArmourProducts.length})`;

let HTML = '';
let index = 0;

function renderPage() {
    underArmourProducts.forEach( product => {
        /*index = product.index
        const userSession = underArmourProducts[index];
        localStorage.setItem("sharedUserData", JSON.stringify(userSession));*/

        HTML += `
            <a href="../products-page.html" class="shoes-link js-shoes-link">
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
    console.log(HTML);

}

renderPage();

let shoesGrid = document.querySelector('.js-shoes-grid');

shoesGrid.innerHTML = HTML;