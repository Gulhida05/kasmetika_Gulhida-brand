// Mahsulotlar ma'lumotlari (localStorage yordamida saqlanadi)
let products = [
    { id: 1, name: " Yuz kremi", description: "Terini nam va yumshoq qiladi", price: 75000, category: "yuz", image: "https://images.uzum.uz/crglous2gps3jqbg5br0/original.jpg" },
    { id: 2, name: " Lab bo'yog'i", description: "Uzoq muddatli ", price: 45000, category: "lab", image: "https://i.pinimg.com/736x/0e/3e/82/0e3e82abe4deb3bc828cb5f2ceda3bea.jpg" },
    { id: 3, name: "Ko'z uchun", description: "Uzoq muddatli", price: 55000, category: "koz", image: "https://images.uzum.uz/csrgkor4nkdilc6ar0ig/original.jpg" },
    { id: 4, name: "Ko'z soyasi palitrasi", description: "12 xil rang, suvga chidamli", price: 85000, category: "nabor", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Tana losoni", description: "Tabiiy kokos yog'i", price: 65000, category: "yuz", image: "https://images.uzum.uz/d4dkqclsp2tr82i51rig/original.jpg" },
    { id: 6, name: "Yuz toniki", description: "Terini tozalaydi va muvozanatlaydi", price: 50000, category: "yuz", image: "https://images.uzum.uz/crm0032jot51rkb20hg0/original.jpg" },
    { id: 7, name: "Lab bo'yog'i", description: "Matte finish", price: 40000, category: "lab", image: "https://images.uzum.uz/d1qk0eg9oh61u9a4mo5g/original.jpg" },
    { id: 8, name: "Ko'z chizg'ich", description: "Qora rang, tez quriydi", price: 35000, category: "koz", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 9, name: "Shanpun", description: "ildizini mustaxkam qiladi", price: 75000, category: "soch", image: "https://images.uzum.uz/d3d122dr1spn6sl26l3g/original.jpg" },
    { id: 10, name: " Lab bo'yog'i", description: "Uzoq muddatli ", price: 45000, category: "lab", image: "https://images.uzum.uz/d4jeh56j76oneqamu4mg/original.jpg" },
    { id: 11, name: "Nabor", description: "yoqimli krem", price: 55000, category: "nabor", image: "https://images.uzum.uz/d3qr4grq345pkir6tpm0/original.jpg" },
    { id: 12, name: "Eclaire", description: "Yoqimli ifor uzoq mudatli", price: 85000, category: "atir", image: "https://i.pinimg.com/736x/d7/b9/b6/d7b9b6fc2c3c41c976c837d71b4519d9.jpg" },
    { id: 13, name: "Tana losoni", description: "Lamsa ifor", price: 65000, category: "yuz", image: "https://images.uzum.uz/d0b132t4b5n4bessrp6g/original.jpg" },
    { id: 14, name: "Yuz toniki", description: "Terini tozalaydi va muvozanatlaydi", price: 50000, category: "yuz", image: "https://images.uzum.uz/d26s1vfiub3br320ind0/original.jpg" },
    { id: 15, name: "Lab bo'yog'i", description: "Matte finish", price: 40000, category: "lab", image: "https://images.uzum.uz/cv9d6odpb7f9qcnhb8f0/t_product_540_high.jpg" },
    { id: 16, name: "1tasi 4tada", description: "qizlar uchun mahsus", price: 35000, category: "nabor", image: "https://i.pinimg.com/736x/22/05/90/2205901a0a70962a87fa0c604b0a4f02.jpg" },
    { id: 17, name: "", description: "Tabiy keratin va yumshoq qiladi", price: 75000, category: "soch", image: "https://images.uzum.uz/d56d10rs2tab83s88un0/original.jpg" },
    { id: 18, name: "SYMPHONY", description: "Uzoq muddatli yoqimli ifor ", price: 400000, category: "atir", image: "https://images.uzum.uz/d3ntho3s2taaphfmvu7g/original.jpg" },
    { id: 19, name: "Ko'z uchun", description: "Uzoq muddatli", price: 55000, category: "koz", image: "https://i.pinimg.com/736x/f5/d4/48/f5d448cdc1ebe8bda4dddbaf92f1641c.jpg" },
    { id: 20, name: "Krem", description: "davolovchi", price: 85000, category: "yuz", image: "https://images.uzum.uz/d55t1uvnjr2qv2v2cl8g/original.jpg" },
    { id: 21, name: "Tana losoni", description: "Yuz uchun", price: 100000, category: "nabor", image: "https://images.uzum.uz/d55t1urs2tab83s850s0/original.jpg" },
    { id: 22, name: "Tanalniy", description: "Yuzni va muvozanatlaydi", price: 50000, category: "yuz", image: "https://i.pinimg.com/1200x/16/c4/96/16c496485e0b8578efc3ae54fba5bc9a.jpg" },
    { id: 23, name: "Lab bo'yog'i", description: "Matte finish", price: 40000, category: "lab", image: "https://i.pinimg.com/736x/e2/ea/0d/e2ea0d7a921aa7e3e778892ac90cc4ef.jpg" },
    { id: 24, name: "Qosh chizg'ich", description: "Nafislik", price: 35000, category: "koz", image: "https://i.pinimg.com/1200x/6a/86/b5/6a86b5fc24d280da85bb41544973a748.jpg" },
    { id: 10, name: "LOREAL elvive", description: "Uzoq muddatli ifor ", price: 250000, category: "soch", image: "https://i.pinimg.com/1200x/b2/bf/cf/b2bfcff1879d40659d958eed072cdef7.jpg" },
    { id: 11, name: "Yuz uchun", description: "yuz masajji", price: 55000, category: "yuz", image: "https://i.pinimg.com/736x/c0/77/45/c07745330c4fd784f719286efcaa6a00.jpg" },
    { id: 12, name: "Skrap", description: "Tana uchun", price: 85000, category: "", image: "https://i.pinimg.com/736x/04/84/72/0484725d1a614f68e67cc777899b6542.jpg" },
    { id: 13, name: "Tana losoni", description: "Tabiiy  sprey", price: 65000, category: "nabor", image: "https://i.pinimg.com/736x/d5/62/9d/d5629d2e4c3e54d4357b2be8ec639d26.jpg" },
    { id: 14, name: "Tush", description: " muvozanatlaydi", price: 50000, category: "koz", image: "https://i.pinimg.com/736x/2b/86/cd/2b86cd5ba40535e583f0fbc47a01b8f7.jpg" },
    { id: 15, name: "Yuz kontiri", description: "Matte finish", price: 40000, category: "yuz", image: "https://i.pinimg.com/736x/fb/4a/41/fb4a414d93f11d3d15375d5530396a27.jpg" },
    { id: 16, name: "GUCCI", description: "Yoqimli ifor", price: 500000, category: "atir", image: "https://i.pinimg.com/1200x/5f/d3/5f/5fd35fd7c5ff0d500ffb1a7811e10f1e.jpg" },
    { id: 17, name: "Pudra", description: "oqartiruvchi", price: 75000, category: "yuz", image: "https://i.pinimg.com/1200x/e5/b1/75/e5b175cbd93b2dc1d19b17557c722707.jpg" },
    { id: 18, name: " Lab bo'yog'i", description: "Uzoq muddatli ", price: 45000, category: "lab", image: "https://i.pinimg.com/736x/60/d2/af/60d2afb4b73aaaa656f94f5acfc34995.jpg" },
    { id: 19, name: "Dior ten", description: "Uzoq muddatli", price: 55000, category: "kuz", image: "https://i.pinimg.com/736x/b0/7c/b7/b07cb727f2bba10154275101f02eea1e.jpg" },
    { id: 20, name: "Soch va teri uchun", description: "12 xil, suvga chidamli", price: 85000, category: "nabor", image: "https://i.pinimg.com/736x/39/58/f2/3958f221d73dbdbb49bf6efad8567f68.jpg" },
    { id: 21, name: "Shanpun", description: "Tabiiy kokos yog'i", price: 65000, category: "soch", image: "https://i.pinimg.com/736x/98/bc/93/98bc9342c6c125e87452ae33e62892a7.jpg" },
    { id: 22, name: "Kiprikga tush", description: " muvozanatlaydi", price: 50000, category: "koz", image: "https://i.pinimg.com/1200x/07/01/05/0701059a90b82c2bff4eb72827851e4a.jpg" },
    { id: 23, name: "Lab bo'yog'i", description: "Matte finish", price: 40000, category: "lab", image: "https://i.pinimg.com/736x/d2/79/18/d27918dfbb187df6c7bf8e278963cc07.jpg" },
    { id: 24, name: "Lakost", description: "yoqimli ifor", price: 600000, category: "atir", image: "https://i.pinimg.com/1200x/75/e6/d4/75e6d44a55c0328ff6388d6b2fe61f93.jpg" },
    
];

let cart = JSON.parse(localStorage.getItem('gulhida_cart')) || [];

// DOM elementlari
const productContainer = document.getElementById('product-container');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalCount = document.getElementById('cart-total-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartTotalWithShipping = document.getElementById('cart-total-with-shipping');

// Dastlabki yuklash
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCart();
    
    // Modal yopish
    const modal = document.getElementById('productModal');
    const closeModal = document.querySelector('.close-modal');
    
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Checkout tugmasi
    document.getElementById('checkout-btn').addEventListener('click', checkout);
    
    // Mobil menyu
    document.querySelector('.menu-toggle').addEventListener('click', function() {
        document.querySelector('.nav-links').classList.toggle('active');
    });
});

