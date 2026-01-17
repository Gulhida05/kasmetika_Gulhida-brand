// Savat funksiyalari
let cart = JSON.parse(localStorage.getItem('gulhida_cart')) || [];

// DOM elementlari
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalCount = document.getElementById('cart-total-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartShippingPrice = document.getElementById('cart-shipping-price');
const cartTotalWithShipping = document.getElementById('cart-total-with-shipping');
const nextStepBtn = document.getElementById('next-step-btn');
const shippingSection = document.getElementById('shipping-section');
const addressList = document.getElementById('address-list');
const addAddressBtn = document.getElementById('add-address-btn');
const addressForm = document.getElementById('address-form');
const backToCartBtn = document.getElementById('back-to-cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');

// Dastlabki yuklash
document.addEventListener('DOMContentLoaded', function() {
    updateCart();
    loadAddresses();
    
    // Tugmalarni bog'lash
    if (nextStepBtn) {
        nextStepBtn.addEventListener('click', nextStep);
    }
    
    if (addAddressBtn) {
        addAddressBtn.addEventListener('click', showAddressForm);
    }
    
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', backToCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    // Manzil formasi
    document.getElementById('save-address-btn').addEventListener('click', saveAddress);
    document.getElementById('cancel-address-btn').addEventListener('click', hideAddressForm);
    
    // Promo kod
    document.getElementById('apply-promo-btn').addEventListener('click', applyPromoCode);
    
    // Mobil menyu
    document.querySelector('.menu-toggle')?.addEventListener('click', function() {
        document.querySelector('.nav-links').classList.toggle('active');
    });
});

// Savatni yangilash
function updateCart() {
    // Savat soni
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    
    // Savat elementlari
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-state text-center py-5">
                <i class="fas fa-shopping-cart fa-4x text-muted mb-3"></i>
                <h4>Savatda hali mahsulot yo'q</h4>
                <p class="text-muted">Mahsulotlarni qo'shish uchun asosiy sahifaga o'ting</p>
                <a href="index.html" class="btn btn-primary mt-3">
                    <i class="fas fa-shopping-bag"></i> Mahsulotlarga o'tish
                </a>
            </div>
        `;
        // Agar savat bo'sh bo'lsa, davom etish tugmasini o'chirish
        if (nextStepBtn) nextStepBtn.disabled = true;
        if (checkoutBtn) checkoutBtn.disabled = true;
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="text-muted">${item.description}</p>
                    <div class="cart-item-price">${item.price.toLocaleString()} so'm</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="cart-item-total">
                    ${(item.price * item.quantity).toLocaleString()} so'm
                </div>
                <div class="cart-item-remove">
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Agar savatda mahsulot bo'lsa, tugmalarni yoqish
        if (nextStepBtn) nextStepBtn.disabled = false;
        if (checkoutBtn) checkoutBtn.disabled = false;
    }
    
    // Umumiy hisob
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 30000;
    const totalWithShipping = totalPrice + shipping;
    
    if (cartTotalCount) cartTotalCount.textContent = totalItems;
    if (cartTotalPrice) cartTotalPrice.textContent = totalPrice.toLocaleString();
    if (cartShippingPrice) cartShippingPrice.textContent = shipping.toLocaleString();
    if (cartTotalWithShipping) cartTotalWithShipping.textContent = totalWithShipping.toLocaleString();
}

// Miqdorni yangilash
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(id);
        } else {
            localStorage.setItem('gulhida_cart', JSON.stringify(cart));
            updateCart();
        }
    }
}

// Mahsulotni o'chirish
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('gulhida_cart', JSON.stringify(cart));
    updateCart();
    showNotification('Mahsulot savatdan o\'chirildi', 'success');
}

// Keyingi bosqichga o'tish
function nextStep() {
    if (cart.length === 0) {
        showNotification('Savat bo\'sh, iltimos mahsulot qo\'shing', 'error');
        return;
    }
    
    // Yetkazib berish bo'limini ko'rsatish
    shippingSection.style.display = 'block';
    
    // Bosqichlarni yangilash
    updateSteps(2);
    
    // Savat ro'yxatini yashirish
    document.querySelector('.cart-items-container').style.display = 'none';
}

// Orqaga qaytish
function backToCart() {
    shippingSection.style.display = 'none';
    document.querySelector('.cart-items-container').style.display = 'block';
    updateSteps(1);
}

// Bosqichlarni yangilash
function updateSteps(step) {
    const steps = document.querySelectorAll('.order-step');
    steps.forEach((s, index) => {
        if (index < step) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
}

// Manzillar ro'yxatini yuklash
function loadAddresses() {
    const addresses = JSON.parse(localStorage.getItem('gulhida_addresses')) || [];
    
    if (addresses.length === 0) {
        addressList.innerHTML = `
            <div class="text-center py-3">
                <p class="text-muted">Manzil qo'shilmagan</p>
            </div>
        `;
    } else {
        addressList.innerHTML = '';
        addresses.forEach((address, index) => {
            const addressItem = document.createElement('div');
            addressItem.className = 'address-item';
            if (index === 0) addressItem.classList.add('active');
            addressItem.innerHTML = `
                <h5>${address.name}</h5>
                <p>${address.full}</p>
                <p><i class="fas fa-phone"></i> ${address.phone}</p>
            `;
            addressItem.addEventListener('click', () => {
                document.querySelectorAll('.address-item').forEach(item => {
                    item.classList.remove('active');
                });
                addressItem.classList.add('active');
            });
            addressList.appendChild(addressItem);
        });
    }
}

// Manzil formasi
function showAddressForm() {
    addressForm.style.display = 'block';
    addAddressBtn.style.display = 'none';
}

function hideAddressForm() {
    addressForm.style.display = 'none';
    addAddressBtn.style.display = 'block';
    // Formani tozalash
    document.getElementById('address-name').value = '';
    document.getElementById('address-full').value = '';
    document.getElementById('address-phone').value = '';
}

function saveAddress() {
    const name = document.getElementById('address-name').value;
    const full = document.getElementById('address-full').value;
    const phone = document.getElementById('address-phone').value;
    
    if (!name || !full || !phone) {
        showNotification('Iltimos, barcha maydonlarni to\'ldiring', 'error');
        return;
    }
    
    const addresses = JSON.parse(localStorage.getItem('gulhida_addresses')) || [];
    addresses.push({ name, full, phone });
    localStorage.setItem('gulhida_addresses', JSON.stringify(addresses));
    
    showNotification('Manzil muvaffaqiyatli saqlandi', 'success');
    hideAddressForm();
    loadAddresses();
}

// Promo kod
function applyPromoCode() {
    const promoCode = document.getElementById('promo-code').value;
    const message = document.getElementById('promo-message');
    
    if (!promoCode) {
        message.innerHTML = '<small class="text-danger">Promo kodni kiriting</small>';
        return;
    }
    
    // Demo promo kodlar
    const validPromoCodes = {
        'GULHIDA10': 10, // 10% chegirma
        'GULHIDA50000': 50000, // 50,000 so'm chegirma
        'YANGI2026': 15, // 15% chegirma
    };
    
    if (validPromoCodes[promoCode.toUpperCase()]) {
        const discount = validPromoCodes[promoCode.toUpperCase()];
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = 30000;
        
        let newTotal;
        if (discount <= 100) {
            // Foizli chegirma
            newTotal = (totalPrice + shipping) * (1 - discount/100);
        } else {
            // Summali chegirma
            newTotal = (totalPrice + shipping) - discount;
            if (newTotal < 0) newTotal = 0;
        }
        
        cartTotalWithShipping.textContent = newTotal.toLocaleString();
        message.innerHTML = `<small class="text-success">Chegirma qo'llandi! -${discount}${discount <= 100 ? '%' : ' so\'m'}</small>`;
    } else {
        message.innerHTML = '<small class="text-danger">Promo kod yaroqsiz</small>';
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Iltimos, savatga kamida bitta mahsulot qo\'shing!', 'error');
        return;
    }
    
    // Manzil tanlanganligini tekshirish
    const selectedAddress = document.querySelector('.address-item.active');
    if (!selectedAddress) {
        showNotification('Iltimos, yetkazib berish manzilini tanlang!', 'error');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 30000;
    const finalTotal = cartTotalWithShipping.textContent.replace(/\D/g, '') || totalPrice;
    
    // Foydalanuvchi ma'lumotlarini tekshirish
    const userData = JSON.parse(localStorage.getItem('gulhida_user'));
    
    if (!userData) {
        showNotification('Buyurtma berish uchun ro\'yxatdan o\'ting!', 'error');
        window.location.href = 'index.html#auth';
        return;
    }
    
    if (confirm(`Buyurtma summasi: ${parseInt(finalTotal).toLocaleString()} so'm\nBuyurtmani tasdiqlaysizmi?`)) {
        // Buyurtmani saqlash
        const order = {
            id: Date.now(),
            user: userData,
            items: cart,
            address: selectedAddress.textContent,
            total: parseInt(finalTotal),
            date: new Date().toLocaleString('uz-UZ'),
            status: 'Yangi'
        };
        
        const orders = JSON.parse(localStorage.getItem('gulhida_orders')) || [];
        orders.push(order);
        localStorage.setItem('gulhida_orders', JSON.stringify(orders));
        
        // Savatni tozalash
        cart = [];
        localStorage.removeItem('gulhida_cart');
        
        // Xabar va yo'naltirish
        showNotification('Buyurtmangiz qabul qilindi! Tez orada operator siz bilan bog\'lanadi.', 'success');
        
        // 2 soniyadan keyin asosiy sahifaga yo'naltirish
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }
}

// Xabar ko'rsatish
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#ff4757' : 'var(--primary)'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// CSS animation qo'shish
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);