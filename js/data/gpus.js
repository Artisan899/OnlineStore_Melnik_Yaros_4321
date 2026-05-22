const products = [
    {
        id: 'card-gpu1',
        slides: [
            { image: "/images/Gpus/gpus1.jpg", url: "/images/Gpus/gpus1.jpg", alt: "Palit RTX 5070" },
            { image: "/images/Gpus/gpus11.jpg", url: "/images/Gpus/gpus11.jpg", alt: "Palit RTX 5070" },
            { image: "/images/Gpus/gpus111.jpg", url: "/images/Gpus/gpus111.jpg", alt: "Palit RTX 5070" }
        ],
        title: 'Palit NVIDIA GeForce RTX 5070',
        specs: 'Объём памяти: 12 GB<br>Тип памяти: GDDR7<br>Частота: 2800 MHz',
        price: 64360
    },
    {
        id: 'card-gpu2',
        slides: [
            { image: "/images/Gpus/gpus2.jpg", url: "/images/Gpus/gpus2.jpg", alt: "MSI RTX 4060 Ti" },
            { image: "/images/Gpus/gpus22.jpg", url: "/images/Gpus/gpus22.jpg", alt: "MSI RTX 4060 Ti" }
        ],
        title: 'MSI NVIDIA GeForce RTX 4060 Ti',
        specs: 'Объём памяти: 8 GB<br>Тип памяти: GDDR6<br>Частота: 18000 MHz',
        price: 49590
    },
    {
        id: 'card-gpu3',
        slides: [
            { image: "/images/Gpus/gpu3.jpg", url: "/images/Gpus/gpu3.jpg", alt: "GigaByte RTX 3060" },
            { image: "/images/Gpus/gpu33.jpg", url: "/images/Gpus/gpu33.jpg", alt: "GigaByte RTX 3060" }
        ],
        title: 'GigaByte NVIDIA GeForce RTX 3060',
        specs: 'Объём памяти: 12 GB<br>Тип памяти: GDDR6<br>Частота: 15000 MHz',
        price: 32390
    },
    {
        id: 'card-gpu4',
        slides: [
            { image: "/images/Gpus/gpu4.jpg", url: "/images/Gpus/gpu4.jpg", alt: "ASRock RX 6600" },
            { image: "/images/Gpus/gpu44.jpg", url: "/images/Gpus/gpu44.jpg", alt: "ASRock RX 6600" }
        ],
        title: 'ASRock AMD Radeon RX 6600',
        specs: 'Объём памяти: 8 GB<br>Тип памяти: GDDR6<br>Частота: 14000 MHz',
        price: 23999
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});