// Mahsulotlarni yuklash
function loadProducts(category = 'all') {
    productContainer.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" class="card-img-top" alt="${product.name}">
            <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">${product.description}</p>
                <div class="product-price">${product.price.toLocaleString()} so'm</div>
                <div class="product-actions">
                    <button class="btn btn-sm btn-outline-primary" onclick="showProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> Ko'rish
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Savatga
                    </button>
                </div>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// Filtrlash funksiyasi
function filterCategory(category) {
    // Filtr tugmalarini yangilash
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Aktiv tugmani belgilash
    event.target.classList.add('active');
    
    // Mahsulotlarni filtrlash
    loadProducts(category === 'all' ? 'all' : category);
    
    // Skroll qilish (agar kerak bo'lsa)
    if (category !== 'all') {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

// Mahsulot tafsilotlari
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <img src="${product.image}" class="modal-img" alt="${product.name}">
        <div class="modal-info">
            <h3 class="modal-title">${product.name}</h3>
            <p class="modal-description">${product.description}</p>
            <div class="modal-price">${product.price.toLocaleString()} so'm</div>
            <button class="btn btn-primary" onclick="addToCart(${product.id}); modal.style.display='none'">
                <i class="fas fa-cart-plus"></i> Savatga qo'shish
            </button>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Featured mahsulotlar uchun funksiyalar
function addFeaturedToCart(type) {
    let productId;
    switch(type) {
        case 'serum':
            productId = 100; // Yangi ID beramiz
            addToCart(productId, 'Pigmentatsiyaga qarshi serum', 'Cos De Baha Tranexamic Acid Niacinamide Serum', 120000, 'https://comax.uz/1035-thickbox_default/tranexamic-acid-niacinamide-serum.webp');
            break;
        case 'cream':
            productId = 101;
            addToCart(productId, 'Oqartiruvchi krem', 'Medicube AGE-R Glutathione Glow Capsule Cream', 127500, 'https://comax.uz/6556-thickbox_default/age-r-glutathione-glow-capsule-cream.webp');
            break;
        case 'perfume':
            productId = 102;
            addToCart(productId, 'MOSCHINO atir', 'Ertalabdan kechgacha doimiy hid', 250000, 'https://i.pinimg.com/736x/56/92/ea/5692eaa0f4ce0b8d4dfda469ee5a3e25.jpg');
            break;
    }
}

function addToCart(id, name, description, price, image) {
    // Agar featured mahsulot bo'lsa
    if (id >= 100) {
        const existingItem = cart.find(item => item.id === id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: id,
                name: name || 'Maxsus mahsulot',
                description: description || 'Premium mahsulot',
                price: price || 100000,
                image: image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
                quantity: 1
            });
        }
    } else {
        // Oddiy mahsulot bo'lsa
        const product = products.find(p => p.id === id);
        const existingItem = cart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
    }
    
    // LocalStorage ga saqlash
    localStorage.setItem('gulhida_cart', JSON.stringify(cart));
    
    // Savatni yangilash
    updateCart();
    
    // Xabar ko'rsatish
    showNotification('Mahsulot savatga qo\'shildi!');
}

// Savatni yangilash
function updateCart() {
    // Savat soni
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Savat elementlari
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Savatda hali mahsulot yo\'q. Mahsulotlarni qo\'shish uchun yuqoridagi ro\'yxatdan tanlang.</p>';
    } else {
        cartItemsContainer.innerHTML = '';
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.description}</p>
                    <div class="cart-item-price">${item.price.toLocaleString()} so'm × ${item.quantity}</div>
                </div>
                <div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> O'chirish
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }
    
    // Umumiy hisob
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 30000;
    const totalWithShipping = totalPrice + shipping;
    
    cartTotalCount.textContent = totalItems;
    cartTotalPrice.textContent = totalPrice.toLocaleString();
    cartTotalWithShipping.textContent = totalWithShipping.toLocaleString();
}

