const products = [
    {
        id: 'card-psu1',
        slides: [
            { image: "/images/Psu/psu1.jpg", url: "/images/Psu/psu1.jpg", alt: "DEEPCOOL PF750" },
            { image: "/images/Psu/psu11.jpg", url: "/images/Psu/psu11.jpg", alt: "DEEPCOOL PF750" },
            { image: "/images/Psu/psu111.jpg", url: "/images/Psu/psu111.jpg", alt: "DEEPCOOL PF750" },
            { image: "/images/Psu/psu1111.jpg", url: "/images/Psu/psu1111.jpg", alt: "DEEPCOOL PF750" }
        ],
        title: 'DEEPCOOL PF750',
        specs: 'Мощность: 750 Вт<br>Вентилятор: 120×120 мм<br>Сертификат: Standard<br>Модульность: Non-Modular<br>Цвет: чёрный',
        price: 4699
    },
    {
        id: 'card-psu2',
        slides: [
            { image: "/images/Psu/psu2.jpg", url: "/images/Psu/psu2.jpg", alt: "Cougar GEC 850" },
            { image: "/images/Psu/psu22.jpg", url: "/images/Psu/psu22.jpg", alt: "Cougar GEC 850" },
            { image: "/images/Psu/psu222.jpg", url: "/images/Psu/psu222.jpg", alt: "Cougar GEC 850" },
            { image: "/images/Psu/psu2222.jpg", url: "/images/Psu/psu2222.jpg", alt: "Cougar GEC 850" }
        ],
        title: 'Cougar GEC 850',
        specs: 'Мощность: 850 Вт<br>Вентилятор: 120×120 мм<br>Сертификат: Gold<br>Модульность: Non-Modular<br>Цвет: чёрный',
        price: 7699
    },
    {
        id: 'card-psu3',
        slides: [
            { image: "/images/Psu/psu3.jpg", url: "/images/Psu/psu3.jpg", alt: "DEEPCOOL GamerStorm PQ1000G" },
            { image: "/images/Psu/psu33.jpg", url: "/images/Psu/psu33.jpg", alt: "DEEPCOOL GamerStorm PQ1000G" },
            { image: "/images/Psu/psu333.jpg", url: "/images/Psu/psu333.jpg", alt: "DEEPCOOL GamerStorm PQ1000G" },
            { image: "/images/Psu/psu3333.jpg", url: "/images/Psu/psu3333.jpg", alt: "DEEPCOOL GamerStorm PQ1000G" }
        ],
        title: 'DEEPCOOL GamerStorm PQ1000G',
        specs: 'Мощность: 1000 Вт<br>Вентилятор: 120×120 мм<br>Сертификат: Gold<br>Модульность: Fully-Modular<br>Цвет: чёрный',
        price: 10999
    },
    {
        id: 'card-psu4',
        slides: [
            { image: "/images/Psu/psu4.jpg", url: "/images/Psu/psu4.jpg", alt: "DEEPCOOL GamerStorm PQ850G WH" },
            { image: "/images/Psu/psu44.jpg", url: "/images/Psu/psu44.jpg", alt: "DEEPCOOL GamerStorm PQ850G WH" },
            { image: "/images/Psu/psu444.jpg", url: "/images/Psu/psu444.jpg", alt: "DEEPCOOL GamerStorm PQ850G WH" }
        ],
        title: 'DEEPCOOL GamerStorm PQ850G WH',
        specs: 'Мощность: 850 Вт<br>Вентилятор: 120×120 мм<br>Сертификат: Gold<br>Модульность: Fully-Modular<br>Цвет: белый',
        price: 7899
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});