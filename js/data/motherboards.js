const products = [
    {
        id: 'card-mb1',
        slides: [
            { image: "/images/Mbs/MB1.jpg", url: "/images/Mbs/MB1.jpg", alt: "MSI PRO H610M-E DDR4" },
            { image: "/images/Mbs/MB11.jpg", url: "#", alt: "MSI PRO H610M-E DDR4" },
            { image: "/images/Mbs/MB111.jpg", url: "#", alt: "MSI PRO H610M-E DDR4" }
        ],
        title: 'MSI PRO H610M-E DDR4',
        specs: 'Сокет: LGA1700<br>Память: 2x DDR4<br>Слоты: PCI-E 4.0 x16 × 1, PCI-E x1 × 1',
        price: 5510
    },
    {
        id: 'card-mb2',
        slides: [
            { image: "/images/Mbs/MB2.jpg", url: "/images/Mbs/MB2.jpg", alt: "MSI MPG B550 GAMING PLUS" },
            { image: "/images/Mbs/MB22.jpg", url: "#", alt: "MSI MPG B550 GAMING PLUS" },
            { image: "/images/Mbs/MB222.jpg", url: "#", alt: "MSI MPG B550 GAMING PLUS" }
        ],
        title: 'MSI MPG B550 GAMING',
        specs: 'Сокет: SocketAM4<br>Память: 4x DDR4<br>Слоты: PCI-E 4.0 x16 × 1',
        price: 11410
    }
];

document.addEventListener('DOMContentLoaded', function() {
    createCards(document.querySelector('.card-grid'), products);
});