const products = [

    {
        name: "Tomat",
        category: "sayur",
        tag: "Sayuran",
        description: "Segar • 500g",
        price: "Rp 12.000",
        image:
        "https://images.unsplash.com/photo-1546470427-e5ac89cd0b72?auto=format&fit=crop&w=600&q=85"
    },

    {
        name: "Daging Sapi",
        category: "protein",
        tag: "Protein",
        description: "Premium • 500g",
        price: "Rp 68.000",
        image:
        "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=85"
    },

    {
        name: "Alpukat",
        category: "buah",
        tag: "Buah",
        description: "Matang • 2 pcs",
        price: "Rp 24.000",
        image:
        "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=85"
    },

    {
        name: "Cabai Merah",
        category: "bumbu",
        tag: "Bumbu",
        description: "Pedas • 250g",
        price: "Rp 15.000",
        image:
        "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=600&q=85"
    },

    {
        name: "Brokoli",
        category: "sayur",
        tag: "Sayuran",
        description: "Segar • 1 bonggol",
        price: "Rp 18.000",
        image:
        "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=85"
    },

    {
        name: "Telur",
        category: "protein",
        tag: "Protein",
        description: "Ayam • 10 pcs",
        price: "Rp 22.000",
        image:
        "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=85"
    }

];


const productGrid =
    document.getElementById(
        "productGrid"
    );


const searchInput =
    document.getElementById(
        "searchInput"
    );


let activeCategory = "all";


/* =========================
   RENDER PRODUCTS
========================= */

function renderProducts() {

    const keyword =
        searchInput.value
        .toLowerCase()
        .trim();


    const filteredProducts =
        products.filter(product => {

            const categoryMatch =
                activeCategory === "all" ||
                product.category === activeCategory;


            const searchMatch =
                `${product.name}
                ${product.tag}
                ${product.description}`
                .toLowerCase()
                .includes(keyword);


            return (
                categoryMatch &&
                searchMatch
            );

        });


    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `

            <div
                style="
                    grid-column:1/-1;
                    text-align:center;
                    padding:40px 10px;
                    color:#92958d;
                "
            >

                Bahan tidak ditemukan.

            </div>

        `;

        return;

    }


    productGrid.innerHTML =
        filteredProducts
        .map(product => `

            <article class="product">

                <button
                    class="product-favorite"
                >

                    <i data-lucide="heart"></i>

                </button>


                <span class="product-tag">

                    ${product.tag}

                </span>


                <h3>

                    ${product.name}

                </h3>


                <p class="product-description">

                    ${product.description}

                </p>


                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="product-bottom">

                    <span class="price">

                        ${product.price}

                    </span>


                    <span class="stock">

                        Tersedia

                    </span>

                </div>

                <div class="product-actions">
                    <span class="product-quantity">qty: <span>1</span></span>
                    <button type="button" class="product-add" data-product="${product.name}">Tambah</button>
                </div>

            </article>

        `)
        .join("");


    lucide.createIcons();

}

let cart = [];
let selectedPayment = 'e-wallet';

const cartCount = document.getElementById('cartCount');
const cartPanel = document.getElementById('cartPanel');
const cartItemsContainer = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const paymentOptions = document.getElementById('paymentOptions');
const checkoutButton = document.getElementById('checkoutButton');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const paymentPanel = document.getElementById('paymentPanel');
const paymentTotalEl = document.getElementById('paymentTotal');
const paymentConfirmButton = document.getElementById('paymentConfirmButton');
const closePaymentBtn = document.getElementById('closePaymentBtn');
const backToCartBtn = document.getElementById('backToCartBtn');

