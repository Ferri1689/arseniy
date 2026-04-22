// const button1 = document.querySelector('.button1')
// const button2 = document.querySelector('.button2')
// const newslist = document.querySelector('.news__list')
// const newscard = document.querySelector('.news-card')
// const newscard2 = document.querySelector('.news-card2')
// const newscard3 = document.querySelector('.news-card3')
// const newscard4 = document.querySelector('.news-card4')
// const newscard5 = document.querySelector('.news-card5')
// const newscard6 = document.querySelector('.news-card6')

const header = document.querySelector('.header');
const btnclose = document.querySelector('.header__menu-close');
const btnopen = document.querySelector('.header__menu');

btnclose.onclick = function () {
    header.classList.remove("header--open")
}

btnopen.onclick = function () {
    header.classList.add("header--open")
}

// button1.onclick = function () {
// newslist.classList.remove("news__list--grid")
// newscard.classList.remove("news-card--grid")
// newscard2.classList.remove("news-card--grid")
// newscard3.classList.remove("news-card--grid")
// newscard4.classList.remove("news-card--grid")
// newscard5.classList.remove("news-card--grid")
// newscard6.classList.remove("news-card--grid")
// button1.classList.add("choose__button--active")
// button2.classList.remove("choose__button--active")
// }

// button2.onclick = function () {
// newslist.classList.add("news__list--grid")
// newscard.classList.add("news-card--grid")
// newscard2.classList.add("news-card--grid")
// newscard3.classList.add("news-card--grid")
// newscard4.classList.add("news-card--grid")
// newscard5.classList.add("news-card--grid")
// newscard6.classList.add("news-card--grid")
// button1.classList.remove("choose__button--active")
// button2.classList.add("choose__button--active")
// }


const button1 = document.querySelector('.button-list');
const button2 = document.querySelector('.button-grid');
const newslist = document.querySelector('.news__list');
const newscards = document.getElementsByClassName('news-card'); // коллекция

button1.onclick = function () {
    newslist.classList.remove("news__list--grid");
    
    // Перебираем все карточки
    for (let card of newscards) {
        card.classList.remove("news-card--grid");
    }
    
    button1.classList.add("choose__button--active");
    button2.classList.remove("choose__button--active");
};

button2.onclick = function () {
    newslist.classList.add("news__list--grid");
    
    // Перебираем все карточки
    for (let card of newscards) {
        card.classList.add("news-card--grid");
    }
    
    button1.classList.remove("choose__button--active");
    button2.classList.add("choose__button--active");
};