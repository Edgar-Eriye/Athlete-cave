
let current = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(n) {
    slides.forEach(s => s.style.display = 'none');
    current = (n + slides.length) % slides.length;
    slides[current].style.display = 'block';
}

function moveSlide(n) {
    showSlide(current + n);
}

showSlide(0);

setInterval(() => moveSlide(1), 4000);

/*
const menu = document.getElementById('products-menu');
const button = document.getElementById('products-button');
const backdrop = document.getElementById('backdrop');


function openMenu() {
    menu.classList.add("active");
    backdrop.classList.add("active");
    button.setAttribute("aria-expanded", "true");
}


function closeMenu() {
    menu.classList.remove("active");
    backdrop.classList.remove("active");
    button.setAttribute("aria-expanded", "false");
}

//Open when hovering
menu.addEventListener("mouseenter", openMenu);


//Close when leaving the entire menu area
menu.addEventListener("mouseleave", closeMenu);

//Click support for mobile
button.addEventListener('click', () => {
    if (menu.classList.contains('active')) {
        closeMenu();
    }

    else {
        openMenu();
    }
});

//Close when clicking outside
backdrop.addEventListener('click', closeMenu);


//Close with escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMenu();
    }
})*/

const navItems = document.querySelectorAll('.nav-item');
const backdrop = document.querySelector('.backdrop');

function closeAllMenus() {
    navItems.forEach( item => {
        item.classList.remove('active');
        const button = item.querySelector('.products-button');
        button.setAttribute("aria-expanded", "false"); 
    });
    
    backdrop.classList.remove("active");
}

function openMenu(item) {
    closeAllMenus();

    item.classList.add("active");

    const button = item.querySelector(".products-button");

    button.setAttribute("aria-expanded", "true");

    backdrop.classList.add("active");
};

navItems.forEach(item => {
    const button = item.querySelector(".products-button");

    //Open on hover
    item.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover:hover)").matches) {
            openMenu(item);
        }
    });

    //Close when leaving the navigation item
    item.addEventListener("mouseleave", () => {
        if(window.matchMedia("(hover:hover)").matches) {
            closeAllMenus();
        }
    });

    //Open and close on click
    button.addEventListener("click", () => {
        if (item.classList.contains("active")) {
            closeAllMenus();
        }

        else {
            openMenu(item);
        }
    });
});

//Close when clicking outside
backdrop.addEventListener("click", closeAllMenus);

//Close with Escape
document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeAllMenus();
})
