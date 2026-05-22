const products = [
    {
        id: 'card-case1',
        slides: [
            { image: "/images/Cases/case1.jpg", url: "/images/Cases/case1.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case11.jpg", url: "/images/Cases/case11.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case111.jpg", url: "/images/Cases/case111.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case1111.jpg", url: "/images/Cases/case1111.jpg", alt: "Cougar FV150 RGB" },
            { image: "/images/Cases/case11111.jpg", url: "/images/Cases/case11111.jpg", alt: "Cougar FV150 RGB" }
        ],
        title: 'Cougar FV150 RGB',
        specs: 'Форм-фактор: Mid-Tower<br>Размеры: 415×300×400 мм<br>Цвет: чёрный',
        price: 6500
    },
    {
        id: 'card-case2',
        slides: [
            { image: "/images/Cases/case2.jpg", url: "/images/Cases/case2.jpg", alt: "ARDOR GAMING Rare" },
            { image: "/images/Cases/case22.jpg", url: "/images/Cases/case22.jpg", alt: "ARDOR GAMING Rare" },
            { image: "/images/Cases/case222.jpg", url: "/images/Cases/case222.jpg", alt: "ARDOR GAMING Rare" },
            { image: "/images/Cases/case2222.jpg", url: "/images/Cases/case2222.jpg", alt: "ARDOR GAMING Rare" }
        ],
        title: 'ARDOR GAMING Rare',
        specs: 'Форм-фактор: Mid-Tower<br>Размеры: 415×215×482 мм<br>Цвет: белый',
        price: 4499
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});