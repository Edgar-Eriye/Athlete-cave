const themeElement = document.querySelector('.js-theme');
const bodyElement = document.querySelector('.js-body');

themeElement.addEventListener('click', () => {
    if(themeElement.innerText === 'Light Mode'){
    bodyElement.classList.add('dark-theme');
    themeElement.innerText = 'Dark Mode';
    }

    else if(themeElement.innerText === 'Dark Mode'){
        bodyElement.classList.remove('dark-theme');
        themeElement.innerText = 'Light Mode';
    }
})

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

setInterval(() => moveSlide(1), 4000)