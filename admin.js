// Admin paroli (ishlab chiqish jarayoni uchun)
const ADMIN_PASSWORD = "admin123";
const ADMIN_USERNAME = "admin";

// DOM elementlari
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const adminLoginForm = document.getElementById('adminLoginForm');
const logoutBtn = document.getElementById('logoutBtn');
const navButtons = document.querySelectorAll('.admin-nav-btn');
const sections = document.querySelectorAll('.admin-section');
const addProductBtn = document.getElementById('addProductBtn');
const productModal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');
const cancelBtn = document.getElementById('cancelBtn');
const productForm = document.getElementById('productForm');
const productsTable = document.getElementById('productsTable');

// Mahsulotlar (localStorage dan yuklanadi)
let adminProducts = JSON.parse(localStorage.getItem('gulhida_products')) || [];

// Dastlabki yuklash
document.addEventListener('DOMContentLoaded', function() {
    // Admin login holatini tekshirish
    const isLoggedIn = localStorage.getItem('admin_logged_in');
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
    
    // Login formasi
    adminLoginForm.addEventListener('submit', handleLogin);
    
    // Chiqish
    logoutBtn.addEventListener('click', handleLogout);
    
    // Navigation tugmalari
    navButtons.forEach(btn => {
        if (btn.dataset.section) {
            btn.addEventListener('click', () => switchSection(btn.dataset.section));
        }
    });
    
    // Modal yopish
    closeModal.addEventListener('click', closeProductModal);
    cancelBtn.addEventListener('click', closeProductModal);
    
    // Mahsulot qo'shish tugmasi
    addProductBtn.addEventListener('click', openAddProductModal);
    
    // Mahsulot formasi
    productForm.addEventListener('submit', handleProductSubmit);
    
    // Tashqi modalni yopish
    window.addEventListener('click', function(event) {
        if (event.target === productModal) {
            closeProductModal();
        }
    });
    
    // Mahsulotlarni yuklash
    loadProducts();
    loadOrders();
    loadUsers();
});

// Login funksiyasi
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        localStorage.setItem('admin_logged_in', 'true');
        showAdminPanel();
        showNotification('Muvaffaqiyatli kirildi!', 'success');
    } else {
        showNotification('Noto\'g\'ri login yoki parol!', 'error');
    }
}

// Chiqish funksiyasi
function handleLogout() {
    localStorage.removeItem('admin_logged_in');
    showLoginForm();
    showNotification('Muvaffaqiyatli chiqildi!', 'success');
}

// Admin panelni ko'rsatish
function showAdminPanel() {
    adminLogin.style.display = 'none';
    adminPanel.style.display = 'block';
}

// Login formasini ko'rsatish
function showLoginForm() {
    adminLogin.style.display = 'flex';
    adminPanel.style.display = 'none';
    adminLoginForm.reset();
}

