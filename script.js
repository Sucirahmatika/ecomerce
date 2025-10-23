// Data Produk
const products = [
    {
        id: 1,
        name: "Tas Kulit Elegan",
        price: 450000,
        image: "image/tas_kulit.jpeg"
    },
    {
        id: 2,
        name: "Tas Tote Modern",
        price: 320000,
        image:"image/tas_tote_modren.jpeg"
    },
    {
        id: 3,
        name: "Tas Ransel Stylish",
        price: 580000,
        image: "image/Yumi_Tas_Miniatur.webp"
    },
    {
        id: 4,
        name: "Tas Selempang Chic",
        price: 280000,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cdefs%3E%3ClinearGradient id='grad4' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23f39c12;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23d68910;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='%23fff8e1' width='400' height='400'/%3E%3Cellipse cx='200' cy='200' rx='100' ry='80' fill='url(%23grad4)' stroke='%23b8860b' stroke-width='3'/%3E%3Cpath d='M 130 150 Q 100 120 90 100 L 310 100 Q 300 120 270 150' fill='none' stroke='%23b8860b' stroke-width='4'/%3E%3Crect x='180' y='180' width='40' height='50' rx='3' fill='%23b8860b' opacity='0.4'/%3E%3Ccircle cx='200' cy='240' r='8' fill='%23ffd700'/%3E%3C/svg%3E"
    },
    {
        id: 5,
        name: "Tas Clutch Premium",
        price: 380000,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cdefs%3E%3ClinearGradient id='grad5' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%239b59b6;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%238e44ad;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='%23f4ecf7' width='400' height='400'/%3E%3Crect x='80' y='160' width='240' height='100' rx='15' fill='url(%23grad5)' stroke='%236c3483' stroke-width='3'/%3E%3Ccircle cx='200' cy='210' r='12' fill='%23ffd700' stroke='%236c3483' stroke-width='2'/%3E%3Crect x='150' y='190' width='100' height='40' rx='5' fill='%236c3483' opacity='0.3'/%3E%3C/svg%3E"
    },
    {
        id: 6,
        name: "Tas Hobo Casual",
        price: 420000,
        image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Cdefs%3E%3ClinearGradient id='grad6' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2316a085;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%230e6655;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='%23e8f8f5' width='400' height='400'/%3E%3Cpath d='M 120 140 Q 80 180 100 250 L 300 250 Q 320 180 280 140 Z' fill='url(%23grad6)' stroke='%23145a32' stroke-width='3'/%3E%3Cpath d='M 140 140 Q 140 100 200 90 Q 260 100 260 140' fill='none' stroke='%23145a32' stroke-width='4'/%3E%3Cellipse cx='200' cy='200' rx='60' ry='40' fill='%23145a32' opacity='0.3'/%3E%3C/svg%3E"
    }
];

// Keranjang Belanja
let cart = [];

// Format Rupiah
function formatRupiah(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

// Render Produk ke Halaman
function renderProducts() {
    const container = document.getElementById('products');
    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-price">${formatRupiah(p.price)}</div>
                <button class="add-to-cart" onclick="addToCart(${p.id})">
                    Tambah ke Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// Tambah Produk ke Keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    updateCartCount();
    alert(`${product.name} ditambahkan ke keranjang!`);
}

// Update Jumlah Item di Keranjang
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Hapus Produk dari Keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// Update Kuantitas Produk
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            renderCart();
        }
    }
    updateCartCount();
}

