// Application State & Multi-Module Synchronizer
let currentSlide = 0;
let currentUser = {
  role: 'customer',
  phone: '9829012345',
  isAdminAuthenticated: false
};

// Admin Master Credentials State (Spec: roy60765@gmail.com / 7817093487 / roy60765)
let adminCredentials = {
  email: 'roy60765@gmail.com',
  phone: '7817093487',
  password: 'roy60765'
};

// Products Catalog State
let productsCatalog = [
  {
    id: 'PROD-1',
    title: 'Premium Cotton Rajai Silai',
    description: 'Custom Heavy Winter Quilt Hand Stitching by Expert Karigars with Doorstep Pickup',
    singlePrice: 200,
    doublePrice: 300,
    urgentExtraPrice: 99,
    hasUrgentOption: true,
    images: ['img/stitch_1.jpg', 'img/stitch_2.jpg', 'img/stitch_3.jpg', 'img/stitch_4.jpg']
  },
  {
    id: 'PROD-2',
    title: 'Luxurious Velvet Rajai Silai',
    description: 'Plush Heavy Velvet Quilt Threadwork for Ultra Warmth & Elegance',
    singlePrice: 350,
    doublePrice: 500,
    urgentExtraPrice: 150,
    hasUrgentOption: true,
    images: ['img/stitch_2.jpg', 'img/stitch_3.jpg', 'img/stitch_1.jpg', 'img/stitch_4.jpg']
  },
  {
    id: 'PROD-3',
    title: 'Royal Silk Cover & Stitching',
    description: 'Premium Traditional Silk Quilt Cover Tailoring & Heavy Cotton Filling',
    singlePrice: 450,
    doublePrice: 650,
    urgentExtraPrice: 200,
    hasUrgentOption: true,
    images: ['img/stitch_3.jpg', 'img/stitch_4.jpg', 'img/stitch_1.jpg', 'img/stitch_2.jpg']
  }
];

let activeProduct = productsCatalog[0];

let selectedVariant = {
  type: 'double',
  price: 300,
  label: 'Double',
  name: 'Double Bed (₹300)'
};

let quantity = 1;
let cartCount = 0;

// Karigars Roster
let karigarsList = [
  { id: 'KAR-101', name: 'Ramcharan Sharma', phone: '9829011111', speciality: 'Double & Silk Rajai', assignedOrders: 2 },
  { id: 'KAR-102', name: 'Mohan Lal Verma', phone: '9829022222', speciality: 'Single & Express Silai', assignedOrders: 1 },
  { id: 'KAR-103', name: 'Sohan Craftsman', phone: '9829033333', speciality: 'Heavy Velvet Quilting', assignedOrders: 0 }
];

// Order Database State
let ordersList = [
  {
    id: '#1003',
    serviceName: 'Premium Cotton Rajai Silai',
    typeLabel: 'Double',
    typeClass: 'badge-double',
    quantity: 1,
    unitPrice: 300,
    totalPrice: 300,
    karigarPayout: 220,
    customerName: 'Priya Sharma',
    phone: '9876543210',
    address: 'Flat 302, Vaishali Nagar, Jaipur',
    time: '10 mins ago',
    paymentMethod: 'UPI / Cash on Delivery',
    status: 'completed',
    paymentApproved: false
  },
  {
    id: '#1002',
    serviceName: 'Luxurious Velvet Rajai Silai',
    typeLabel: 'Single',
    typeClass: 'badge-single',
    quantity: 2,
    unitPrice: 350,
    totalPrice: 700,
    karigarPayout: 500,
    customerName: 'Vikram Singh',
    phone: '9829098765',
    address: 'Bapu Nagar, Jaipur',
    time: '2 hours ago',
    paymentMethod: 'UPI',
    status: 'completed',
    paymentApproved: true
  }
];

// Browser Notification Trigger
const triggerAdminNotification = (title, body) => {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, { body });
  } else {
    console.log(`[Notification Alert] ${title}: ${body}`);
  }
};

function requestNotificationPermission() {
  if ("Notification" in window) {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        alert("🔔 Desktop Push Notifications Enabled!");
        triggerAdminNotification("Notifications Enabled", "Aapko naye orders aur karigar updates ki Alerts milti rahengi.");
      }
    });
  }
}

