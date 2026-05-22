function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, image, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
}

function restoreCounters() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    document.querySelectorAll('.card').forEach(card => {
        const name = card.querySelector('.card-title').textContent;
        const cartItem = cart.find(item => item.name === name);
        const counter = card.querySelector('.counter');
        
        if (cartItem && cartItem.qty > 0 && counter) {
            counter.style.display = 'flex';
            counter.querySelector('.counter-value').textContent = cartItem.qty;
        }
    });
}

function initBuyButtons() {
    document.querySelectorAll('.detail-link').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const block = this.parentElement;
            const card = this.closest('.card');
            const counter = block.querySelector('.counter');
            const name = card.querySelector('.card-title').textContent;
            const priceText = card.querySelector('.card-price').textContent;
            const price = parseInt(priceText.replace(/\D/g, ''));
            const img = card.querySelector('.slider-container img').src;

            addToCart(name, price, img);

            if (!counter) return;
            const value = counter.querySelector('.counter-value');

            if (counter.style.display === 'none') {
                counter.style.display = 'flex';
                value.textContent = '1';
            } else {
                value.textContent = parseInt(value.textContent) + 1;
            }
        });
    });

    document.querySelectorAll('.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const block = this.closest('.buy-block');
            const counter = block.querySelector('.counter');
            const value = counter.querySelector('.counter-value');
            let count = parseInt(value.textContent) - 1;

            if (count <= 0) {
                counter.style.display = 'none';
            } else {
                value.textContent = count;
            }
        });
    });
}
