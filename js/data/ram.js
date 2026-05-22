const products = [
    {
        id: 'card-ram1',
        slides: [
            { image: "/images/Ram/ram1.jpg", url: "/images/Ram/ram1.jpg", alt: "Kingston Fury Beast Black 32GB" },
            { image: "/images/Ram/ram11.jpg", url: "/images/Ram/ram11.jpg", alt: "Kingston Fury Beast Black 32GB" },
            { image: "/images/Ram/ram111.jpg", url: "/images/Ram/ram111.jpg", alt: "Kingston Fury Beast Black 32GB" }
        ],
        title: 'Kingston Fury Beast Black',
        specs: 'Объём: 32 ГБ × 1 шт.<br>Тип: DDR4<br>Частота: 3200 МГц<br>Тайминги: 16-20-20',
        price: 15900
    },
    {
        id: 'card-ram2',
        slides: [
            { image: "/images/Ram/ram2.jpg", url: "/images/Ram/ram2.jpg", alt: "Kingston Fury Beast Black 16GB" },
            { image: "/images/Ram/ram22.jpg", url: "/images/Ram/ram22.jpg", alt: "Kingston Fury Beast Black 16GB" },
            { image: "/images/Ram/ram222.jpg", url: "/images/Ram/ram222.jpg", alt: "Kingston Fury Beast Black 16GB" }
        ],
        title: 'Kingston Fury Beast Black',
        specs: 'Объём: 8 ГБ × 2 шт.<br>Тип: DDR4<br>Частота: 3200 МГц<br>Тайминги: 16-20-20',
        price: 34990
    },
    {
        id: 'card-ram3',
        slides: [
            { image: "/images/Ram/ram3.jpg", url: "/images/Ram/ram3.jpg", alt: "SODIMM G.Skill Ripjaws" },
            { image: "/images/Ram/ram33.jpg", url: "/images/Ram/ram33.jpg", alt: "SODIMM G.Skill Ripjaws" },
            { image: "/images/Ram/ram333.jpg", url: "/images/Ram/ram333.jpg", alt: "SODIMM G.Skill Ripjaws" }
        ],
        title: 'SODIMM G.Skill Ripjaws',
        specs: 'Объём: 8 ГБ × 1 шт.<br>Тип: DDR5<br>Частота: 4800 МГц<br>Тайминги: 40-39-39',
        price: 23999
    },
    {
        id: 'card-ram4',
        slides: [
            { image: "/images/Ram/ram4.jpg", url: "/images/Ram/ram4.jpg", alt: "SODIMM Crucial 64GB" },
            { image: "/images/Ram/ram44.jpg", url: "/images/Ram/ram44.jpg", alt: "SODIMM Crucial 64GB" },
            { image: "/images/Ram/ram444.jpg", url: "/images/Ram/ram444.jpg", alt: "SODIMM Crucial 64GB" }
        ],
        title: 'SODIMM Crucial',
        specs: 'Объём: 32 ГБ × 2 шт.<br>Тип: DDR4<br>Частота: 3200 МГц<br>Тайминги: 40-39-39',
        price: 74999
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});