// Hitung Total Belanja
function calculateTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Render Keranjang Belanja
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const checkoutSection = document.getElementById('checkoutSection');

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><h3>Keranjang Anda Kosong</h3><p>Silakan tambahkan produk ke keranjang</p></div>';
        checkoutSection.innerHTML = '';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${formatRupiah(item.price)}</div>
            </div>
            <div class="quantity-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
        </div>
    `).join('');

    const subtotal = calculateTotal();
    const ongkir = 25000;
    const total = subtotal + ongkir;

    checkoutSection.innerHTML = `
        <div class="total-section">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${formatRupiah(subtotal)}</span>
            </div>
            <div class="total-row">
                <span>Ongkos Kirim:</span>
                <span>${formatRupiah(ongkir)}</span>
            </div>
            <div class="total-row grand-total">
                <span>Total Pembayaran:</span>
                <span>${formatRupiah(total)}</span>
            </div>
        </div>

        <h3>📋 Informasi Pembeli</h3>
        <form id="checkoutForm" onsubmit="processCheckout(event)">
            <div class="form-group">
                <label>Nama Lengkap:</label>
                <input type="text" id="nama" required placeholder="Masukkan nama lengkap">
            </div>
            <div class="form-group">
                <label>Nomor Telepon:</label>
                <input type="tel" id="telp" required placeholder="08xxxxxxxxxx">
            </div>
            <div class="form-group">
                <label>Email:</label>
                <input type="email" id="email" required placeholder="email@example.com">
            </div>
            <div class="form-group">
                <label>Alamat Lengkap:</label>
                <textarea id="alamat" required placeholder="Jalan, RT/RW, Kelurahan, Kecamatan"></textarea>
            </div>
            <div class="form-group">
                <label>Kota:</label>
                <input type="text" id="kota" required placeholder="Nama Kota">
            </div>
            <div class="form-group">
                <label>Kode Pos:</label>
                <input type="text" id="kodepos" required placeholder="12345">
            </div>
            <div class="form-group">
                <label>Metode Pembayaran:</label>
                <select id="payment" required>
                    <option value="">Pilih Metode Pembayaran</option>
                    <option value="Transfer Bank">Transfer Bank</option>
                    <option value="COD">Cash on Delivery (COD)</option>
                    <option value="E-Wallet">E-Wallet (GoPay/OVO/Dana)</option>
                    <option value="Kartu Kredit">Kartu Kredit</option>
                </select>
            </div>
            <button type="submit" class="checkout-btn">
                💳 Proses Pembayaran ${formatRupiah(total)}
            </button>
        </form>
    `;
}

// Proses Checkout
function processCheckout(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const telp = document.getElementById('telp').value;
    const email = document.getElementById('email').value;
    const alamat = document.getElementById('alamat').value;
    const kota = document.getElementById('kota').value;
    const kodepos = document.getElementById('kodepos').value;
    const payment = document.getElementById('payment').value;
    
    const subtotal = calculateTotal();
    const ongkir = 25000;
    const total = subtotal + ongkir;

    const orderSummary = `
        <div class="success-message">
            <h2>✅ Pesanan Berhasil!</h2>
            <p>Terima kasih atas pembelian Anda</p>
        </div>
        
        <h3>📦 Detail Pesanan</h3>
        ${cart.map(item => `
            <div style="padding: 10px; border-bottom: 1px solid #eee;">
                <strong>${item.name}</strong> - ${item.quantity}x ${formatRupiah(item.price)} = ${formatRupiah(item.price * item.quantity)}
            </div>
        `).join('')}
        
        <div class="total-section">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${formatRupiah(subtotal)}</span>
            </div>
            <div class="total-row">
                <span>Ongkos Kirim:</span>
                <span>${formatRupiah(ongkir)}</span>
            </div>
            <div class="total-row grand-total">
                <span>Total Pembayaran:</span>
                <span>${formatRupiah(total)}</span>
            </div>
        </div>

        <h3>👤 Informasi Pembeli</h3>
        <div style="background: #f8f9fa; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <p><strong>Nama:</strong> ${nama}</p>
            <p><strong>Telepon:</strong> ${telp}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Alamat:</strong> ${alamat}</p>
            <p><strong>Kota:</strong> ${kota}</p>
            <p><strong>Kode Pos:</strong> ${kodepos}</p>
            <p><strong>Metode Pembayaran:</strong> ${payment}</p>
        </div>

        <button class="checkout-btn" onclick="resetCart()">
            Kembali ke Toko
        </button>
    `;

    document.getElementById('cartItems').innerHTML = '';
    document.getElementById('checkoutSection').innerHTML = orderSummary;
}

// Reset Keranjang
function resetCart() {
    cart = [];
    updateCartCount();
    closeCart();
}

// Buka Modal Keranjang
function openCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

// Tutup Modal Keranjang
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Tutup Modal ketika klik di luar
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target == modal) {
        closeCart();
    }
}

// Jalankan saat halaman dimuat
renderProducts();