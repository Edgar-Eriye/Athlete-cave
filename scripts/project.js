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
