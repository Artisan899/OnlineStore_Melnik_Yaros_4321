const products = [
    {
        id: 'card-cpu1',
        slides: [
            { image: "/images/Cpus/product1.jpg", url: "/images/Cpus/product1.jpg", alt: "AMD Ryzen 5 5600" },
            { image: "/images/Cpus/product11.jpg", url: "/images/Cpus/product11.jpg", alt: "AMD Ryzen 5 5600" },
            { image: "/images/Cpus/product111.jpg", url: "/images/Cpus/product111.jpg", alt: "AMD Ryzen 5 5600" }
        ],
        title: 'AMD Ryzen 5 5600',
        specs: 'Частота: 3.5 ГГц<br>Сокет: AM4<br>Ядер: 6',
        price: 10990
    },
    {
        id: 'card-cpu2',
        slides: [
            { image: "/images/Cpus/product2.jpg", url: "/images/Cpus/product2.jpg", alt: "Intel Core i7-12700K" },
            { image: "/images/Cpus/product22.jpg", url: "/images/Cpus/product22.jpg", alt: "Intel Core i7-12700K" }
        ],
        title: 'Intel Core i7-12700K',
        specs: 'Частота: 3.6 ГГц<br>Сокет: LGA 1700<br>Ядер: 12',
        price: 28900
    },
    {
        id: 'card-cpu3',
        slides: [
            { image: "/images/Cpus/product3.jpg", url: "/images/Cpus/product3.jpg", alt: "AMD Ryzen 5 5600X" },
            { image: "/images/Cpus/product33.jpg", url: "/images/Cpus/product33.jpg", alt: "AMD Ryzen 5 5600X" }
        ],
        title: 'AMD Ryzen 5 5600X',
        specs: 'Частота: 3.7 ГГц<br>Сокет: AM4<br>Ядер: 6',
        price: 16200
    },
    {
        id: 'card-cpu4',
        slides: [
            { image: "/images/Cpus/product4.jpg", url: "/images/Cpus/product4.jpg", alt: "AMD Ryzen 7 7800X3D" },
            { image: "/images/Cpus/product44.jpg", url: "/images/Cpus/product44.jpg", alt: "AMD Ryzen 7 7800X3D" }
        ],
        title: 'AMD Ryzen 7 7800X3D',
        specs: 'Частота: 4.2 ГГц<br>Сокет: AM5<br>Ядер: 8',
        price: 38500
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});