import { productsNikeFront } from "../products/nike-products.js";   

let inventory = document.querySelector('.js-total-inventory');
inventory.innerHTML = `(${productsNikeFront.length})`;

let HTML = '';
let index = 0;

function renderPage() {
    productsNikeFront.forEach( product => {
        index = product.index
        const userSession = productsNikeFront[index];
        localStorage.setItem("sharedUserData", JSON.stringify(userSession));

        HTML += `
            <a href="../products-page.html" id="nav-link" class="shoes-link js-shoes-link">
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




/*
productsNikeFront.forEach( products => {

})*/