// Savatdan mahsulot o'chirish
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('gulhida_cart', JSON.stringify(cart));
    updateCart();
}

// Checkout funksiyasi
function checkout() {
    if (cart.length === 0) {
        alert('Iltimos, savatga kamida bitta mahsulot qo\'shing!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 30000;
    
    if (confirm(`Buyurtma summasi: ${totalPrice.toLocaleString()} so'm\nBuyurtmani tasdiqlaysizmi?`)) {
        alert('Buyurtmangiz qabul qilindi! Tez orada operator siz bilan bog\'lanadi.');
        cart = [];
        localStorage.removeItem('gulhida_cart');
        updateCart();
    }
}

// Xabar ko'rsatish
function showNotification(message) {
    // Xabar yaratish
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 3 sekunddan keyin o'chirish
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




// Savatga skroll qilish funksiyasi
function scrollToCart() {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });

}









// Auth funksiyalari
function showAuthTab(tab) {
    // Tab tugmalarini yangilash
    document.querySelectorAll('.auth-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.classList.add('active');
    
    // Formlarni ko'rsatish/yashirish
    if (tab === 'login') {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    } else {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    }
}

// Login funksiyasi
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Oddiy validatsiya
    if (!email || !password) {
        showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
        return;
    }
    
    // Bu yerda serverga so'rov yuboriladi
    // Demo uchun oddiy xabar
    showNotification('Muvaffaqiyatli kirildi!');
    
    // Formani tozalash
    this.reset();
    
    // Foydalanuvchi nomini yangilash (agar kerak bo'lsa)
    updateUserInfo(email);
});

