let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let chartInstance = null;

function renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('totalPrice');
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="color:#3d2a6e;">Корзина пуста</p>';
        totalEl.textContent = '0 ₽';
        if (chartInstance) chartInstance.destroy();
        return;
    }
    
    let total = 0;
    container.innerHTML = cart.map((item, i) => {
        total += item.price * item.qty;
        return `
            <div class="cart-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-info">
                    <div class="cart-name">${item.name}</div>
                    <div class="cart-price">${item.price.toLocaleString('ru-RU')} ₽</div>
                </div>
                <div class="cart-controls">
                    <button onclick="changeQty(${i}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${i}, 1)">+</button>
                </div>
            </div>
        `;
    }).join('');
    
    totalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
    updateChart();
}

function updateChart() {
    const ctx = document.getElementById('cartChart').getContext('2d');
    
    if (chartInstance) chartInstance.destroy();
    
    if (cart.length === 0) return;
    
    const labels = cart.map(item => item.name);
    const data = cart.map(item => item.price * item.qty);
    
    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: ['#5b3f9e', '#7b5fbf', '#9b7fd0', '#bba0e0', '#d4c0f0']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

window.changeQty = function(i, delta) {
    cart[i].qty += delta;
    if (cart[i].qty <= 0) cart.splice(i, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
};

document.getElementById('pickup').addEventListener('change', function() {
    document.getElementById('pickupFields').style.display = 'block';
    document.getElementById('deliveryFields').style.display = 'none';
});
document.getElementById('delivery').addEventListener('change', function() {
    document.getElementById('pickupFields').style.display = 'none';
    document.getElementById('deliveryFields').style.display = 'block';
});

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowStr = tomorrow.toISOString().split('T')[0];

document.getElementById('pickupDate').value = tomorrowStr;
document.getElementById('pickupDate').min = tomorrowStr;
document.getElementById('deliveryDate').value = tomorrowStr;
document.getElementById('deliveryDate').min = tomorrowStr;

renderCart();