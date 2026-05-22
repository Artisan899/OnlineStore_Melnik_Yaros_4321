function createCards(container, products) {
    container.innerHTML = products.map(p => `
        <div class="card" id="${p.id}">
            <div class="slider-container">
                <button class="arrow prev">&#8249;</button>
                <a href="#"><img src="${p.slides[0].image}" alt="${p.title}"></a>
                <button class="arrow next">&#8250;</button>
            </div>
            <div class="card-title">${p.title}</div>
            <div class="card-specs">${p.specs}</div>
            <div class="card-price">${p.price.toLocaleString('ru-RU')} ₽</div>
            <div class="buy-block">
                <a href="javascript:void(0)" class="detail-link">Купить</a>
                <div class="counter" style="display: none;">
                    <button class="counter-btn minus">−</button>
                    <span class="counter-value">1</span>
                </div>
            </div>
        </div>
    `).join('');

    products.forEach(p => {
        initSlider(p.id, p.slides);
    });

    initBuyButtons();
    restoreCounters();
}

function initSlider(cardId, slides) {
    const card = document.getElementById(cardId);
    if (!card) return;
    const img = card.querySelector('img');
    const link = card.querySelector('.slider-container a');
    const prevBtn = card.querySelector('.prev');
    const nextBtn = card.querySelector('.next');
    let current = 0;

    function update(direction) {
        const dir = direction === 'next' ? ['-30px', '30px'] : ['30px', '-30px'];
        $(img).animate({ opacity: 0, marginLeft: dir[0] }, 200, function() {
            this.src = slides[current].image;
            this.alt = slides[current].alt || '';
            $(this).css({ marginLeft: dir[1], opacity: 0 }).animate({ opacity: 1, marginLeft: '0' }, 200);
        });
        link.href = slides[current].url;
        link.target = '_blank';
    }

    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        current = (current - 1 + slides.length) % slides.length;
        update('prev');
    });

    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        current = (current + 1) % slides.length;
        update('next');
    });

    img.src = slides[0].image;
    img.alt = slides[0].alt || '';
    link.href = slides[0].url;
}