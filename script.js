document.addEventListener('DOMContentLoaded', () => {
    // ================= MOBILE MENU TOGGLE =================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // ================= ACTIVE NAV ON SCROLL =================
    const sections = document.querySelectorAll('section[id], footer[id]');
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 130;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ================= SHOPPING CART SYSTEM =================
    let cart = [];

    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.getElementById('closeModal');
    const cartCount = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const toast = document.getElementById('toast');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        cartCount.textContent = totalQty;
        cartTotalPrice.textContent = `${totalAmount.toLocaleString()} บาท`;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">ยังไม่มีสินค้าในตะกร้า</p>';
            return;
        }

        cartItemsContainer.innerHTML = '';
        cart.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price.toLocaleString()} บาท / ชิ้น</span>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" data-action="decrease" data-index="${index}">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" data-action="increase" data-index="${index}">+</button>
                </div>
            `;
            cartItemsContainer.appendChild(row);
        });
    }

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const name = button.getAttribute('data-name');
            const price = parseInt(button.getAttribute('data-price'), 10);

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            updateCartUI();
            showToast(`เพิ่ม "${name}" ลงตะกร้าแล้ว`);
        });
    });

    cartItemsContainer.addEventListener('click', (e) => {
        if (!e.target.classList.contains('qty-btn')) return;
        const index = parseInt(e.target.getAttribute('data-index'), 10);
        const action = e.target.getAttribute('data-action');

        if (action === 'increase') {
            cart[index].qty += 1;
        } else if (action === 'decrease') {
            cart[index].qty -= 1;
            if (cart[index].qty <= 0) {
                cart.splice(index, 1);
            }
        }
        updateCartUI();
    });

    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('show');
    });

    closeModal.addEventListener('click', () => {
        cartModal.classList.remove('show');
    });

    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.classList.remove('show');
        }
    });

    clearCartBtn.addEventListener('click', () => {
        cart = [];
        updateCartUI();
        showToast('ล้างตะกร้าสินค้าเรียบร้อย');
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('กรุณาเลือกสินค้าก่อนยืนยันการสั่งซื้อ');
            return;
        }
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        alert(`ขอบคุณที่สั่งซื้อสินค้ากับ KLAAI!\nยอดชำระทั้งหมด: ${total.toLocaleString()} บาท\nทีมงานจะติดต่อกลับเพื่อยืนยันการจัดส่งโดยเร็วที่สุด`);
        cart = [];
        updateCartUI();
        cartModal.classList.remove('show');
    });
});