const products = [
    {
        id: 'card-bloody',
        slides: [
            { image: "/images/Cases/case1.jpg", url: "/images/Cases/case1.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case11.jpg", url: "/images/Cases/case11.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case111.jpg", url: "/images/Cases/case111.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case1111.jpg", url: "/images/Cases/case1111.jpg", alt: "Cougar FV150 RGB" }
        ],
        title: 'Cougar FV150 RGB',
        specs: 'Форм-фактор: Mid-Tower<br>Размеры: 415×300×400 мм<br>Цвет: черный',
        price: 6500,
        link: '/templates/cases.html'
    },
    {
        id: 'card-palit',
        slides: [
            { image: "/images/Gpus/gpus1.jpg", url: "#", alt: "Palit RTX 5070" },
            { image: "/images/Gpus/gpus11.jpg", url: "#", alt: "Palit RTX 5070" }
        ],
        title: 'Palit RTX 5070',
        specs: 'Объем памяти: 12GB<br>Тип памяти: GDDR7<br>Частота: 2800 MHz',
        price: 64360,
        link: '/templates/gpus.html'
    },
    {
        id: 'card-intel',
        slides: [
            { image: "/images/Cpus/product1.jpg", url: "#", alt: "Intel Core i5-12400F" },
            { image: "/images/Cpus/product11.jpg", url: "#", alt: "Intel Core i5-12400F" }
        ],
        title: 'Intel Core i5-12400F',
        specs: 'Частота: 2.5 ГГц<br>Сокет: LGA 1700<br>Ядер: 6',
        price: 13500,
        link: '/templates/cpus.html'
    }
];

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.querySelector('.card-grid');
    
    grid.innerHTML = products.map(p => `
        <div class="card" id="${p.id}">
            <div class="slider-container">
                <button class="arrow prev">&#8249;</button>
                <a href="#"><img src="${p.slides[0].image}" alt="${p.title}"></a>
                <button class="arrow next">&#8250;</button>
            </div>
            <div class="card-title">${p.title}</div>
            <div class="card-specs">${p.specs}</div>
            <div class="card-price">${p.price.toLocaleString('ru-RU')} ₽</div>
            <a href="${p.link}" class="detail-link">Подробнее</a>
        </div>
    `).join('');

    products.forEach(p => {
        initSlider(p.id, p.slides);
    });
});