function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    if (!cartItemsContainer) return;

    if (totalItems === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang kosong. Pilih bahan untuk mulai belanja.</p>';
        checkoutButton.disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <small>${item.qty} x ${formatCurrency(item.price)}</small>
                </div>
                <button type="button" class="cart-item-remove" data-product="${item.name}">Hapus</button>
            </div>
        `).join('');
        checkoutButton.disabled = false;
    }

    if (cartTotalEl) {
        cartTotalEl.textContent = formatCurrency(totalPrice);
    }
}

function setPaymentMethod(method) {
    selectedPayment = method;
    if (!paymentOptions) return;

    paymentOptions.querySelectorAll('.payment-option').forEach(button => {
        button.classList.toggle('active', button.dataset.payment === method);
    });
}

function addToCart(productName) {
    const product = products.find(item => item.name === productName);
    if (!product) return;

    const price = Number(product.price.replace(/[^\d]/g, ''));
    const existing = cart.find(item => item.name === productName);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: product.name, price, qty: 1 });
    }

    updateCart();
}

function removeFromCart(productName) {
    cart = cart.filter(item => item.name !== productName);
    updateCart();
}

if (productGrid) {
    productGrid.addEventListener('click', event => {
        const button = event.target.closest('.product-add');
        if (!button) return;
        addToCart(button.dataset.product);
    });
}

if (openCartBtn) {
    openCartBtn.addEventListener('click', () => {
        if (cartPanel) cartPanel.classList.add('active');
    });
}

if (closeCartBtn) {
    closeCartBtn.addEventListener('click', () => {
        if (cartPanel) cartPanel.classList.remove('active');
    });
}

if (paymentOptions) {
    paymentOptions.addEventListener('click', event => {
        const button = event.target.closest('.payment-option');
        if (!button) return;
        setPaymentMethod(button.dataset.payment);
    });
}

if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', event => {
        const remove = event.target.closest('.cart-item-remove');
        if (!remove) return;
        removeFromCart(remove.dataset.product);
    });
}

function openPaymentPanel() {
    if (!paymentPanel) return;
    if (!paymentTotalEl) return;

    const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    paymentTotalEl.textContent = formatCurrency(totalPrice);
    paymentPanel.classList.add('active');
}

function closePaymentPanel() {
    if (!paymentPanel) return;
    paymentPanel.classList.remove('active');
}

if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Keranjang kosong. Tambahkan bahan dulu.');
            return;
        }

        if (cartPanel) cartPanel.classList.remove('active');
        openPaymentPanel();
    });
}

if (closePaymentBtn) {
    closePaymentBtn.addEventListener('click', () => {
        closePaymentPanel();
    });
}

if (backToCartBtn) {
    backToCartBtn.addEventListener('click', () => {
        closePaymentPanel();
        if (cartPanel) cartPanel.classList.add('active');
    });
}

if (paymentConfirmButton) {
    paymentConfirmButton.addEventListener('click', () => {
        const checkoutTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
        const methodLabel = {
            'e-wallet': 'E-Wallet',
            'qris': 'QRIS',
            'm-bankin': 'M-Bangkin',
            'cash': 'Cash (bayar saat tiba)'
        }[selectedPayment] || 'Metode lain';

        alert(`Pembayaran berhasil!\nTotal: ${formatCurrency(checkoutTotal)}\nMetode: ${methodLabel}`);
        cart = [];
        updateCart();
        closePaymentPanel();
    });
}

setPaymentMethod(selectedPayment);


/* =========================
   CATEGORY FILTER
========================= */

document
    .querySelectorAll(".category")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".category"
                    )
                    .forEach(item => {

                        item.classList
                            .remove("active");

                    });


                button.classList
                    .add("active");


                activeCategory =
                    button.dataset.category;


                renderProducts();

            }
        );

    });


/* =========================
   SEARCH
========================= */

searchInput.addEventListener(
    "input",
    renderProducts
);


/* =========================
   FAVORITE
========================= */

document.addEventListener(
    "click",
    event => {

        const favorite =
            event.target.closest(
                ".product-favorite"
            );


        if (!favorite) return;


        const icon =
            favorite.querySelector(
                "svg"
            );


        if (
            favorite.classList
                .contains("liked")
        ) {

            favorite.classList
                .remove("liked");

        } else {

            favorite.classList
                .add("liked");

        }

    }
);


/* =========================
   NAVIGATION
========================= */

const loginView = document.getElementById("loginView");
const customerView = document.getElementById("homeView");
const stockView = document.getElementById("stockView");
const resepView = document.getElementById("resepView");
const profilView = document.getElementById("profilView");
const supplierView = document.getElementById("supplierView");
const driverView = document.getElementById("driverView");
const communityView = document.getElementById("communityView");

const viewPanels = {
    login: loginView,
    "customer-home": customerView,
    "customer-stock": stockView,
    "customer-resep": resepView,
    "customer-profil": profilView,
    supplier: supplierView,
    "supplier-profil": profilView,
    driver: driverView,
    "driver-profil": profilView,
    community: communityView
};

// runtime user state
let currentUser = null;
let currentRole = null;
let previousRole = null;

function activateRole(role) {

    Object.values(viewPanels).forEach(panel => {
        if (panel) panel.classList.remove("active");
    });

    if (viewPanels[role]) {
        viewPanels[role].classList.add("active");
    }

    if (cartPanel) {
        cartPanel.classList.remove("active");
    }

}

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        const username = document.getElementById("usernameInput")?.value?.toLowerCase().trim();
        const password = document.getElementById("passwordInput")?.value?.trim();

        if (!username || !password) {
            return;
        }

        // simple demo auth: password must be '123'
        if (password !== '123') {
            alert('Password salah (gunakan "123" untuk demo).');
            return;
        }

        // set current user & role
        currentUser = username;
        if (username === "supplier") {
            currentRole = 'supplier';
        } else if (username === "driver") {
            currentRole = 'driver';
        } else {
            currentRole = 'customer';
        }

        // activate role dashboard
        activateRole(currentRole === 'customer' ? 'customer-home' : currentRole);

    });

}

activateRole("login");


/* =========================
   INITIALIZE
========================= */

renderProducts();

// ================
// PROFILE HANDLERS
// ================

function openProfile() {
    if (!currentUser) {
        alert('Silakan login terlebih dahulu.');
        return;
    }

    // remember previous role to go back
    previousRole = currentRole || 'customer';

    const profileViewKey = currentRole === 'customer'
        ? 'customer-profil'
        : `${currentRole}-profil`;
    activateRole(profileViewKey);

    // populate profile fields
    const displayName = document.getElementById('profileDisplayName');
    const profileName = document.getElementById('profileName');
    const profileRoleEl = document.getElementById('profileRole');
    const profileAvatar = document.getElementById('profileAvatar');
    const profileExtra = document.getElementById('profileExtra');

    if (profileName) profileName.textContent = currentUser;
    if (profileAvatar) profileAvatar.textContent = currentUser ? currentUser.charAt(0).toUpperCase() : 'U';
    if (displayName) displayName.textContent = currentUser;
    if (profileRoleEl) profileRoleEl.textContent = 'Role: ' + (currentRole === 'supplier' ? 'Supplier' : currentRole === 'driver' ? 'Driver' : 'Pembeli');
    if (profileExtra) profileExtra.textContent = 'Anda masuk sebagai ' + (currentRole === 'supplier' ? 'Supplier' : currentRole === 'driver' ? 'Driver' : 'Pembeli') + '.';
}

function closeProfile() {
    // return to previous role view
    if (previousRole === 'customer') {
        activateRole('customer-home');
    } else if (previousRole) {
        activateRole(previousRole);
    } else {
        activateRole('customer-home');
    }
}

// wire profile open buttons
const openProfileBtnCustomer = document.getElementById('openProfileBtnCustomer');
const openProfileBtnSupplier = document.getElementById('openProfileBtnSupplier');
const openProfileBtnDriver = document.getElementById('openProfileBtnDriver');
const openCommunityBtnCustomer = document.getElementById('openCommunityBtnCustomer');
const openCommunityBtnSupplier = document.getElementById('openCommunityBtnSupplier');
const openCommunityBtnDriver = document.getElementById('openCommunityBtnDriver');
const communityTabs = document.getElementById('communityTabs');
const communityMessages = document.getElementById('communityMessages');
const communityInput = document.getElementById('communityInput');
const communityImageInput = document.getElementById('communityImageInput');
const communityImagePreview = document.getElementById('communityImagePreview');
const communitySendButton = document.getElementById('communitySendButton');
const communityBackButton = document.getElementById('communityBackButton');

if (openProfileBtnCustomer) openProfileBtnCustomer.addEventListener('click', openProfile);
if (openProfileBtnSupplier) openProfileBtnSupplier.addEventListener('click', openProfile);
if (openProfileBtnDriver) openProfileBtnDriver.addEventListener('click', openProfile);
if (openCommunityBtnCustomer) openCommunityBtnCustomer.addEventListener('click', openCommunity);
if (openCommunityBtnSupplier) openCommunityBtnSupplier.addEventListener('click', openCommunity);
if (openCommunityBtnDriver) openCommunityBtnDriver.addEventListener('click', openCommunity);

// profile back and logout inside profile view
const profileBackButton = document.getElementById('profileBackButton');
const profileLogoutButton = document.getElementById('profileLogoutButton');

if (profileBackButton) profileBackButton.addEventListener('click', () => {
    closeProfile();
});

if (profileLogoutButton) profileLogoutButton.addEventListener('click', () => {
    // clear user and return to login
    currentUser = null;
    currentRole = null;
    previousRole = null;
    const u = document.getElementById('usernameInput');
    const p = document.getElementById('passwordInput');
    if (u) u.value = '';
    if (p) p.value = '';
    activateRole('login');
});

const communityData = {
    global: [
        { user: 'Megumi', role: 'Pembeli', message: 'Siapa punya resep tumis brokoli yang cepat dan enak?', time: '10:12' },
        { user: 'Budi', role: 'Driver', message: 'Kalau pesan banyak sayur, saya sarankan pilih waktu pagi agar tetap segar.', time: '10:18' }
    ],
    customer: [
        { user: 'Rina', role: 'Pembeli', message: 'Ada yang rekomendasi bumbu rendang ala rumahan?', time: '09:50' }
    ],
    supplier: [
        { user: 'Nina', role: 'Supplier', message: 'Saya siap restock cabai merah esok pagi.', time: '09:22' }
    ],
    driver: [
        { user: 'Deni', role: 'Driver', message: 'Jadwal antar penuh hari ini, tapi masih ada slot 2-4 sore.', time: '09:35' }
    ]
};

let activeCommunityTab = 'global';

function openCommunity() {
    if (!currentUser) {
        alert('Silakan login terlebih dahulu.');
        return;
    }
    previousRole = currentRole || 'customer';
    activateRole('community');
    setCommunityTab(activeCommunityTab);
}

function setCommunityTab(tab) {
    activeCommunityTab = tab;
    if (!communityTabs) return;

    communityTabs.querySelectorAll('.community-tab').forEach(button => {
        button.classList.toggle('active', button.dataset.community === tab);
    });

    renderCommunityMessages();
}

function renderCommunityMessages() {
    if (!communityMessages) return;

    const messages = communityData[activeCommunityTab] || [];
    communityMessages.innerHTML = messages.map(item => `
        <div class="community-message ${item.user === currentUser ? 'self' : ''}">
            <div class="message-author">
                <strong>${item.user}</strong>
                <span class="message-badge">${item.role}</span>
            </div>
            <p class="message-text">${item.message}</p>
            ${item.image ? `
            <div class="community-message-image">
                <img src="${item.image}" alt="Foto bahan komunitas">
            </div>
            ` : ''}
            <div class="message-meta">${item.time}</div>
        </div>
    `).join('');
    communityMessages.scrollTop = communityMessages.scrollHeight;
}

if (communityTabs) {
    communityTabs.addEventListener('click', event => {
        const button = event.target.closest('.community-tab');
        if (!button) return;
        setCommunityTab(button.dataset.community);
    });
}

if (communityImageInput) {
    communityImageInput.addEventListener('change', event => {
        const file = event.target.files?.[0];
        if (!file) {
            if (communityImagePreview) communityImagePreview.innerHTML = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = () => {
            if (!communityImagePreview) return;
            communityImagePreview.innerHTML = `<img src="${reader.result}" alt="Preview gambar komunitas">`;
            communityImagePreview.dataset.image = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

if (communitySendButton) {
    communitySendButton.addEventListener('click', () => {
        const message = communityInput?.value.trim();
        const image = communityImagePreview?.dataset?.image || null;

        if (!message && !image) {
            return;
        }

        const roleLabel = currentRole === 'supplier' ? 'Supplier' : currentRole === 'driver' ? 'Driver' : 'Pembeli';
        const now = new Date();
        const timeLabel = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

        communityData[activeCommunityTab].push({
            user: currentUser || 'Guest',
            role: roleLabel,
            message: message || '(gambar)',
            image,
            time: timeLabel
        });

        if (communityInput) communityInput.value = '';
        if (communityImageInput) communityImageInput.value = '';
        if (communityImagePreview) communityImagePreview.innerHTML = '';
        renderCommunityMessages();
    });
}

if (communityInput) {
    communityInput.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            event.preventDefault();
            communitySendButton?.click();
        }
    });
}

if (communityBackButton) {
    communityBackButton.addEventListener('click', () => {
        if (previousRole === 'customer') {
            activateRole('customer-home');
        } else if (previousRole) {
            activateRole(previousRole);
        } else {
            activateRole('customer-home');
        }
    });
}

lucide.createIcons();