// Ro'yxatdan o'tish funksiyasi
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validatsiya
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Parollar mos kelmadi!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Parol kamida 6 ta belgidan iborat bo\'lishi kerak!', 'error');
        return;
    }
    
    // Foydalanuvchi ma'lumotlarini saqlash (localStorage da)
    const userData = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        password: password // Real loyihada hash qilinishi kerak
    };
    
    localStorage.setItem('gulhida_user', JSON.stringify(userData));
    
    showNotification('Muvaffaqiyatli ro\'yxatdan o\'tdingiz! Endi kirishingiz mumkin.');
    
    // Login tabiga o'tish
    showAuthTab('login');
    document.getElementById('loginEmail').value = email;
});

// Foydalanuvchi ma'lumotlarini yangilash
function updateUserInfo(email) {
    const userData = JSON.parse(localStorage.getItem('gulhida_user'));
    
    if (userData) {
        // Navbar da foydalanuvchi nomini ko'rsatish
        const navLinks = document.querySelector('.nav-links');
        const authLink = navLinks.querySelector('a[href="#auth"]');
        
        if (authLink) {
            authLink.innerHTML = `<i class="fas fa-user"></i> ${userData.firstName}`;
        }
    }
}

// Checkout funksiyasini yangilash
function checkout() {
    if (cart.length === 0) {
        alert('Iltimos, savatga kamida bitta mahsulot qo\'shing!');
        return;
    }
    
    // Foydalanuvchi ro'yxatdan o'tganligini tekshirish
    const userData = JSON.parse(localStorage.getItem('gulhida_user'));
    
    if (!userData) {
        showNotification('Buyurtma berish uchun ro\'yxatdan o\'ting yoki kirish qiling!', 'error');
        document.getElementById('auth').scrollIntoView({ behavior: 'smooth' });
        showAuthTab('register');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 30000;
    
    // Buyurtma ma'lumotlari
    const orderDetails = {
        user: userData,
        items: cart,
        total: totalPrice,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    if (confirm(`Buyurtma summasi: ${totalPrice.toLocaleString()} so'm\nBuyurtmani tasdiqlaysizmi?`)) {
        // Buyurtmani localStorage ga saqlash
        const orders = JSON.parse(localStorage.getItem('gulhida_orders')) || [];
        orders.push(orderDetails);
        localStorage.setItem('gulhida_orders', JSON.stringify(orders));
        
        // Xabar
        alert('Buyurtmangiz qabul qilindi! Tez orada operator siz bilan bog\'lanadi.');
        
        // Savatni tozalash
        cart = [];
        localStorage.removeItem('gulhida_cart');
        updateCart();
    }
}

// Notification funksiyasini yangilash
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Rangni type ga qarab o'zgartirish
    if (type === 'error') {
        notification.style.background = '#ff4757';
    } else if (type === 'success') {
        notification.style.background = 'var(--primary)';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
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

// Dastlabki yuklashda foydalanuvchini tekshirish
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    
    // Foydalanuvchi ma'lumotlarini tekshirish
    const userData = JSON.parse(localStorage.getItem('gulhida_user'));
    if (userData) {
        updateUserInfo(userData.email);
    }
});




// Yangilangan notification funksiyasi
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Rangni type ga qarab o'zgartirish
    const bgColor = type === 'error' ? '#ff4757' : 'var(--primary)';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: fadeIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // 5 soniyadan keyin o'chirish
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 5000);
}