// 1. DEDICATED ADMIN AUTHENTICATION & LOGIN SCREEN
function handleDedicatedAdminLogin(e) {
  e.preventDefault();

  const email = document.getElementById('dedicatedAdminEmail').value.trim();
  const pass = document.getElementById('dedicatedAdminPassword').value.trim();
  const errAlert = document.getElementById('adminLoginError');

  if (email === adminCredentials.email && pass === adminCredentials.password) {
    currentUser.isAdminAuthenticated = true;
    currentUser.role = 'admin';

    errAlert.style.display = 'none';
    document.getElementById('adminLoginScreen').style.display = 'none';
    document.getElementById('adminDashboardContainer').style.display = 'block';
    
    // Clean display without email address as requested
    document.getElementById('currentRoleLabel').textContent = 'Role: Admin';

    triggerAdminNotification("Admin Logged In", "Admin dashboard unlocked.");
    alert("🔓 Direct Access Granted! Welcome to Admin Dashboard.");
  } else {
    errAlert.style.display = 'flex';
  }
}

function handleAdminLogout() {
  currentUser.isAdminAuthenticated = false;
  currentUser.role = 'customer';

  document.getElementById('adminDashboardContainer').style.display = 'none';
  document.getElementById('adminLoginScreen').style.display = 'flex';
  document.getElementById('currentRoleLabel').textContent = 'Role: Guest / Customer';
  document.getElementById('adminLoginError').style.display = 'none';

  alert("🔒 Admin Logged Out. Dashboard is now locked.");
}

// 2. ADMIN PROFILE & SECURITY SETTINGS (EDIT CREDENTIALS)
function updateAdminCredentials(e) {
  e.preventDefault();

  const newEmail = document.getElementById('adminCredEmail').value.trim();
  const newPhone = document.getElementById('adminCredPhone').value.trim();
  const currPass = document.getElementById('adminCredCurrentPass').value.trim();
  const newPass = document.getElementById('adminCredNewPass').value.trim();
  const confirmPass = document.getElementById('adminCredConfirmPass').value.trim();

  if (currPass !== adminCredentials.password) {
    alert("Current Password matches nahi kar raha! Please enter correct current password.");
    return;
  }

  if (newPass && newPass !== confirmPass) {
    alert("New Password and Confirm Password match nahi kar rahe!");
    return;
  }

  // Update Credentials Immediately for Future Logins
  adminCredentials.email = newEmail;
  adminCredentials.phone = newPhone;
  if (newPass) adminCredentials.password = newPass;

  document.getElementById('dedicatedAdminEmail').value = newEmail;
  document.getElementById('dedicatedAdminPassword').value = adminCredentials.password;
  document.getElementById('adminCredCurrentPass').value = '';
  document.getElementById('adminCredNewPass').value = '';
  document.getElementById('adminCredConfirmPass').value = '';

  alert("✅ Save Successful! Credentials updated immediately for future logins.");
  triggerAdminNotification("Security Alert", "Admin Email & Password updated.");
}

// 3. CUSTOMER ALL-IN-ONE APP PAGE & CATALOG
function renderProductCatalogBar() {
  const bar = document.getElementById('productCatalogBar');
  if (!bar) return;

  bar.innerHTML = productsCatalog.map(p => `
    <button class="catalog-pill ${p.id === activeProduct.id ? 'active' : ''}" onclick="switchProductCatalog('${p.id}')">
      ${p.title}
    </button>
  `).join('');
}

function switchProductCatalog(productId) {
  const found = productsCatalog.find(p => p.id === productId);
  if (found) {
    activeProduct = found;
    renderProductCatalogBar();

    document.getElementById('customerServiceTitle').textContent = activeProduct.title;
    document.getElementById('customerServiceDesc').textContent = activeProduct.description;

    document.getElementById('carImg1').src = activeProduct.images[0];
    document.getElementById('carImg2').src = activeProduct.images[1];
    document.getElementById('carImg3').src = activeProduct.images[2];
    document.getElementById('carImg4').src = activeProduct.images[3];

    document.getElementById('thumbImg1').src = activeProduct.images[0];
    document.getElementById('thumbImg2').src = activeProduct.images[1];
    document.getElementById('thumbImg3').src = activeProduct.images[2];
    document.getElementById('thumbImg4').src = activeProduct.images[3];

    const singleP = activeProduct.singlePrice;
    const doubleP = activeProduct.doublePrice;
    const urgentP = activeProduct.singlePrice + activeProduct.urgentExtraPrice;

    document.getElementById('priceTagSingle').textContent = `₹${singleP}`;
    document.getElementById('priceTagDouble').textContent = `₹${doubleP}`;
    document.getElementById('priceTagUrgent').textContent = `₹${urgentP}`;

    selectVariant('double', doubleP, `Double Bed (₹${doubleP})`);
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  renderProductCatalogBar();
  renderKarigarOrders('all');
  renderKarigarEarnings();
  renderKarigarManagement();
  renderAdminApprovalTable();
  renderAdminProductsList();
  updateTotalCalc();

  setInterval(() => {
    moveSlide(1);
  }, 5000);
});

