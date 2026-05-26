// Данные корзины
const cart = {
    items: [
        { id: 1, name: 'Девятый', author: 'Сергей Лукьяненко', price: 1590, quantity: 1, image: '/img/934762835.png' },
        { id: 2, name: 'Тирания бабочки', author: 'Франк Шетцинг', price: 1750, quantity: 2, image: '/img/kelebegin-tiranligi-65d899551795f.jpg' },
        { id: 3, name: 'Пространство. Книга 7', author: 'Джеймс С. А. Кори', price: 1450, quantity: 1, image: '/img/prostranstvo-kniga-7-vosstanie-persepolisa-600x600.jpg' }
    ],
    promoCode: null,
    discount: 300
};

// Обновление отображения корзины
function updateCartDisplay() {
    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal - cart.discount;

    document.getElementById('itemCount').textContent = `${itemCount} ${getWordForm(itemCount, ['товар', 'товара', 'товаров'])}`;
    document.getElementById('subtotal').textContent = `${subtotal.toLocaleString('ru-RU')} ₽`;
    document.getElementById('discount').textContent = `- ${cart.discount.toLocaleString('ru-RU')} ₽`;
    document.getElementById('total').textContent = `${total.toLocaleString('ru-RU')} ₽`;

    // Обновление счетчика в шапке
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = itemCount;
    }

    // Показ/скрытие пустой корзины
    const emptyCart = document.getElementById('emptyCart');
    const cartContainer = document.getElementById('cartContainer');
    
    if (itemCount === 0) {
        emptyCart.style.display = 'block';
        cartContainer.style.display = 'none';
    } else {
        emptyCart.style.display = 'none';
        cartContainer.style.display = 'grid';
    }
}

// Склонение слов
function getWordForm(number, words) {
    const n = Math.abs(number) % 100;
    const n1 = n % 10;
    if (n > 10 && n < 20) return words[2];
    if (n1 > 1 && n1 < 5) return words[1];
    if (n1 === 1) return words[0];
    return words[2];
}

// Увеличение количества
document.querySelectorAll('.increase').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = parseInt(this.dataset.id);
        const item = cart.items.find(item => item.id === id);
        if (item) {
            item.quantity++;
            document.getElementById(`qty-${id}`).textContent = item.quantity;
            updateCartDisplay();
        }
    });
});

// Уменьшение количества
document.querySelectorAll('.decrease').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = parseInt(this.dataset.id);
        const item = cart.items.find(item => item.id === id);
        if (item && item.quantity > 1) {
            item.quantity--;
            document.getElementById(`qty-${id}`).textContent = item.quantity;
            updateCartDisplay();
        }
    });
});

// Удаление товара
document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = parseInt(this.dataset.id);
        cart.items = cart.items.filter(item => item.id !== id);
        const itemElement = document.querySelector(`.cart-item[data-id="${id}"]`);
        if (itemElement) {
            itemElement.remove();
        }
        updateCartDisplay();
    });
});

// Применение промокода
document.getElementById('applyPromo').addEventListener('click', function() {
    const promoInput = document.getElementById('promoInput');
    const promoCode = promoInput.value.trim().toUpperCase();
    
    if (promoCode === 'WELCOME10') {
        cart.discount = 500;
        alert('Промокод применен! Скидка 500 ₽');
        promoInput.value = '';
        updateCartDisplay();
    } else if (promoCode === 'BOOKLOVER') {
        cart.discount = 700;
        alert('Промокод применен! Скидка 700 ₽');
        promoInput.value = '';
        updateCartDisplay();
    } else if (promoCode) {
        alert('Неверный промокод. Доступные промокоды: WELCOME10, BOOKLOVER');
    }
});

// Оформление заказа
document.getElementById('checkoutBtn').addEventListener('click', function() {
    const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems === 0) {
        alert('Ваша корзина пуста');
        return;
    }
    
    alert(`Заказ оформлен!\nСумма: ${document.getElementById('total').textContent}\nСпасибо за покупку в Voice a Generation!`);
    // Здесь можно добавить редирект на страницу оформления заказа
    // window.location.href = '/checkout.html';
});

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
});