// Section almashtirish
function switchSection(sectionId) {
    // Navigation tugmalarini yangilash
    navButtons.forEach(btn => {
        if (btn.dataset.section === sectionId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Sectionlarni yangilash
    sections.forEach(section => {
        if (section.id === `${sectionId}Section`) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
}

// Mahsulotlarni yuklash
function loadProducts() {
    // Agar localStorage da mahsulotlar yo'q bo'lsa, dastlabki mahsulotlarni yuklash
    if (adminProducts.length === 0) {
        // Asosiy script.js dan mahsulotlarni olish
        const mainProducts = JSON.parse(localStorage.getItem('gulhida_main_products'));
        if (mainProducts) {
            adminProducts = mainProducts;
        } else {
            // Demo mahsulotlar
            adminProducts = [
                { 
                    id: 1, 
                    name: "Yuz kremi", 
                    description: "Terini nam va yumshoq qiladi", 
                    price: 75000, 
                    category: "yuz", 
                    image: "https://images.uzum.uz/crglous2gps3jqbg5br0/original.jpg",
                    featured: false 
                },
                { 
                    id: 2, 
                    name: "Lab bo'yog'i", 
                    description: "Uzoq muddatli", 
                    price: 45000, 
                    category: "lab", 
                    image: "https://i.pinimg.com/736x/0e/3e/82/0e3e82abe4deb3bc828cb5f2ceda3bea.jpg",
                    featured: false 
                }
            ];
        }
        localStorage.setItem('gulhida_products', JSON.stringify(adminProducts));
    }
    
    // Jadvalni to'ldirish
    productsTable.innerHTML = '';
    
    adminProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td class="product-image-cell">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price.toLocaleString()} so'm</td>
            <td>${getCategoryName(product.category)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-action btn-edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i> Tahrirlash
                    </button>
                    <button class="btn-action btn-delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i> O'chirish
                    </button>
                </div>
            </td>
        `;
        productsTable.appendChild(row);
    });
}

// Kategoriya nomini olish
function getCategoryName(category) {
    const categories = {
        'yuz': 'Yuz uchun',
        'lab': 'Lab bo\'yoglari',
        'koz': 'Ko\'z uchun',
        'soch': 'Soch uchun',
        'nabor': 'Nabor',
        'atir': 'Atir'
    };
    return categories[category] || category;
}

// Yangi mahsulot qo'shish modalini ochish
function openAddProductModal() {
    document.getElementById('modalTitle').textContent = 'Yangi mahsulot qo\'shish';
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    productModal.style.display = 'block';
}

// Mahsulot tahrirlash
function editProduct(id) {
    const product = adminProducts.find(p => p.id === id);
    if (product) {
        document.getElementById('modalTitle').textContent = 'Mahsulotni tahrirlash';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productImage').value = product.image;
        document.getElementById('productFeatured').checked = product.featured || false;
        
        productModal.style.display = 'block';
    }
}

// Mahsulot formasi
function handleProductSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const description = document.getElementById('productDescription').value;
    const price = parseInt(document.getElementById('productPrice').value);
    const category = document.getElementById('productCategory').value;
    const image = document.getElementById('productImage').value;
    const featured = document.getElementById('productFeatured').checked;
    
    if (!name || !description || !price || !category || !image) {
        showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
        return;
    }
    
    if (id) {
        // Tahrirlash
        const index = adminProducts.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            adminProducts[index] = {
                ...adminProducts[index],
                name,
                description,
                price,
                category,
                image,
                featured
            };
        }
    } else {
        // Yangi mahsulot qo'shish
        const newId = adminProducts.length > 0 
            ? Math.max(...adminProducts.map(p => p.id)) + 1 
            : 1;
        
        const newProduct = {
            id: newId,
            name,
            description,
            price,
            category,
            image,
            featured,
            date: new Date().toISOString()
        };
        
        adminProducts.push(newProduct);
    }
    
    // Saqlash
    localStorage.setItem('gulhida_products', JSON.stringify(adminProducts));
    
    // Asosiy sahifaga ham yangilash
    updateMainProducts();
    
    // Yangilash
    loadProducts();
    closeProductModal();
    
    showNotification(`Mahsulot ${id ? 'tahrirlandi' : 'qo\'shildi'}!`, 'success');
}

// Asosiy sahifa mahsulotlarini yangilash
function updateMainProducts() {
    // Barcha mahsulotlarni asosiy sahifaga yuborish
    localStorage.setItem('gulhida_main_products', JSON.stringify(adminProducts));
}

// Mahsulot o'chirish
function deleteProduct(id) {
    if (confirm('Bu mahsulotni o\'chirishni istaysizmi?')) {
        adminProducts = adminProducts.filter(p => p.id !== id);
        localStorage.setItem('gulhida_products', JSON.stringify(adminProducts));
        updateMainProducts();
        loadProducts();
        showNotification('Mahsulot o\'chirildi!', 'success');
    }
}

// Modalni yopish
function closeProductModal() {
    productModal.style.display = 'none';
    productForm.reset();
}

// Buyurtmalarni yuklash
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('gulhida_orders')) || [];
    const ordersTable = document.getElementById('ordersTable');
    
    ordersTable.innerHTML = '';
    
    if (orders.length === 0) {
        ordersTable.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-shopping-bag fa-2x text-muted mb-2"></i>
                    <p>Hozircha buyurtmalar yo'q</p>
                </td>
            </tr>
        `;
        return;
    }
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        const productCount = order.items ? order.items.reduce((sum, item) => sum + item.quantity, 0) : 0;
        
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.user ? order.user.firstName + ' ' + order.user.lastName : 'Noma\'lum'}</td>
            <td>${productCount} ta mahsulot</td>
            <td>${order.total ? order.total.toLocaleString() : '0'} so'm</td>
            <td>
                <span class="status-badge status-${order.status || 'new'}">
                    ${order.status || 'Yangi'}
                </span>
            </td>
            <td>${new Date(order.date).toLocaleDateString('uz-UZ')}</td>
            <td>
                <button class="btn-action btn-edit" onclick="viewOrder(${order.id})">
                    <i class="fas fa-eye"></i> Ko'rish
                </button>
            </td>
        `;
        ordersTable.appendChild(row);
    });
}

// Foydalanuvchilarni yuklash
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('gulhida_users')) || [];
    const usersTable = document.getElementById('usersTable');
    
    usersTable.innerHTML = '';
    
    if (users.length === 0) {
        usersTable.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4">
                    <i class="fas fa-users fa-2x text-muted mb-2"></i>
                    <p>Hozircha ro'yxatdan o'tgan foydalanuvchilar yo'q</p>
                </td>
            </tr>
        `;
        return;
    }
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${new Date(user.registrationDate || Date.now()).toLocaleDateString('uz-UZ')}</td>
            <td>${user.orderCount || 0} ta</td>
        `;
        usersTable.appendChild(row);
    });
}

// Xabar ko'rsatish
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    const bgColor = type === 'error' ? '#ff4757' : '#8A2BE2';
    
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
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Buyurtmani ko'rish
function viewOrder(orderId) {
    const orders = JSON.parse(localStorage.getItem('gulhida_orders')) || [];
    const order = orders.find(o => o.id === orderId);
    
    if (order) {
        let details = `Buyurtma #${order.id}\n`;
        details += `Foydalanuvchi: ${order.user.firstName} ${order.user.lastName}\n`;
        details += `Telefon: ${order.user.phone}\n`;
        details += `Email: ${order.user.email}\n`;
        details += `Sana: ${order.date}\n`;
        details += `Holati: ${order.status || 'Yangi'}\n\n`;
        details += `Mahsulotlar:\n`;
        
        order.items.forEach(item => {
            details += `- ${item.name} (${item.quantity} ta) - ${item.price.toLocaleString()} so'm\n`;
        });
        
        details += `\nJami: ${order.total ? order.total.toLocaleString() : '0'} so'm`;
        
        alert(details);
    }
}

// CSS animation qo'shish
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
`;
document.head.appendChild(style);


