// View Swapper
function switchView(viewName) {
  document.querySelectorAll('.view-panel').forEach(panel => panel.classList.remove('active'));
  document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));

  document.getElementById(`view-${viewName}`).classList.add('active');
  document.getElementById(`tab-${viewName}`).classList.add('active');
}

// Admin Sub Tabs Swapper
function switchAdminTab(tabName) {
  document.querySelectorAll('.admin-tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(`admin-tab-${tabName}`).classList.add('active');
  event.target.classList.add('active');
}

// Carousel Controls
function moveSlide(direction) {
  const slidesCount = 4;
  currentSlide = (currentSlide + direction + slidesCount) % slidesCount;
  updateCarousel();
}

function setSlide(index) {
  currentSlide = index;
  updateCarousel();
}

function updateCarousel() {
  const slidesContainer = document.getElementById('carouselSlides');
  if (slidesContainer) {
    slidesContainer.style.transform = `translateX(-${currentSlide * 25}%)`;
  }

  document.querySelectorAll('.dot').forEach((dot, idx) => {
    dot.classList.toggle('active', idx === currentSlide);
  });

  document.querySelectorAll('.thumb-img').forEach((thumb, idx) => {
    thumb.classList.toggle('active', idx === currentSlide);
  });
}

// One Page Variant Selector (Main Feature)
function selectVariant(type, price, name) {
  document.querySelectorAll('.variant-card').forEach(card => card.classList.remove('selected'));
  
  let labelText = 'Double';
  let badgeClass = 'badge-double';

  if (type === 'single') {
    document.getElementById('card-single').classList.add('selected');
    document.querySelector('input[value="single"]').checked = true;
    labelText = 'Single';
    badgeClass = 'badge-single';
  } else if (type === 'double') {
    document.getElementById('card-double').classList.add('selected');
    document.querySelector('input[value="double"]').checked = true;
    labelText = 'Double';
    badgeClass = 'badge-double';
  } else if (type === 'urgent') {
    document.getElementById('card-urgent').classList.add('selected');
    document.querySelector('input[value="urgent"]').checked = true;
    labelText = 'Urgent';
    badgeClass = 'badge-urgent';
  }

  selectedVariant = {
    type: type,
    price: price,
    label: labelText,
    badgeClass: badgeClass,
    name: name
  };

  document.getElementById('selectedVariantText').textContent = `${name} (₹${price})`;
  document.getElementById('displayPrice').textContent = price;
  document.getElementById('displayMRP').textContent = `₹${Math.round(price * 1.6)}`;
  
  updateTotalCalc();
}

// Quantity Adjuster
function updateQty(delta) {
  quantity = Math.max(1, quantity + delta);
  document.getElementById('qtyVal').textContent = quantity;
  updateTotalCalc();
}

function updateTotalCalc() {
  const total = selectedVariant.price * quantity;
  document.getElementById('totalPriceCalc').textContent = `₹${total}`;
}

// Cart Controls
function addToCart() {
  cartCount += quantity;
  document.getElementById('cart-count').textContent = cartCount;
  alert(`🛒 ${quantity} x ${activeProduct.title} (${selectedVariant.label}) cart mein add ho gaya!`);
}

// Modal Booking Controls
function openBookingModal() {
  document.getElementById('modalServiceTitle').textContent = activeProduct.title;
  document.getElementById('modalTypePill').textContent = selectedVariant.label;
  document.getElementById('modalQty').textContent = quantity;
  const total = selectedVariant.price * quantity;
  document.getElementById('modalPrice').textContent = `₹${total}`;

  document.getElementById('bookingModal').classList.add('active');
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.remove('active');
}

// Place Order Flow
function confirmOrder(e) {
  e.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();

  const newOrderId = `#${1003 + ordersList.length}`;
  const total = selectedVariant.price * quantity;
  const payout = Math.round(total * 0.75);

  let badgeClass = 'badge-double';
  if (selectedVariant.type === 'single') badgeClass = 'badge-single';
  if (selectedVariant.type === 'urgent') badgeClass = 'badge-urgent';

  const newOrder = {
    id: newOrderId,
    serviceName: activeProduct.title,
    typeLabel: selectedVariant.label,
    typeClass: badgeClass,
    quantity: quantity,
    unitPrice: selectedVariant.price,
    totalPrice: total,
    karigarPayout: payout,
    customerName: name,
    phone: phone,
    address: address,
    time: 'Just Now',
    paymentMethod: 'UPI / Cash on Delivery',
    status: 'pending',
    paymentApproved: false
  };

  ordersList.unshift(newOrder);

  triggerAdminNotification("🎉 Naya Order Received!", `${newOrderId} - ${activeProduct.title} (${selectedVariant.label}) for ₹${total}`);

  renderKarigarOrders('all');
  renderKarigarEarnings();
  renderAdminApprovalTable();

  closeBookingModal();

  alert(`🎉 Order Confirmed! Order ${newOrderId} created successfully.\nAdmin Panel & Karigar Tracker me immediately updated details show ho gayi hain!`);
  
  setTimeout(() => {
    switchView('karigar');
  }, 500);
}

// 4. KARIGAR APP & WORK TRACKER
function renderKarigarEarnings() {
  const tbody = document.getElementById('karigarEarningsTable');
  if (!tbody) return;

  const completed = ordersList.filter(o => o.status === 'completed');
  let totalEarnings = 0;
  completed.forEach(o => totalEarnings += o.karigarPayout);

  document.getElementById('karigarCompletedCount').textContent = 15 + completed.length;
  document.getElementById('karigarEarningsVal').textContent = `₹${3450 + totalEarnings}`;

  tbody.innerHTML = completed.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>Today</td>
      <td>${o.serviceName} <span class="type-pill">${o.typeLabel}</span></td>
      <td><strong>₹${o.karigarPayout}</strong> Payout</td>
      <td>
        ${o.paymentApproved ? `
          <span class="badge-paid"><i class="fa-solid fa-circle-check"></i> Payment Done (Green Badge)</span>
        ` : `
          <span style="color:#D97706; font-size:12px; font-weight:700;"><i class="fa-solid fa-hourglass-half"></i> Pending Admin Approval</span>
        `}
      </td>
    </tr>
  `).join('');
}

function renderKarigarOrders(filter) {
  const feed = document.getElementById('ordersFeed');
  if (!feed) return;

  const filtered = ordersList.filter(o => filter === 'all' || o.status === filter);
  const pendingCount = ordersList.filter(o => o.status === 'pending' || o.status === 'in_progress').length;
  
  document.getElementById('order-count-badge').textContent = pendingCount;
  document.getElementById('cnt-all').textContent = ordersList.length;
  document.getElementById('karigarPendingCount').textContent = pendingCount;

  if (filtered.length === 0) {
    feed.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 40px; color:#64748B;">Is filter ke liye koi order nahi hai.</div>`;
    return;
  }

  feed.innerHTML = filtered.map(order => `
    <div class="order-card">
      <div class="order-card-header">
        <span class="order-id">${order.id}</span>
        <span class="order-time"><i class="fa-regular fa-clock"></i> ${order.time}</span>
      </div>

      <h3 class="order-service-title">${order.serviceName}</h3>

      <div class="order-type-badge ${order.typeClass}">
        <i class="fa-solid fa-tag"></i> Type: ${order.typeLabel} (₹${order.totalPrice})
      </div>

      <div class="order-details-box">
        <div class="detail-row">
          <span>Customer:</span>
          <strong>${order.customerName}</strong>
        </div>
        <div class="detail-row">
          <span>Quantity:</span>
          <strong>${order.quantity} Rajai</strong>
        </div>
        <div class="detail-row">
          <span>Phone:</span>
          <strong>${order.phone}</strong>
        </div>
        <div class="detail-row">
          <span>Address:</span>
          <span style="max-width: 180px; text-align:right;">${order.address}</span>
        </div>
      </div>

      <div class="karigar-actions">
        ${order.status === 'pending' ? `
          <button class="btn-sm btn-accept" onclick="updateOrderStatus('${order.id}', 'in_progress')">
            <i class="fa-solid fa-scissors"></i> Accept & Stitch
          </button>
        ` : order.status === 'in_progress' ? `
          <button class="btn-sm btn-accept" style="background:#059669;" onclick="updateOrderStatus('${order.id}', 'completed')">
            <i class="fa-solid fa-check"></i> Mark Completed
          </button>
        ` : `
          <span style="color:#059669; font-weight:800; font-size:12px;"><i class="fa-solid fa-circle-check"></i> Job Completed</span>
        `}
        <button class="btn-sm btn-call" onclick="alert('Calling customer ${order.phone}...')">
          <i class="fa-solid fa-phone"></i> Call
        </button>
      </div>
    </div>
  `).join('');
}

function filterOrders(status) {
  document.querySelectorAll('.order-tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderKarigarOrders(status);
}

function updateOrderStatus(orderId, newStatus) {
  const target = ordersList.find(o => o.id === orderId);
  if (target) {
    target.status = newStatus;
    renderKarigarOrders('all');
    renderKarigarEarnings();
    renderAdminApprovalTable();
  }
}

// 5. ADMIN PAYMENT APPROVAL & MANAGE ITEMS
function renderAdminApprovalTable() {
  const tbody = document.getElementById('adminApprovalTableBody');
  if (!tbody) return;

  let totalRev = 0;
  let approvedPayouts = 0;

  ordersList.forEach(o => {
    totalRev += o.totalPrice;
    if (o.paymentApproved) approvedPayouts += o.karigarPayout;
  });

  document.getElementById('adminTotalRevenue').textContent = `₹${totalRev}`;
  document.getElementById('adminTotalBookings').textContent = ordersList.length;
  document.getElementById('adminApprovedPayoutsVal').textContent = `₹${approvedPayouts}`;

  tbody.innerHTML = ordersList.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.serviceName} <br><span class="type-pill">${o.typeLabel}</span></td>
      <td><strong>${o.customerName}</strong><br><small>${o.phone} | ${o.address}</small></td>
      <td><strong>₹${o.totalPrice}</strong></td>
      <td><strong>₹${o.karigarPayout}</strong></td>
      <td>
        ${o.paymentApproved ? `
          <span class="badge-paid"><i class="fa-solid fa-circle-check"></i> Payment Done (Green Badge)</span>
        ` : `
          <span style="color:#D97706; font-weight:700;"><i class="fa-solid fa-clock"></i> Payout Pending</span>
        `}
      </td>
      <td>
        ${o.paymentApproved ? `
          <button class="btn-sm" style="background:#CBD5E1; color:#475569;" disabled>Approved</button>
        ` : `
          <button class="btn-sm btn-approve" onclick="approvePayment('${o.id}')">
            <i class="fa-solid fa-circle-check"></i> Approve & Pay
          </button>
        `}
      </td>
    </tr>
  `).join('');
}

function approvePayment(orderId) {
  const target = ordersList.find(o => o.id === orderId);
  if (target) {
    target.paymentApproved = true;
    triggerAdminNotification("Payment Approved", `Payout of ₹${target.karigarPayout} approved for ${target.id}`);
    renderAdminApprovalTable();
    renderKarigarEarnings();
    alert(`💰 Payment Approved! Status updated to Payment Done (Green Badge) for ${orderId}.`);
  }
}

// Manage Items / Edit Products Grid
function renderAdminProductsList() {
  const container = document.getElementById('adminProductsList');
  if (!container) return;

  container.innerHTML = productsCatalog.map(p => `
    <div class="product-editor-card">
      <img src="${p.images[0]}" alt="${p.title}">
      <h4 style="font-size:15px; font-weight:800;">${p.title}</h4>
      <p style="font-size:11px; color:#64748B; margin-bottom:8px;">${p.description}</p>
      <div style="font-size:12px; font-weight:700; margin-bottom:10px;">
        Single Price: ₹${p.singlePrice} | Double Price: ₹${p.doublePrice}
      </div>
      <button class="btn-sm btn-accept" style="width:100%;" onclick="editProductPrompt('${p.id}')">
        <i class="fa-solid fa-pen"></i> Edit Photo, Name & Prices
      </button>
    </div>
  `).join('');
}

function editProductPrompt(productId) {
  const p = productsCatalog.find(prod => prod.id === productId);
  if (!p) return;

  const newTitle = prompt("Edit Service Name / Title:", p.title) || p.title;
  const newDesc = prompt("Edit Description:", p.description) || p.description;
  const newSingle = parseInt(prompt("Edit Single Price (₹):", p.singlePrice)) || p.singlePrice;
  const newDouble = parseInt(prompt("Edit Double Price (₹):", p.doublePrice)) || p.doublePrice;

  p.title = newTitle;
  p.description = newDesc;
  p.singlePrice = newSingle;
  p.doublePrice = newDouble;

  renderAdminProductsList();
  renderProductCatalogBar();
  switchProductCatalog(p.id);

  alert(`✅ Product "${p.title}" updated! Changes reflect instantly on Customer screens.`);
}

function addNewProduct() {
  const title = prompt("New Product Title (e.g. Velvet Printed Rajai):");
  if (!title) return;
  const desc = prompt("Product Description:") || 'Custom tailored winter quilt with soft padding';
  const singleP = parseInt(prompt("Single Price (₹):", 300)) || 300;
  const doubleP = parseInt(prompt("Double Price (₹):", 450)) || 450;

  const newProd = {
    id: `PROD-${productsCatalog.length + 1}`,
    title: title,
    description: desc,
    singlePrice: singleP,
    doublePrice: doubleP,
    urgentExtraPrice: 150,
    hasUrgentOption: true,
    images: ['img/stitch_1.jpg', 'img/stitch_2.jpg', 'img/stitch_3.jpg', 'img/stitch_4.jpg']
  };

  productsCatalog.push(newProd);
  renderAdminProductsList();
  renderProductCatalogBar();
  alert(`✨ New Product "${title}" added to catalog!`);
}

// Karigar Roster Render
function renderKarigarManagement() {
  const tbody = document.getElementById('karigarTableBody');
  if (!tbody) return;

  tbody.innerHTML = karigarsList.map(k => `
    <tr>
      <td><strong>${k.id}</strong></td>
      <td>${k.name}</td>
      <td>${k.phone}</td>
      <td><span class="type-pill" style="background:#E0F2FE; color:#0369A1;">${k.speciality}</span></td>
      <td><strong>${k.assignedOrders} Orders</strong></td>
      <td>
        <button class="btn-sm btn-delete" onclick="handleDeleteKarigar('${k.id}')">
          <i class="fa-solid fa-trash-can"></i> Delete
        </button>
      </td>
    </tr>
  `).join('');
}

const handleDeleteKarigar = async (karigarId) => {
  if (window.confirm(`Kyu aap karigar ${karigarId} ko delete karna chahte hain?`)) {
    karigarsList = karigarsList.filter(k => k.id !== karigarId);
    triggerAdminNotification("Karigar Removed", `Karigar ${karigarId} list se delete kar diya gaya hai.`);
    renderKarigarManagement();
  }
};

function openAddKarigarModal() {
  const name = prompt("Karigar Ka Naam:");
  if (!name) return;
  const phone = prompt("Mobile Number:") || "98290XXXXX";
  const spec = prompt("Speciality:") || "General Rajai Silai";
  
  const newKarigar = {
    id: `KAR-${101 + karigarsList.length}`,
    name: name,
    phone: phone,
    speciality: spec,
    assignedOrders: 0
  };

  karigarsList.push(newKarigar);
  triggerAdminNotification("Naya Karigar Added", `${name} ko Karigar list mein add kar diya gaya hai.`);
  renderKarigarManagement();
}

function openAuthModal() {
  document.getElementById('authModal').classList.add('active');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('active');
}

function selectAuthRole(role) {
  document.querySelectorAll('.role-chip').forEach(c => c.classList.remove('active'));
  document.getElementById(`chip-${role}`).classList.add('active');
}

function sendOTP() {
  const phone = document.getElementById('otpPhoneInput').value.trim();
  if (phone.length < 10) {
    alert("Kripya 10-digit mobile number enter karein.");
    return;
  }
  document.getElementById('otpVerificationBox').style.display = 'block';
  alert(`📲 SMS OTP sent to +91-${phone}! Use OTP 123456 to verify.`);
}

function verifyOTP() {
  const otp = document.getElementById('otpCodeInput').value.trim();
  const phone = document.getElementById('otpPhoneInput').value.trim();

  if (otp === "123456" || otp.length === 6) {
    currentUser = { role: 'customer', phone: phone, isLoggedIn: true };
    document.getElementById('currentRoleLabel').textContent = 'Role: Verified Customer';
    alert("✅ Mobile Number OTP Verified!");
    closeAuthModal();
  } else {
    alert("Galat OTP code! (Use 123456 for demo)");
  }
}
