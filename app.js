// Intelligent Order Assistant - Core Engine (app.js)

// Helper to generate dynamic mock dates relative to current date (to stay fresh)
const getMockDate = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() - 25 + offsetDays);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String((9 + offsetDays) % 12 + 8).padStart(2, '0');
  const min = String((offsetDays * 13) % 60).padStart(2, '0');
  const ss = "00";
  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
};

// Default Relational Databases Mock Schema (INR)
const INITIAL_PRODUCTS = [
  { ProductID: "PROD-001", Name: "Samsung 55 inch Crystal 4K Smart TV", Category: "TV", StockLevel: 45, ReorderPoint: 10, UnitPrice: 45999.00, Rating: 4.3, ReviewsCount: 312, Image: "images/tv.png", Features: "Crystal Processor 4K | PurColor | HDR 10+ | 3 HDMI Ports & 1 USB Port | 20W Sound Output with Dolby Digital Plus | Tizen Smart TV OS with Prime Video, Netflix, Disney+ Hotstar." },
  { ProductID: "PROD-002", Name: "LG 65 inch OLED evo 4K Smart TV", Category: "TV", StockLevel: 25, ReorderPoint: 8, UnitPrice: 189999.00, Rating: 4.8, ReviewsCount: 98, Image: "images/tv.png", Features: "OLED evo Panel with Self-lit Pixels | α9 AI Processor Gen6 | Dolby Vision & Dolby Atmos | 4 HDMI 2.1 Ports | 0.1ms Response Time for Gaming | webOS with AI ThinQ & Hands-free Voice Control." },
  { ProductID: "PROD-003", Name: "Xiaomi 43 inch FHD Smart Android TV", Category: "TV", StockLevel: 60, ReorderPoint: 12, UnitPrice: 21999.00, Rating: 4.1, ReviewsCount: 540, Image: "images/tv.png", Features: "Full HD Resolution | Vivid Picture Engine | 20W Dolby Audio Speakers | Android TV 11 with Chromecast Built-in | Google Assistant | PatchWall 4 with IMDb integration | Dual-band Wi-Fi." },
  { ProductID: "PROD-004", Name: "Samsung 253L Double Door Refrigerator", Category: "Fridge", StockLevel: 15, ReorderPoint: 5, UnitPrice: 24490.00, Rating: 4.4, ReviewsCount: 220, Image: "images/fridge.png", Features: "253 Litres Capacity | 3-Star Energy Rating | Digital Inverter Compressor | Convertible 3-in-1 Freezer | Easy Slide Shelf | Coolpack keeps food cold up to 12 hours during power outages." },
  { ProductID: "PROD-005", Name: "LG 190L Single Door Smart Inverter Fridge", Category: "Fridge", StockLevel: 30, ReorderPoint: 6, UnitPrice: 16990.00, Rating: 4.2, ReviewsCount: 410, Image: "images/fridge.png", Features: "190 Litres Capacity | 4-Star Energy Rating | Smart Inverter Compressor | Fastest Ice Making in 108 mins | Stabilizer Free Operation | Toughened Glass Shelves | Base Stand with Drawer." },
  { ProductID: "PROD-006", Name: "Haier 531L Side-by-Side Smart Refrigerator", Category: "Fridge", StockLevel: 10, ReorderPoint: 3, UnitPrice: 79990.00, Rating: 4.6, ReviewsCount: 85, Image: "images/fridge.png", Features: "531 Litres Capacity | Twin Inverter Technology | Smart Wi-Fi Enabled Control | 100% Fridge-to-Freezer Convertible | 90-degree Auto Suspension Door | Deo Fresh Technology for odor removal." },
  { ProductID: "PROD-007", Name: "IFB 30L Convection Microwave Oven", Category: "Microwave", StockLevel: 50, ReorderPoint: 12, UnitPrice: 15490.00, Rating: 4.5, ReviewsCount: 165, Image: "images/microwave.png", Features: "30 Litres Capacity | Convection, Grill & Microwave Modes | 101 Auto-cook Menus | Steam Clean & Deodorize | Stainless Steel Cavity | Child Safety Lock | Multi-stage Cooking." },
  { ProductID: "PROD-008", Name: "Samsung 21L Convection Microwave", Category: "Microwave", StockLevel: 40, ReorderPoint: 10, UnitPrice: 11290.00, Rating: 4.3, ReviewsCount: 280, Image: "images/microwave.png", Features: "21 Litres Capacity | Convection Heating | Ceramic Enamel Cavity (99.9% Antibacterial) | Slim Fry Technology | Keep Warm Function | Eco Mode to save standby power." },
  { ProductID: "PROD-009", Name: "Bajaj 17L Solo Microwave Oven", Category: "Microwave", StockLevel: 70, ReorderPoint: 15, UnitPrice: 5499.00, Rating: 3.9, ReviewsCount: 395, Image: "images/microwave.png", Features: "17 Litres Capacity | Solo Mode (Heating & Defrosting) | 5 Power Levels | 30-minute Mechanical Timer | Jog Dials Control | Compact Design ideal for small families." },
  { ProductID: "PROD-010", Name: "Sony HT-S20R 5.1ch Dolby Soundbar", Category: "TV", StockLevel: 60, ReorderPoint: 12, UnitPrice: 17990.00, Rating: 4.5, ReviewsCount: 612, Image: "images/soundbar.png", Features: "400W Power Output | 5.1 Channel Real Surround Sound | Wired Rear Speakers and External Subwoofer | Bluetooth & USB Playback | HDMI ARC, Optical & Analog Inputs | Sound Modes (Cinema, Music, Voice, Night)." },
  { ProductID: "PROD-011", Name: "Apple iPhone 15 Pro Max 256GB", Category: "Mobile Phone", StockLevel: 30, ReorderPoint: 5, UnitPrice: 149900.00, Rating: 4.9, ReviewsCount: 840, Image: "images/phone.png", Features: "Titanium Design with Ceramic Shield front | 6.7-inch Super Retina XDR Display | A17 Pro Chip | Pro Camera System (48MP Main, 5x Telephoto) | Action Button | USB-C with USB 3 speeds." },
  { ProductID: "PROD-012", Name: "OnePlus 12 5G 256GB", Category: "Mobile Phone", StockLevel: 80, ReorderPoint: 15, UnitPrice: 64999.00, Rating: 4.7, ReviewsCount: 420, Image: "images/phone.png", Features: "Snapdragon 8 Gen 3 | 4th Gen Hasselblad Camera for Mobile | 2K 120Hz ProXDR Display | 5400 mAh Battery with 100W SUPERVOOC charging | Dual Cryo-velocity VC Cooling System." },
  { ProductID: "PROD-013", Name: "Samsung Galaxy A35 5G 128GB", Category: "Mobile Phone", StockLevel: 120, ReorderPoint: 20, UnitPrice: 27999.00, Rating: 4.2, ReviewsCount: 195, Image: "images/phone.png", Features: "6.6-inch Super AMOLED 120Hz Display | 50MP Triple Camera with OIS | Exynos 1380 Octa-core Processor | 5000 mAh Battery with 25W Fast Charging | IP67 Dust and Water Resistant | Samsung Knox Vault Security." },
  { ProductID: "PROD-014", Name: "Redmi Note 13 5G 128GB", Category: "Mobile Phone", StockLevel: 150, ReorderPoint: 25, UnitPrice: 16999.00, Rating: 4.0, ReviewsCount: 650, Image: "images/phone.png", Features: "6.67-inch FHD+ 120Hz AMOLED Display | 108MP Triple Camera | MediaTek Dimensity 6080 5G Processor | 5000 mAh Battery with 33W Fast Charging | Slimmest Design | Corning Gorilla Glass 5." }
];

const INITIAL_CUSTOMERS = [
  { CustomerID: "CUST-001", Name: "Alice Johnson", Email: "alice.j@example.com", Password: "password123", Phone: "+91-98765-43210", Address: "Sector 4, HSR Layout, Bengaluru, Karnataka" },
  { CustomerID: "CUST-002", Name: "Rahul Sharma", Email: "rahul.s@example.com", Password: "password123", Phone: "+91-98123-45678", Address: "Gole Market, New Delhi" },
  { CustomerID: "CUST-003", Name: "Priya Nair", Email: "priya.n@example.com", Password: "password123", Phone: "+91-97456-12309", Address: "Marine Drive, Mumbai, Maharashtra" },
  { CustomerID: "CUST-004", Name: "Amit Patel", Email: "amit.p@example.com", Password: "password123", Phone: "+91-99887-76655", Address: "Satellite Area, Ahmedabad, Gujarat" },
  { CustomerID: "CUST-005", Name: "Sunita Rao", Email: "sunita.r@example.com", Password: "password123", Phone: "+91-91234-56789", Address: "Jubilee Hills, Hyderabad, Telangana" },
  { CustomerID: "CUST-006", Name: "Vikram Sen", Email: "vikram.s@example.com", Password: "password123", Phone: "+91-88990-01122", Address: "Salt Lake Sector 2, Kolkata, West Bengal" },
  { CustomerID: "CUST-007", Name: "Neha Gupta", Email: "neha.g@example.com", Password: "password123", Phone: "+91-77889-90011", Address: "Gomti Nagar, Lucknow, Uttar Pradesh" },
  { CustomerID: "CUST-008", Name: "Deepak Roy", Email: "deepak.r@example.com", Password: "password123", Phone: "+91-66778-89900", Address: "Kothrud, Pune, Maharashtra" },
  { CustomerID: "CUST-009", Name: "Ananya Das", Email: "ananya.d@example.com", Password: "password123", Phone: "+91-95566-77889", Address: "Dispur, Guwahati, Assam" },
  { CustomerID: "CUST-010", Name: "Sanjay Dutt", Email: "sanjay.d@example.com", Password: "password123", Phone: "+91-94455-66778", Address: "Bani Park, Jaipur, Rajasthan" }
];

const INITIAL_ORDERS = [];

const INITIAL_ORDER_ITEMS = [];

const INITIAL_FEEDBACK = [];

// Active State
let db = {};
let activeCustomer = null;
let userRole = null;
let chatHistory = [];
let currentRatingSelection = 5;
let activeFeedbackOrderId = null;

// Chat session context (for simulated bot state machine)
let orderSession = {
  stage: "idle", // idle, placing_item, placing_qty, placing_delivery, confirming, modifying, cancel_confirm, cancel_select, return_confirm, return_select, modify_choice, modify_qty, modify_address
  cart: [], // items: { product, quantity }
  delivery: "Standard",
  address: "",
  modifyingOrderId: null,
  cancelTargetOrderId: null,
  returnTargetOrderId: null
};

// EmailJS credentials (loaded from localStorage)
let emailJSConfig = {
  serviceId: "",
  templateId: "",
  publicKey: "",
  notifyEmail: ""
};

// SMTP Configuration (loaded from localStorage)
let smtpConfig = {
  host: "",
  port: "587",
  username: "",
  password: "",
  senderEmail: "",
  notifyEmail: ""
};

// Start App
window.addEventListener('DOMContentLoaded', () => {
  initDatabase();
  loadAppState();

  if (!activeCustomer && !userRole) {
    showAuthOverlay();
  } else {
    hideAuthOverlay();
    applyUserSessionUI();
  }

  renderCatalog();
  renderInventory();
  renderHistory();
  renderAnalytics();
  renderEmailLogs();
  renderOrderManager();

  if (activeCustomer || userRole) {
    showWelcomeMessage();
  }
  checkGeminiConfigBadge();
  checkEmailConfigBadge();
  checkSmtpConfigBadge();
});

// --- AUTHENTICATION FLOW HANDLERS ---
function showAuthOverlay() {
  const overlay = document.getElementById('auth-screen');
  if (overlay) overlay.classList.remove('hidden');
}

function hideAuthOverlay() {
  const overlay = document.getElementById('auth-screen');
  if (overlay) overlay.classList.add('hidden');
}


function setCustomerMode(mode) {
  document.querySelectorAll('.sub-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`sub-tab-${mode}`).classList.add('active');

  if (mode === 'signin') {
    document.getElementById('customer-signin-form').style.display = 'block';
    document.getElementById('customer-signup-form').style.display = 'none';
  } else {
    document.getElementById('customer-signin-form').style.display = 'none';
    document.getElementById('customer-signup-form').style.display = 'block';
  }
}

function handleCustomerSignIn() {
  const email = document.getElementById('cust-signin-email').value.trim();
  const password = document.getElementById('cust-signin-pass').value.trim();

  const adminPassOverride = localStorage.getItem('ioa_admin_pass_override');
  const isAdminPassCorrect = (password === "admin123") || (adminPassOverride && password === adminPassOverride);

  if (email.toLowerCase() === "admin@gmail.com" && isAdminPassCorrect) {
    userRole = "admin";
    activeCustomer = null;
    localStorage.setItem('ioa_active_user', JSON.stringify({ role: "admin", customerID: null }));

    hideAuthOverlay();
    applyUserSessionUI();

    // Clear inputs
    document.getElementById('cust-signin-email').value = "";
    document.getElementById('cust-signin-pass').value = "";

    // Refresh views
    renderHistory();
    renderAnalytics();
    renderOrderManager();
    showWelcomeMessage();

    showToast("Logged in successfully as Store Admin!", "success");
    return;
  }

  const cust = db.customers.find(c => c.Email.toLowerCase() === email.toLowerCase() && c.Password === password);
  if (cust) {
    userRole = "customer";
    activeCustomer = cust.CustomerID;
    localStorage.setItem('ioa_active_user', JSON.stringify({ role: "customer", customerID: cust.CustomerID }));

    hideAuthOverlay();
    applyUserSessionUI();

    // Clear inputs
    document.getElementById('cust-signin-email').value = "";
    document.getElementById('cust-signin-pass').value = "";

    // Refresh views
    renderHistory();
    renderAnalytics();
    renderOrderManager();
    showWelcomeMessage();

    showToast(`Welcome back, ${cust.Name}!`, "success");
  } else {
    showToast("Invalid email or password.", "danger");
  }
}

function handleCustomerSignUp() {
  const name = document.getElementById('cust-signup-name').value.trim();
  const phone = document.getElementById('cust-signup-phone').value.trim();
  const email = document.getElementById('cust-signup-email').value.trim();
  const password = document.getElementById('cust-signup-pass').value.trim();

  if (email.toLowerCase() === "admin@gmail.com") {
    showToast("This email address is reserved for system administration.", "warning");
    return;
  }

  // Check unique
  const exists = db.customers.some(c => c.Email.toLowerCase() === email.toLowerCase());
  if (exists) {
    showToast("Email address is already registered.", "warning");
    return;
  }

  // Generate ID
  const nextId = "CUST-" + String(db.customers.length + 1).padStart(3, '0');

  const newCust = {
    CustomerID: nextId,
    Name: name,
    Email: email,
    Password: password,
    Phone: phone,
    Address: ""
  };

  db.customers.push(newCust);
  saveDatabase();

  userRole = "customer";
  activeCustomer = nextId;
  localStorage.setItem('ioa_active_user', JSON.stringify({ role: "customer", customerID: nextId }));

  hideAuthOverlay();
  applyUserSessionUI();

  // Clear inputs
  document.getElementById('cust-signup-name').value = "";
  document.getElementById('cust-signup-phone').value = "";
  document.getElementById('cust-signup-email').value = "";
  document.getElementById('cust-signup-pass').value = "";

  // Refresh views
  renderHistory();
  renderAnalytics();
  renderOrderManager();
  showWelcomeMessage();

  showToast(`Account created successfully! Welcome, ${name}.`, "success");
}


function handleLogout() {
  localStorage.removeItem('ioa_active_user');
  userRole = null;
  activeCustomer = null;

  applyUserSessionUI();

  // Clear forms
  document.getElementById('cust-signin-email').value = "";
  document.getElementById('cust-signin-pass').value = "";
  if (document.getElementById('cust-signup-name')) document.getElementById('cust-signup-name').value = "";
  if (document.getElementById('cust-signup-phone')) document.getElementById('cust-signup-phone').value = "";
  document.getElementById('cust-signup-email').value = "";
  document.getElementById('cust-signup-pass').value = "";

  // Re-switch tabs to chat so they are back to default on next login
  switchLeftTab('chat');
  switchRightTab('analytics');

  showAuthOverlay();
  showToast("Logged out successfully.", "warning");
}

// --- PROFILE MODAL ---
function openProfileModal() {
  const overlay = document.getElementById('profile-modal-overlay');
  if (!overlay) return;

  const avatarRing = document.getElementById('profile-avatar-ring');
  const avatarInitials = document.getElementById('profile-avatar-initials');
  const roleBadge = document.getElementById('profile-role-badge');
  const memberSince = document.getElementById('profile-member-since');

  // Close verification sub-popup and reset errors
  closePasswordVerifyPopup();
  document.getElementById('profile-verify-error').style.display = 'none';

  // Force fields back to read-only on open
  const pName = document.getElementById('profile-name');
  const pPhone = document.getElementById('profile-phone');
  const pEmail = document.getElementById('profile-email');
  const pAddress = document.getElementById('profile-address');

  if (pName) { pName.readOnly = true; pName.setAttribute('readonly', 'true'); }
  if (pPhone) { pPhone.readOnly = true; pPhone.setAttribute('readonly', 'true'); }
  if (pEmail) { pEmail.readOnly = true; pEmail.setAttribute('readonly', 'true'); }
  if (pAddress) { pAddress.readOnly = true; pAddress.setAttribute('readonly', 'true'); }

  // Reset Edit/Save button text and classes
  const editBtnText = document.getElementById('profile-edit-btn-text');
  if (editBtnText) editBtnText.textContent = 'Edit Details';

  const editToggleBtn = document.getElementById('profile-edit-toggle-btn');
  if (editToggleBtn) {
    editToggleBtn.classList.remove('edit-active-state');
    editToggleBtn.style.display = (userRole === 'admin') ? 'none' : 'flex';
  }

  const backBtn = document.getElementById('profile-details-back-btn');
  if (backBtn) backBtn.textContent = 'Back';

  if (userRole === 'admin') {
    // Admin profile
    avatarInitials.textContent = 'AD';
    avatarRing.className = 'profile-avatar-ring admin-ring';
    roleBadge.textContent = 'Store Administrator';
    roleBadge.className = 'profile-role-badge admin-badge';
    memberSince.textContent = 'System Account';

    document.getElementById('profile-name').value = 'Store Administrator';
    document.getElementById('profile-phone').value = 'N/A';
    document.getElementById('profile-email').value = 'admin@gmail.com';
    document.getElementById('profile-address').value = 'Hoshō Digital HQ';

  } else if (userRole === 'customer') {
    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (!cust) return;

    // Build initials
    let initials = 'CU';
    if (cust.Name) {
      const parts = cust.Name.trim().split(' ');
      initials = parts.length >= 2
        ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
        : cust.Name.substring(0, 2).toUpperCase();
    }

    avatarInitials.textContent = initials;
    avatarRing.className = 'profile-avatar-ring';
    roleBadge.textContent = 'Customer';
    roleBadge.className = 'profile-role-badge';
    memberSince.textContent = `Customer ID: ${cust.CustomerID}`;

    document.getElementById('profile-name').value = cust.Name || '';
    document.getElementById('profile-phone').value = cust.Phone || '';
    document.getElementById('profile-email').value = cust.Email || '';
    document.getElementById('profile-address').value = cust.Address || '';
  } else {
    return; // not logged in
  }

  // Clear fields
  document.getElementById('profile-new-pass').value = '';
  document.getElementById('profile-confirm-pass').value = '';
  document.getElementById('profile-verify-old-pass').value = '';

  // Always open in options view
  switchProfileView('options');

  overlay.classList.add('open');
}

function closeProfileModal(event) {
  // Only close if the backdrop itself (not the card) is clicked
  if (event && event.target !== document.getElementById('profile-modal-overlay')) return;
  closeProfileModalDirect();
}

function closeProfileModalDirect() {
  document.getElementById('profile-modal-overlay').classList.remove('open');
  closePasswordVerifyPopup();
}

// Toggle multi-pane views inside profile modal
function switchProfileView(viewName) {
  const panes = document.querySelectorAll('.profile-view-pane');
  panes.forEach(pane => pane.classList.remove('active'));

  const targetPane = document.getElementById(`profile-view-${viewName}`);
  if (targetPane) {
    targetPane.classList.add('active');
  }

  // If returning to details or options, reset edit mode
  if (viewName === 'options' || viewName === 'details') {
    const nameInput = document.getElementById('profile-name');
    if (nameInput && (nameInput.readOnly === false || !nameInput.hasAttribute('readonly'))) {
      // Re-lock and load DB values (cancel/revert changes)
      nameInput.readOnly = true;
      document.getElementById('profile-phone').readOnly = true;
      document.getElementById('profile-email').readOnly = true;
      document.getElementById('profile-address').readOnly = true;

      nameInput.setAttribute('readonly', 'true');
      document.getElementById('profile-phone').setAttribute('readonly', 'true');
      document.getElementById('profile-email').setAttribute('readonly', 'true');
      document.getElementById('profile-address').setAttribute('readonly', 'true');

      const editBtnText = document.getElementById('profile-edit-btn-text');
      if (editBtnText) editBtnText.textContent = 'Edit Details';
      const editToggleBtn = document.getElementById('profile-edit-toggle-btn');
      if (editToggleBtn) editToggleBtn.classList.remove('edit-active-state');
      const backBtn = document.getElementById('profile-details-back-btn');
      if (backBtn) backBtn.textContent = 'Back';

      // Reload database values
      if (userRole === 'customer') {
        const cust = db.customers.find(c => c.CustomerID === activeCustomer);
        if (cust) {
          document.getElementById('profile-name').value = cust.Name || '';
          document.getElementById('profile-phone').value = cust.Phone || '';
          document.getElementById('profile-email').value = cust.Email || '';
          document.getElementById('profile-address').value = cust.Address || '';
        }
      }
    }
  }
}

// Toggle read-only/edit details
function toggleProfileDetailsEdit() {
  if (userRole === 'admin') return; // Admin details are permanently read-only

  const nameInput = document.getElementById('profile-name');
  const isReadOnly = nameInput.readOnly || nameInput.hasAttribute('readonly');

  const phoneInput = document.getElementById('profile-phone');
  const emailInput = document.getElementById('profile-email');
  const addressInput = document.getElementById('profile-address');
  const editBtnText = document.getElementById('profile-edit-btn-text');
  const editToggleBtn = document.getElementById('profile-edit-toggle-btn');
  const backBtn = document.getElementById('profile-details-back-btn');

  if (isReadOnly) {
    // Enable editing
    nameInput.readOnly = false;
    phoneInput.readOnly = false;
    emailInput.readOnly = false;
    addressInput.readOnly = false;

    nameInput.removeAttribute('readonly');
    phoneInput.removeAttribute('readonly');
    emailInput.removeAttribute('readonly');
    addressInput.removeAttribute('readonly');

    nameInput.focus();

    if (editBtnText) editBtnText.textContent = 'Save Changes';
    if (editToggleBtn) editToggleBtn.classList.add('edit-active-state');
    if (backBtn) backBtn.textContent = 'Cancel';
  } else {
    // Try to Save
    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (!cust) return;

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const address = addressInput.value.trim();

    if (!name) { showToast("Name cannot be empty.", "warning"); return; }
    if (!email) { showToast("Email cannot be empty.", "warning"); return; }

    // Check email uniqueness (skip self)
    const emailTaken = db.customers.some(c => c.Email.toLowerCase() === email.toLowerCase() && c.CustomerID !== activeCustomer);
    if (emailTaken) { showToast("That email is already used by another account.", "danger"); return; }

    // Update DB
    cust.Name = name;
    cust.Phone = phone;
    cust.Email = email;
    cust.Address = address;

    saveDatabase();
    applyUserSessionUI(); // refresh initials in sidebar/avatar

    // Update profile initials in current modal view too
    let initials = 'CU';
    const parts = cust.Name.trim().split(' ');
    initials = parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : cust.Name.substring(0, 2).toUpperCase();
    document.getElementById('profile-avatar-initials').textContent = initials;

    showToast("Profile details updated successfully!", "success");

    // Re-lock fields
    nameInput.readOnly = true;
    phoneInput.readOnly = true;
    emailInput.readOnly = true;
    addressInput.readOnly = true;

    nameInput.setAttribute('readonly', 'true');
    phoneInput.setAttribute('readonly', 'true');
    emailInput.setAttribute('readonly', 'true');
    addressInput.setAttribute('readonly', 'true');

    if (editBtnText) editBtnText.textContent = 'Edit Details';
    if (editToggleBtn) editToggleBtn.classList.remove('edit-active-state');
    if (backBtn) backBtn.textContent = 'Back';
  }
}

// Password verification subpopup handlers
function openPasswordVerifyPopup() {
  const verifyPopup = document.getElementById('profile-verify-subpopup');
  if (verifyPopup) {
    document.getElementById('profile-verify-old-pass').value = '';
    document.getElementById('profile-verify-error').style.display = 'none';
    verifyPopup.classList.add('open');
    document.getElementById('profile-verify-old-pass').focus();
  }
}

function closePasswordVerifyPopup() {
  const verifyPopup = document.getElementById('profile-verify-subpopup');
  if (verifyPopup) {
    verifyPopup.classList.remove('open');
  }
}

function verifyOldPassword() {
  const oldPass = document.getElementById('profile-verify-old-pass').value;
  let isValid = false;

  if (userRole === 'admin') {
    const adminOverride = localStorage.getItem('ioa_admin_pass_override');
    isValid = (oldPass === 'admin123') || (adminOverride && oldPass === adminOverride);
  } else if (userRole === 'customer') {
    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (cust && cust.Password === oldPass) {
      isValid = true;
    }
  }

  if (isValid) {
    closePasswordVerifyPopup();
    document.getElementById('profile-new-pass').value = '';
    document.getElementById('profile-confirm-pass').value = '';
    switchProfileView('password');
  } else {
    document.getElementById('profile-verify-error').style.display = 'block';
  }
}

function saveNewPassword() {
  const newPass = document.getElementById('profile-new-pass').value.trim();
  const confPass = document.getElementById('profile-confirm-pass').value.trim();

  if (!newPass) {
    showToast("Password cannot be empty.", "warning");
    return;
  }
  if (newPass.length < 6) {
    showToast("Password must be at least 6 characters.", "warning");
    return;
  }
  if (newPass !== confPass) {
    showToast("Passwords do not match.", "danger");
    return;
  }

  if (userRole === 'admin') {
    localStorage.setItem('ioa_admin_pass_override', newPass);
    showToast("Admin password updated successfully!", "success");
  } else if (userRole === 'customer') {
    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (!cust) return;
    cust.Password = newPass;
    saveDatabase();
    showToast("Password updated successfully!", "success");
  }

  // Go back to options view
  switchProfileView('options');
}

function applyUserSessionUI() {
  const container = document.querySelector('.app-container');
  const initialsSpan = document.getElementById('user-initials');
  const profileBadge = document.getElementById('user-profile-badge');
  const settingsBtn = document.getElementById('nav-btn-settings');

  if (userRole === 'admin') {
    container.classList.remove('customer-only');
    if (initialsSpan) initialsSpan.innerText = "AD";
    if (profileBadge) {
      profileBadge.className = "user-profile admin-profile";
      profileBadge.title = "Logged in as Admin";
    }
    if (settingsBtn) settingsBtn.style.display = "block";
  } else if (userRole === 'customer') {
    container.classList.add('customer-only');
    const cust = db.customers.find(c => c.CustomerID === activeCustomer) || db.customers[0];

    let initials = "CU";
    if (cust && cust.Name) {
      const parts = cust.Name.split(' ');
      if (parts.length >= 2) {
        initials = (parts[0][0] + parts[1][0]).toUpperCase();
      } else if (parts[0].length >= 2) {
        initials = parts[0].substring(0, 2).toUpperCase();
      } else {
        initials = parts[0][0].toUpperCase();
      }
    }

    if (initialsSpan) initialsSpan.innerText = initials;
    if (profileBadge) {
      profileBadge.className = "user-profile";
      profileBadge.title = `Customer: ${cust ? cust.Name : ""}`;
    }
    if (settingsBtn) settingsBtn.style.display = "none";
  }
}


// Database Setup
function initDatabase() {
  let needsReset = false;
  const storedProds = localStorage.getItem('ioa_products');
  if (storedProds) {
    try {
      const parsed = JSON.parse(storedProds);
      if (parsed.length !== INITIAL_PRODUCTS.length) {
        needsReset = true;
      } else {
        for (let i = 0; i < INITIAL_PRODUCTS.length; i++) {
          if (parsed[i].ProductID !== INITIAL_PRODUCTS[i].ProductID ||
            parsed[i].Image !== INITIAL_PRODUCTS[i].Image ||
            !parsed[i].hasOwnProperty('Features')) {
            needsReset = true;
            break;
          }
        }
      }
    } catch (e) {
      needsReset = true;
    }
  } // end if (storedProds)

  if (!localStorage.getItem('ioa_orders_cleared_v3')) {
    localStorage.setItem('ioa_orders_cleared_v3', 'true');
    needsReset = true;
  }

  if (!storedProds || needsReset) {
    localStorage.setItem('ioa_products', JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem('ioa_customers', JSON.stringify(INITIAL_CUSTOMERS));
    localStorage.setItem('ioa_orders', JSON.stringify(INITIAL_ORDERS));
    localStorage.setItem('ioa_order_items', JSON.stringify(INITIAL_ORDER_ITEMS));
    localStorage.setItem('ioa_feedback', JSON.stringify(INITIAL_FEEDBACK));
    localStorage.setItem('ioa_email_logs', JSON.stringify(generateInitialEmailLogs()));
  } else {
    const stored = localStorage.getItem('ioa_customers');
    if (stored) {
      const custs = JSON.parse(stored);
      let updated = false;
      custs.forEach(c => {
        if (!c.hasOwnProperty('Password')) {
          c.Password = "password123";
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem('ioa_customers', JSON.stringify(custs));
      }
    }
  }
}

function generateInitialEmailLogs() {
  const products = INITIAL_PRODUCTS;
  const logs = [];
  INITIAL_ORDERS.forEach(order => {
    const cust = INITIAL_CUSTOMERS.find(c => c.CustomerID === order.CustomerID) || INITIAL_CUSTOMERS[0];
    const items = INITIAL_ORDER_ITEMS.filter(oi => oi.OrderID === order.OrderID);
    let tableHtml = `<table border="1" style="border-collapse: collapse; width: 100%;"><thead><tr style="background-color: #6366f1; color: white;"><th>S.No</th><th>Item Name</th><th>Quantity</th></tr></thead><tbody>`;
    items.forEach((oi, idx) => {
      const prod = products.find(p => p.ProductID === oi.ProductID);
      tableHtml += `<tr><td>${idx + 1}</td><td>${prod.Name}</td><td>${oi.Quantity}</td></tr>`;
    });
    tableHtml += `</tbody></table>`;

    const body = `Dear Admin,\n\nAn order ${order.OrderID} has been received for ${cust.Name}.\n\nOrder Details:\n${tableHtml}\n\nDelivery Options: ${order.PreferredDelivery}\nTotal Amount: ₹${order.TotalAmount.toFixed(2)}\nShipping Address: ${cust.Address}\n\nRegards,\nIntelligent Order Assistant Bot`;

    logs.push({
      EmailLogID: `EM-${order.OrderID.substring(4)}`,
      OrderID: order.OrderID,
      RecipientEmail: "admin.sales@hoshodigital.com",
      SentAt: order.OrderDate,
      Status: "Sent",
      EmailBody: body
    });
  });
  return logs;
}

function loadAppState() {
  db.products = JSON.parse(localStorage.getItem('ioa_products'));
  db.customers = JSON.parse(localStorage.getItem('ioa_customers'));
  db.orders = JSON.parse(localStorage.getItem('ioa_orders'));
  db.orderItems = JSON.parse(localStorage.getItem('ioa_order_items'));
  db.feedback = JSON.parse(localStorage.getItem('ioa_feedback'));
  db.emailLogs = JSON.parse(localStorage.getItem('ioa_email_logs'));
  // API key is NOT stored in browser — it lives in .env on the server.
  // db.geminiKey is kept for legacy settings UI compatibility but is unused for actual calls.
  db.geminiKey = "proxy"; // Always route through local proxy
  document.getElementById('settings-gemini-key').value = "(Secured — stored server-side in .env)";

  // Load EmailJS config
  const storedEmailCfg = JSON.parse(localStorage.getItem('ioa_emailjs_config') || '{}');
  emailJSConfig.serviceId = storedEmailCfg.serviceId || "";
  emailJSConfig.templateId = storedEmailCfg.templateId || "";
  emailJSConfig.publicKey = storedEmailCfg.publicKey || "";
  emailJSConfig.notifyEmail = storedEmailCfg.notifyEmail || "";
  if (document.getElementById('settings-emailjs-service')) document.getElementById('settings-emailjs-service').value = emailJSConfig.serviceId;
  if (document.getElementById('settings-emailjs-template')) document.getElementById('settings-emailjs-template').value = emailJSConfig.templateId;
  if (document.getElementById('settings-emailjs-pubkey')) document.getElementById('settings-emailjs-pubkey').value = emailJSConfig.publicKey;
  if (document.getElementById('settings-notify-email')) document.getElementById('settings-notify-email').value = emailJSConfig.notifyEmail;

  // Initialise EmailJS SDK if key is present
  if (emailJSConfig.publicKey && typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: emailJSConfig.publicKey });
  }

  // Load SMTP config
  const storedSmtpCfg = JSON.parse(localStorage.getItem('ioa_smtp_config') || '{}');
  smtpConfig.host = storedSmtpCfg.host || "";
  smtpConfig.port = storedSmtpCfg.port || "587";
  smtpConfig.username = storedSmtpCfg.username || "";
  smtpConfig.password = storedSmtpCfg.password || "";
  smtpConfig.senderEmail = storedSmtpCfg.senderEmail || "";
  smtpConfig.notifyEmail = storedSmtpCfg.notifyEmail || "";

  if (document.getElementById('settings-smtp-host')) document.getElementById('settings-smtp-host').value = smtpConfig.host;
  if (document.getElementById('settings-smtp-port')) document.getElementById('settings-smtp-port').value = smtpConfig.port;
  if (document.getElementById('settings-smtp-user')) document.getElementById('settings-smtp-user').value = smtpConfig.username;
  if (document.getElementById('settings-smtp-pass')) document.getElementById('settings-smtp-pass').value = smtpConfig.password;
  if (document.getElementById('settings-smtp-from')) document.getElementById('settings-smtp-from').value = smtpConfig.senderEmail;
  if (document.getElementById('settings-smtp-to')) document.getElementById('settings-smtp-to').value = smtpConfig.notifyEmail;

  // Load Session
  const activeSession = JSON.parse(localStorage.getItem('ioa_active_user'));
  if (activeSession) {
    userRole = activeSession.role;
    activeCustomer = activeSession.customerID;
  } else {
    userRole = null;
    activeCustomer = null;
  }
}

function saveDatabase() {
  localStorage.setItem('ioa_products', JSON.stringify(db.products));
  localStorage.setItem('ioa_customers', JSON.stringify(db.customers));
  localStorage.setItem('ioa_orders', JSON.stringify(db.orders));
  localStorage.setItem('ioa_order_items', JSON.stringify(db.orderItems));
  localStorage.setItem('ioa_feedback', JSON.stringify(db.feedback));
  localStorage.setItem('ioa_email_logs', JSON.stringify(db.emailLogs));
}

function resetDatabaseToMock() {
  localStorage.removeItem('ioa_products');
  localStorage.removeItem('ioa_customers');
  localStorage.removeItem('ioa_orders');
  localStorage.removeItem('ioa_order_items');
  localStorage.removeItem('ioa_feedback');
  localStorage.removeItem('ioa_email_logs');
  initDatabase();
  loadAppState();
  renderCatalog();
  renderInventory();
  renderHistory();
  renderAnalytics();
  renderEmailLogs();
  showToast("Database successfully reset to default mock state!", "success");
}

async function checkGeminiConfigBadge() {
  const badge = document.getElementById('gemini-status-badge');
  // Default to proxy mode immediately so chat works right away
  db.geminiKey = "proxy";
  badge.innerText = "Mode: Gemini Live AI (Secured Proxy)";
  badge.style.color = "var(--color-success)";

  // Lightweight health check — just confirms proxy is running, no Gemini API call
  try {
    const resp = await fetch("http://localhost:8001/health", {
      method: "GET",
      signal: AbortSignal.timeout(3000)
    });
    if (resp.ok) {
      const data = await resp.json();
      if (data.key_configured) {
        badge.innerText = "Mode: Gemini Live AI (Secured Proxy)";
        badge.style.color = "var(--color-success)";
        db.geminiKey = "proxy";
      } else {
        badge.innerText = "Mode: Smart Simulation (Key Missing in .env)";
        badge.style.color = "var(--color-warning)";
        db.geminiKey = "";
      }
    } else {
      badge.innerText = "Mode: Smart Simulation (Proxy Error)";
      badge.style.color = "var(--color-warning)";
      // Keep db.geminiKey = "proxy" — let actual chat calls handle retry
    }
  } catch (e) {
    badge.innerText = "Mode: Smart Simulation (Proxy Offline - run run_app.bat)";
    badge.style.color = "var(--color-warning)";
    db.geminiKey = ""; // proxy unreachable, use simulation
  }
}

function saveGeminiSettings() {
  // In proxy mode the key is managed in .env on the server, not in the browser.
  showToast("API key is secured server-side in the .env file. Edit proxy.py to change it.", "info");
  checkGeminiConfigBadge();
}

// --- EMAIL NOTIFICATION SETTINGS ---
function checkEmailConfigBadge() {
  const badge = document.getElementById('emailjs-status-badge');
  if (!badge) return;
  const allSet = emailJSConfig.serviceId && emailJSConfig.templateId && emailJSConfig.publicKey && emailJSConfig.notifyEmail;
  if (allSet) {
    badge.innerText = `Email: Ready ✓ → ${emailJSConfig.notifyEmail}`;
    badge.style.color = "var(--color-success)";
  } else {
    badge.innerText = "Email: Not Configured";
    badge.style.color = "var(--color-warning)";
  }
}

function saveEmailSettings() {
  const serviceId = (document.getElementById('settings-emailjs-service')?.value || "").trim();
  const templateId = (document.getElementById('settings-emailjs-template')?.value || "").trim();
  const publicKey = (document.getElementById('settings-emailjs-pubkey')?.value || "").trim();
  const notifyEmail = (document.getElementById('settings-notify-email')?.value || "").trim();

  emailJSConfig = { serviceId, templateId, publicKey, notifyEmail };
  localStorage.setItem('ioa_emailjs_config', JSON.stringify(emailJSConfig));

  // Re-initialise EmailJS with the new public key
  if (publicKey && typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey });
  }

  checkEmailConfigBadge();
  showToast("Email notification settings saved!", "success");
}

async function testEmailNotification() {
  if (!emailJSConfig.serviceId || !emailJSConfig.templateId || !emailJSConfig.publicKey || !emailJSConfig.notifyEmail) {
    showToast("Please fill in all EmailJS fields and save first.", "warning");
    return;
  }
  showToast("Sending test email…", "info");
  const testTable = `<table border="1" style="border-collapse:collapse;width:100%;font-family:sans-serif;"><thead><tr style="background-color:#6366f1;color:white;"><th style="padding:8px;">S.No</th><th style="padding:8px;">Item Name</th><th style="padding:8px;">Quantity</th></tr></thead><tbody><tr><td style="padding:8px;text-align:center;">1</td><td style="padding:8px;">Samsung 55 inch Crystal 4K Smart TV</td><td style="padding:8px;text-align:center;">1</td></tr></tbody></table>`;
  try {
    await emailjs.send(emailJSConfig.serviceId, emailJSConfig.templateId, {
      to_email: emailJSConfig.notifyEmail,
      order_id: "TEST-0000",
      customer_name: "Test Customer",
      order_table: testTable,
      total_amount: "₹45,999.00",
      delivery_option: "Standard",
      shipping_address: "Test Address, Bangalore, India"
    });
    showToast(`Test email sent to ${emailJSConfig.notifyEmail} ✓`, "success");
  } catch (err) {
    console.error("EmailJS test error:", err);
    showToast(`Email failed: ${err.text || err.message || 'Check console for details'}`, "danger");
  }
}

// --- SMTP EMAIL NOTIFICATION SETTINGS ---
function checkSmtpConfigBadge() {
  const badge = document.getElementById('smtp-status-badge');
  if (!badge) return;
  const allSet = smtpConfig.host && smtpConfig.username && smtpConfig.password && smtpConfig.senderEmail;
  if (allSet) {
    badge.innerText = `SMTP: Ready ✓ → ${smtpConfig.host}`;
    badge.style.color = "var(--color-success)";
  } else {
    badge.innerText = "SMTP: Not Configured";
    badge.style.color = "var(--color-warning)";
  }
}

function saveSmtpSettings() {
  const host = (document.getElementById('settings-smtp-host')?.value || "").trim();
  const port = (document.getElementById('settings-smtp-port')?.value || "").trim();
  const username = (document.getElementById('settings-smtp-user')?.value || "").trim();
  const password = (document.getElementById('settings-smtp-pass')?.value || "").trim();
  const senderEmail = (document.getElementById('settings-smtp-from')?.value || "").trim();
  const notifyEmail = (document.getElementById('settings-smtp-to')?.value || "").trim();

  smtpConfig = { host, port, username, password, senderEmail, notifyEmail };
  localStorage.setItem('ioa_smtp_config', JSON.stringify(smtpConfig));

  checkSmtpConfigBadge();
  showToast("SMTP settings saved successfully!", "success");
}

async function sendSmtpEmail(toEmail, subject, htmlBody) {
  if (!smtpConfig.host || !smtpConfig.username || !smtpConfig.password || !smtpConfig.senderEmail) {
    console.warn("SMTP credentials not configured.");
    return false;
  }

  if (typeof Email === 'undefined') {
    console.error("SMTP.js library not loaded.");
    return false;
  }

  try {
    const result = await Email.send({
      Host: smtpConfig.host,
      Port: smtpConfig.port || "587",
      Username: smtpConfig.username,
      Password: smtpConfig.password,
      To: toEmail,
      From: smtpConfig.senderEmail,
      Subject: subject,
      Body: htmlBody
    });

    console.log("SMTP.js response:", result);
    return result === "OK";
  } catch (err) {
    console.error("SMTP.js error:", err);
    return false;
  }
}

async function testSmtpNotification() {
  if (!smtpConfig.host || !smtpConfig.username || !smtpConfig.password || !smtpConfig.senderEmail || !smtpConfig.notifyEmail) {
    showToast("Please fill in all SMTP fields and save first.", "warning");
    return;
  }

  showToast("Sending test SMTP email...", "info");

  const testHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #6366f1; border-radius: 12px; background-color: #ffffff; text-align: center; color: #1e293b;">
      <h2 style="color: #6366f1; margin-top: 0;">SMTP Test Connection Successful!</h2>
      <p style="font-size: 15px; color: #475569; line-height: 1.6;">Your SMTP settings are configured correctly. The Intelligent Order Assistant will now be able to dispatch real-time tracking emails for order status updates.</p>
      <div style="margin-top: 20px; font-size: 12px; color: #94a3b8;">
        Sent to: ${smtpConfig.notifyEmail} | Sender: ${smtpConfig.senderEmail}<br/>
        Time: ${new Date().toLocaleString()}
      </div>
    </div>
  `;

  const success = await sendSmtpEmail(smtpConfig.notifyEmail, "SMTP Test Notification Success", testHtml);
  if (success) {
    showToast(`Test SMTP email sent to ${smtpConfig.notifyEmail} ✓`, "success");
  } else {
    showToast("SMTP delivery failed. Check console logs and host settings.", "danger");
  }
}

// --- REAL EMAIL SENDER (called after every order) ---
async function sendRealOrderEmail(orderId, custName, itemsLog, deliveryOption, total, shippingAddress, recipientEmail) {
  // Build styled HTML table for the email body
  let rowsHtml = "";
  itemsLog.forEach((item, i) => {
    const bg = i % 2 === 0 ? "#f9fafb" : "#ffffff";
    rowsHtml += `<tr style="background:${bg};"><td style="padding:8px;border:1px solid #e5e7eb;text-align:center;">${item.sno}</td><td style="padding:8px;border:1px solid #e5e7eb;">${item.name}</td><td style="padding:8px;border:1px solid #e5e7eb;text-align:center;">${item.qty}</td></tr>`;
  });

  const orderTable = `
    <table border="1" style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;margin-top:15px;margin-bottom:15px;">
      <thead>
        <tr style="background-color:#6366f1;color:#ffffff;">
          <th style="padding:10px;border:1px solid #4f46e5;text-align:center;">Serial Number</th>
          <th style="padding:10px;border:1px solid #4f46e5;text-align:left;">Item Name</th>
          <th style="padding:10px;border:1px solid #4f46e5;text-align:center;">Quantity</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>`;

  const totalFormatted = `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const isSmtpReady = smtpConfig.host && smtpConfig.username && smtpConfig.password && smtpConfig.senderEmail;

  if (isSmtpReady) {
    const subject = `Order Confirmation & Invoice Details: ${orderId}`;
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
        <div style="text-align: center; border-bottom: 2px solid #6366f1; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #6366f1; margin: 0; font-size: 24px;">Intelligent Order Assistant</h2>
          <p style="color: #64748b; margin: 5px 0 0 0; font-size: 14px;">Hoshō Digital Storefront</p>
        </div>
        <p style="font-size: 16px; line-height: 1.5;">Dear <strong>${custName}</strong>,</p>
        <p style="font-size: 14px; line-height: 1.5; color: #475569;">Thank you for placing order <strong>${orderId}</strong> via our chat assistant. Your order is now <strong>Pending</strong> processing.</p>
        
        <h3 style="color: #1e293b; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; margin-top: 25px;">Order Summary</h3>
        ${orderTable}
        
        <table style="width: 100%; font-size: 14px; color: #475569; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 4px 0;"><strong>Delivery Option:</strong></td>
            <td style="text-align: right;">${deliveryOption}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Shipping Address:</strong></td>
            <td style="text-align: right;">${shippingAddress}</td>
          </tr>
          <tr style="border-top: 1px solid #e2e8f0; font-size: 16px; color: #1e293b;">
            <td style="padding: 10px 0;"><strong>Total Paid (incl. tax):</strong></td>
            <td style="text-align: right; color: #6366f1;"><strong>${totalFormatted}</strong></td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #f8fafc; border-radius: 8px; font-size: 12px; color: #64748b; text-align: center; border: 1px solid #f1f5f9;">
          You can track your shipment status live in the Order Tracker panel.<br/>
          &copy; 2026 Hoshō Digital. All rights reserved.
        </div>
      </div>
    `;

    // 1. Send to Customer
    if (recipientEmail) {
      await sendSmtpEmail(recipientEmail, subject, htmlContent);
    }
    // 2. Send to Admin
    if (smtpConfig.notifyEmail && smtpConfig.notifyEmail !== recipientEmail) {
      const adminSubject = `New Order Placement Alert: ${orderId}`;
      const adminHtmlContent = htmlContent.replace(`Dear <strong>${custName}</strong>`, `Dear Admin`).replace(`Thank you for placing`, `An order has been placed by ${custName} for`);
      await sendSmtpEmail(smtpConfig.notifyEmail, adminSubject, adminHtmlContent);
    }
    showToast(`Order confirmation email sent via SMTP!`, "success");
    return;
  }

  if (!emailJSConfig.serviceId || !emailJSConfig.templateId || !emailJSConfig.publicKey) {
    // EmailJS not configured — silently skip
    return;
  }

  const targets = [];
  if (emailJSConfig.notifyEmail) targets.push(emailJSConfig.notifyEmail);
  if (recipientEmail && recipientEmail !== emailJSConfig.notifyEmail) targets.push(recipientEmail);

  for (const toEmail of targets) {
    try {
      await emailjs.send(emailJSConfig.serviceId, emailJSConfig.templateId, {
        to_email: toEmail,
        order_id: orderId,
        customer_name: custName,
        order_table: orderTable,
        total_amount: totalFormatted,
        delivery_option: deliveryOption,
        shipping_address: shippingAddress
      });
      console.log(`Order email sent to ${toEmail} for ${orderId}`);
    } catch (err) {
      console.error(`Failed to send email to ${toEmail}:`, err);
    }
  }
}

// --- UI TAB NAVIGATION ---
function switchMainTab(tab) {
  // Sidebar tab clicking switches left/right depending on context
  if (tab === 'chat') switchLeftTab('chat');
  else if (tab === 'catalog') switchLeftTab('catalog');
  else if (tab === 'history') switchLeftTab('history');
  else if (tab === 'settings') switchRightTab('settings');
}

function switchLeftTab(tabId) {
  document.querySelectorAll('.column-left .tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.column-left .panel-content').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.side-nav .nav-btn').forEach(btn => btn.classList.remove('active'));

  const tabBtn = document.getElementById(`left-tab-${tabId}`);
  if (tabBtn) tabBtn.classList.add('active');

  const content = document.getElementById(`left-content-${tabId}`);
  if (content) content.classList.add('active');

  const navBtn = document.getElementById(`nav-btn-${tabId}`);
  if (navBtn) navBtn.classList.add('active');

  const panelTitle = document.getElementById('left-panel-title');
  if (tabId === 'chat') panelTitle.innerText = "Customer Chat Terminal";
  else if (tabId === 'catalog') panelTitle.innerText = "Product Recommendations";
  else if (tabId === 'history') panelTitle.innerText = "Order History & Tracker";
}

function switchRightTab(tabId) {
  document.querySelectorAll('.column-right .tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.column-right .panel-content').forEach(p => p.classList.remove('active'));

  const tabBtn = document.getElementById(`right-tab-${tabId}`);
  if (tabBtn) tabBtn.classList.add('active');

  const content = document.getElementById(`right-content-${tabId}`);
  if (content) content.classList.add('active');

  if (tabId === 'settings') {
    document.querySelectorAll('.side-nav .nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('nav-btn-settings').classList.add('active');
  }
}

// --- UI TOAST NOTIFICATION ---
function showToast(message, type = "info") {
  const container = document.getElementById('toast-container-box');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerText = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// --- RENDER FUNCTIONS ---
function renderCatalog() {
  const grid = document.getElementById('product-catalog-grid');
  grid.innerHTML = "";

  // Categorize products for layout
  db.products.forEach(p => {
    const isLow = p.StockLevel <= p.ReorderPoint;
    const card = document.createElement('div');
    card.className = "product-card";
    card.innerHTML = `
      <span class="product-category">${p.Category}</span>
      <div class="product-card-img-container">
        <img src="${p.Image || 'images/tv.png'}" class="product-card-img" alt="${p.Name}">
      </div>
      <h3 class="product-name" title="${p.Name}">${p.Name}</h3>
      <div class="product-card-rating-container">
        <span>★</span> <span>${p.Rating || '4.0'}</span> <span class="product-card-rating-text">(${p.ReviewsCount || '0'} reviews)</span>
      </div>
      <div class="product-footer">
        <span class="product-price">₹${p.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        ${p.StockLevel === 0
          ? `<span class="product-stock" style="color:var(--color-warning); border: 1px solid var(--color-warning); padding: 2px 6px; border-radius: 4px; font-weight:700;">Out of Stock</span>`
          : p.StockLevel < 5
            ? `<span class="product-stock low" style="color:var(--color-danger); border: 1px solid var(--color-danger); padding: 2px 6px; border-radius: 4px; font-weight:700;">Only ${p.StockLevel} left!</span>`
            : `<span class="product-stock" style="border: 1px solid var(--color-success); color: var(--color-success); padding: 2px 6px; border-radius: 4px;">In Stock</span>`
        }
      </div>
      <div style="display: flex; gap: 8px; align-items: center; margin-top: 4px;">
        <button class="product-details-btn" onclick="showProductFeaturesModal('${p.ProductID}')" style="flex: 1;">View Features</button>
        <button class="add-cart-btn" title="${p.StockLevel === 0 ? 'Out of Stock' : 'Buy via Chat'}" style="flex-shrink: 0; ${p.StockLevel === 0 ? 'opacity:0.4; cursor:not-allowed; pointer-events:none;' : ''}" ${p.StockLevel === 0 ? '' : `onclick="triggerCatalogBuy('${p.ProductID}')"`}>
          <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill: white;"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function triggerCatalogBuy(prodId) {
  const prod = db.products.find(p => p.ProductID === prodId);
  switchLeftTab('chat');
  sendQuickMessage(`I want to order ${prod.Name}`);
}

function renderInventory() {
  const rows = document.getElementById('inventory-table-rows');
  rows.innerHTML = "";

  db.products.forEach(p => {
    const isLow = p.StockLevel <= p.ReorderPoint;
    const isCritical = p.StockLevel <= 5;

    let statusClass = "normal";
    let statusText = "In Stock";

    if (isCritical) {
      statusClass = "critical";
      statusText = "Critical Stock";
    } else if (isLow) {
      statusClass = "warning";
      statusText = "Restock Alert";
    }

    const pct = Math.min(100, Math.max(0, (p.StockLevel / 150) * 100)); // normalized against max stock scale 150

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight: 500;">${p.Name}</td>
      <td>${p.Category}</td>
      <td>
        <div class="inventory-progress-container">
          <span style="font-weight: 600; width: 24px; text-align:right;">${p.StockLevel}</span>
          <div class="inventory-progress-bar">
            <div class="inventory-progress-fill ${statusClass}" style="width: ${pct}%"></div>
          </div>
        </div>
      </td>
      <td>
        <span class="order-status-badge ${statusClass}">${statusText}</span>
      </td>
    `;
    rows.appendChild(tr);
  });

  // Calculate stock alert messages
  const alertsCount = db.products.filter(p => p.StockLevel <= p.ReorderPoint).length;
  const alertCardValue = document.getElementById('stat-alerts');
  if (alertsCount > 0) {
    alertCardValue.innerText = `${alertsCount} Items Low`;
    alertCardValue.style.color = "var(--color-danger)";
  } else {
    alertCardValue.innerText = "No Alerts";
    alertCardValue.style.color = "var(--color-success)";
  }
}

function renderHistory() {
  const container = document.getElementById('order-history-list');
  if (!container) return;
  container.innerHTML = "";

  let ordersToRender = db.orders;
  if (userRole === "customer") {
    ordersToRender = db.orders.filter(o => o.CustomerID === activeCustomer);
  }

  // Sort orders descending
  const sortedOrders = [...ordersToRender].sort((a, b) => new Date(b.OrderDate) - new Date(a.OrderDate));

  sortedOrders.forEach(order => {
    const items = db.orderItems.filter(oi => oi.OrderID === order.OrderID);

    let progressPct = 0;
    let stepActive = [false, false, false, false, false];

    switch (order.Status) {
      case "Pending":
        progressPct = 0;
        stepActive = [true, false, false, false, false];
        break;
      case "Processing":
        progressPct = 25;
        stepActive = [true, true, false, false, false];
        break;
      case "Shipped":
        progressPct = 50;
        stepActive = [true, true, true, false, false];
        break;
      case "Out for Delivery":
        progressPct = 75;
        stepActive = [true, true, true, true, false];
        break;
      case "Delivered":
        progressPct = 100;
        stepActive = [true, true, true, true, true];
        break;
      default: // Cancelled / Returned
        progressPct = 0;
        stepActive = [false, false, false, false, false];
    }

    const card = document.createElement('div');
    card.className = "order-item-card";

    // Generate order item table lines
    let itemsRows = "";
    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      itemsRows += `
        <tr>
          <td style="color: var(--text-secondary);">${prod ? prod.Name : "Unknown Item"} (x${oi.Quantity})</td>
          <td class="amount">₹${oi.Subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
      `;
    });

    const isCancelable = ["Pending", "Processing"].includes(order.Status);
    const isReturnable = order.Status === "Delivered";
    const statusClass = order.Status.toLowerCase().replace(/\s+/g, '-');

    card.innerHTML = `
      <div class="order-header">
        <div>
          <span class="order-id">${order.OrderID}</span>
          <div class="order-date">${order.OrderDate}</div>
        </div>
          <span class="order-status-badge ${statusClass}">${order.Status}</span>
      </div>
      
      <table class="order-details-table">
        ${itemsRows}
        <tr style="border-top: 1px solid rgba(255, 255, 255, 0.05);">
          <td style="padding-top: 10px; font-weight: 500;">Total (incl. tax)</td>
          <td class="amount" style="padding-top: 10px; font-size: 15px; color: var(--color-accent);">₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        </tr>
      </table>
      
      ${order.Status !== "Cancelled" && order.Status !== "Returned" ? `
      <!-- Stepper Progress -->
      <div class="tracking-stepper">
        <div class="step-bar-progress" style="width: ${progressPct}%"></div>
        <div class="tracking-step ${stepActive[0] ? 'active' : ''} ${order.Status === 'Pending' ? 'current' : ''}">
          <div class="step-node"></div>
          <span class="step-label">Placed</span>
        </div>
        <div class="tracking-step ${stepActive[1] ? 'active' : ''} ${order.Status === 'Processing' ? 'current' : ''}">
          <div class="step-node"></div>
          <span class="step-label">Process</span>
        </div>
        <div class="tracking-step ${stepActive[2] ? 'active' : ''} ${order.Status === 'Shipped' ? 'current' : ''}">
          <div class="step-node"></div>
          <span class="step-label">Shipped</span>
        </div>
        <div class="tracking-step ${stepActive[3] ? 'active' : ''} ${order.Status === 'Out for Delivery' ? 'current' : ''}">
          <div class="step-node"></div>
          <span class="step-label">Out for Delivery</span>
        </div>
        <div class="tracking-step ${stepActive[4] ? 'active' : ''} ${order.Status === 'Delivered' ? 'current' : ''}">
          <div class="step-node"></div>
          <span class="step-label">Delivered</span>
        </div>
      </div>
      ` : ''}

      <!-- Order Actions -->
      <div class="order-actions">
        <button class="order-action-btn btn-cancel ${!isCancelable ? 'disabled' : ''}" onclick="requestCancelFromTracker('${order.OrderID}')">Cancel Order</button>
        <button class="order-action-btn btn-modify ${!isCancelable ? 'disabled' : ''}" onclick="requestModifyFromTracker('${order.OrderID}')" style="border-color: var(--color-accent); color: var(--color-accent);">Modify Order</button>
        <button class="order-action-btn btn-return ${!isReturnable ? 'disabled' : ''}" onclick="requestReturnFromTracker('${order.OrderID}')" style="border-color: var(--color-warning); color: var(--color-warning);">Return / Refund</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderEmailLogs() {
  const container = document.getElementById('email-logs-list');
  if (!container) return;
  container.innerHTML = "";

  const sortedLogs = [...db.emailLogs].sort((a, b) => new Date(b.SentAt) - new Date(a.SentAt));

  sortedLogs.forEach(log => {
    const isAdmin = log.RecipientEmail === "admin.sales@hoshodigital.com";
    const badgeClass = isAdmin ? "admin" : "customer";
    const badgeLabel = isAdmin ? "To: Admin" : "To: Customer";
    const subjectText = log.Subject || (isAdmin ? "New Order Placement Alert" : "Order Confirmation & Invoice Details");

    const card = document.createElement('div');
    card.className = "email-log-card";
    card.id = `log-card-${log.EmailLogID}`;
    card.innerHTML = `
      <div class="email-log-header" onclick="toggleEmailLogCollapse('${log.EmailLogID}')">
        <div>
          <div class="email-log-subject">📧 ${subjectText}</div>
          <span class="email-log-recipient">Recip: ${log.RecipientEmail} <span class="email-recipient-badge ${badgeClass}">${badgeLabel}</span></span>
        </div>
        <div class="email-log-time">${log.SentAt}</div>
      </div>
      <div class="email-log-body-container">
        <div class="email-log-body">${log.EmailBody}</div>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleEmailLogCollapse(logId) {
  const card = document.getElementById(`log-card-${logId}`);
  if (card) {
    const isOpen = card.classList.contains('open');
    document.querySelectorAll('.email-log-card').forEach(c => c.classList.remove('open'));
    if (!isOpen) card.classList.add('open');
  }
}

function renderAnalytics() {
  // Stats
  let totalRevenue = 0;
  let totalOrders = 0;

  db.orders.forEach(order => {
    if (order.Status !== "Cancelled" && order.Status !== "Returned") {
      totalRevenue += order.TotalAmount;
      totalOrders++;
    }
  });

  document.getElementById('stat-revenue').innerText = `₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('stat-orders').innerText = totalOrders;

  // Average feedback rating
  let sumRating = 0;
  db.feedback.forEach(f => sumRating += f.Rating);
  const avgRating = db.feedback.length > 0 ? (sumRating / db.feedback.length).toFixed(1) : "0.0";
  document.getElementById('stat-rating').innerText = `${avgRating} ★`;

  // Plot Sparkline SVG (last 7 revenue orders)
  const sparklineOrders = [...db.orders]
    .filter(o => o.Status !== "Cancelled" && o.Status !== "Returned")
    .sort((a, b) => new Date(a.OrderDate) - new Date(b.OrderDate))
    .slice(-7);

  if (sparklineOrders.length > 1) {
    const minVal = Math.min(...sparklineOrders.map(o => o.TotalAmount)) * 0.9;
    const maxVal = Math.max(...sparklineOrders.map(o => o.TotalAmount)) * 1.1;
    const width = 500;
    const height = 130;
    const padding = 15;

    let pathD = "";
    let areaD = "";

    sparklineOrders.forEach((o, idx) => {
      const x = padding + (idx * (width - 2 * padding) / (sparklineOrders.length - 1));
      const y = height - padding - ((o.TotalAmount - minVal) * (height - 2 * padding) / (maxVal - minVal));
      if (idx === 0) {
        pathD = `M ${x} ${y}`;
        areaD = `M ${x} ${height} L ${x} ${y}`;
      } else {
        pathD += ` L ${x} ${y}`;
        areaD += ` L ${x} ${y}`;
      }
      if (idx === sparklineOrders.length - 1) {
        areaD += ` L ${x} ${height} Z`;
      }
    });

    document.getElementById('sparkline-line-path').setAttribute('d', pathD);
    document.getElementById('sparkline-area-path').setAttribute('d', areaD);
  }
}

// --- CHAT SYSTEM LOGIC ---
function addChatMessage(sender, text, timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) {
  const container = document.getElementById('chat-history-list');
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;

  const content = sender === 'bot' ? formatTextToHtml(text) : text;

  msg.innerHTML = `
    <div class="message-meta">${sender === 'bot' ? 'Assistant' : 'You'} • ${timestamp}</div>
    <div class="message-bubble">${content}</div>
  `;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;

  // Store chat message in session logs
  chatHistory.push({ role: sender === 'bot' ? 'model' : 'user', parts: [{ text }] });
}

function showWelcomeMessage() {
  const welcome = "Hello! I am your <b>Intelligent Order Assistant</b> 🤖. How can I help you place, track, or cancel your orders today?";
  addChatMessage('bot', welcome);
}

function handleChatKeyPress(event) {
  if (event.key === 'Enter') {
    sendMessageFromUI();
  }
}

function sendQuickMessage(text) {
  addChatMessage('user', text);
  processUserMessage(text);
}

function sendMessageFromUI() {
  const input = document.getElementById('chat-user-input');
  const text = input.value.trim();
  if (!text) return;

  addChatMessage('user', text);
  input.value = "";

  processUserMessage(text);
}

// Intent router (Switch between Live Gemini AI and local Rules engine)
async function processUserMessage(userMessage) {
  showTypingIndicator();

  const isFeedbackStage = ["collecting_feedback_rating", "collecting_feedback_comment"].includes(orderSession.stage);

  if (!db.geminiKey || isFeedbackStage) {
    // Simulation mode
    setTimeout(() => {
      const reply = parseSimulatedIntent(userMessage);
      hideTypingIndicator();
      addChatMessage('bot', reply);
    }, 1000);
    return;
  }

  // --- Gemini mode with auto-retry ---
  const MAX_ATTEMPTS = 2;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      await queryGeminiAPI(userMessage);
      return; // success — stop here
    } catch (error) {
      console.warn(`Gemini attempt ${attempt} failed:`, error.message);

      if (attempt < MAX_ATTEMPTS) {
        // Wait 2s then retry silently
        await new Promise(resolve => setTimeout(resolve, 2000));
        continue;
      }

      // All attempts exhausted — fall back to simulation engine
      console.error("All Gemini attempts failed. Falling back to simulation.");
      hideTypingIndicator();
      try {
        const fallbackReply = parseSimulatedIntent(userMessage);
        addChatMessage('bot', fallbackReply + "\n\n<small style='color:var(--text-muted); font-size:10px;'>⚠️ AI is temporarily unavailable — using smart simulation mode. Run <b>run_app.bat</b> to restore full AI.</small>");
      } catch (e) {
        addChatMessage('bot', "I'm having trouble connecting right now. Please close the browser and double-click <b>run_app.bat</b> to restart the app.");
      }
    }
  }
}


function showTypingIndicator() {
  const container = document.getElementById('chat-history-list');
  const indicator = document.createElement('div');
  indicator.id = 'chat-typing-indicator';
  indicator.className = 'typing-indicator';
  indicator.innerHTML = `
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
    <div class="typing-dot"></div>
  `;
  container.appendChild(indicator);
  container.scrollTop = container.scrollHeight;
}

function hideTypingIndicator() {
  const indicator = document.getElementById('chat-typing-indicator');
  if (indicator) indicator.remove();
}

// --- GOOGLE GEMINI LIVE CLIENT ---
async function queryGeminiAPI(userMessage) {
  // Construct the system instruction text loaded with context
  let systemInstruction = "";

  if (userRole === "admin") {
    const allOrdersList = db.orders.map(o => {
      const customer = db.customers.find(c => c.CustomerID === o.CustomerID) || { Name: "Unknown" };
      return `- OrderID: ${o.OrderID}, Customer: ${customer.Name}, Date: ${o.OrderDate}, Status: ${o.Status}, Total: ₹${o.TotalAmount.toFixed(2)}`;
    }).join("\n");

    const feedbackList = db.feedback.map(f => {
      const customer = db.customers.find(c => c.CustomerID === f.CustomerID) || { Name: "Unknown" };
      return `- FeedbackID: ${f.FeedbackID}, Customer: ${customer.Name}, Rating: ${f.Rating}★, Comment: "${f.Comment}", Date: ${f.SubmittedAt}`;
    }).join("\n");

    const lowStockAlerts = db.products
      .filter(p => p.StockLevel <= p.ReorderPoint)
      .map(p => `- [${p.ProductID}] ${p.Name} (Stock: ${p.StockLevel}, Reorder: ${p.ReorderPoint})`)
      .join("\n");

    systemInstruction = `
    You are the Store Business Analyst Assistant for the Intelligent Order Assistant Admin portal.
    You assist the Store Administrator who has full command over order execution, inventory, and customer ratings.
    
    Store Products Inventory Context:
    ${db.products.map(p => `- [${p.ProductID}] ${p.Name} - Category: ${p.Category}, Stock: ${p.StockLevel}, Unit Price: ₹${p.UnitPrice.toFixed(2)}, Reorder Point: ${p.ReorderPoint}`).join("\n")}
    
    Store Low Stock Warnings:
    ${lowStockAlerts || "All products are sufficiently stocked."}
    
    All Store Orders Context:
    ${allOrdersList}
    
    Customer Feedback Context:
    ${feedbackList}
    
    Rules:
    1. Respond as a professional business analyst, providing structured reports, trends analyses, customer preference summaries, feedback summaries, and inventory optimization hints.
    2. Format reports beautifully using standard markdown, strong highlights, lists, and headings.
    3. If the administrator asks for order trends or revenue, compute metrics dynamically using the orders context provided.
    4. If the administrator asks about customer preferences, analyze order counts across products/categories in the orders context.
    5. If they ask about feedback or reviews, summarize average ratings and list suggestions/comments.
    6. Provide actionable recommendations on inventory optimization (e.g., restocking specific products with reorder alerts) and marketing strategies.
    7. Keep your tone professional, analytical, and supportive.
    8. CRITICAL RESPONSE LENGTH CONSTRAINT: Keep your summaries, analyses, and replies as short, precise, and to the point as possible. Avoid excessively verbose descriptions.
    `;
  } else {
    const cust = db.customers.find(c => c.CustomerID === activeCustomer) || { Name: "Guest Customer", Email: "", Phone: "", Address: "" };
    const productsList = db.products.map(p => `- [${p.ProductID}] ${p.Name} (${p.Category}) - Price: ₹${p.UnitPrice.toFixed(2)}, Rating: ${p.Rating || '4.0'}★ (${p.ReviewsCount || 0} reviews), Available Stock: ${p.StockLevel}, Features: ${p.Features || 'N/A'}`).join("\n");
    const ordersList = db.orders
      .filter(o => o.CustomerID === activeCustomer)
      .map(o => `- OrderID: ${o.OrderID}, Date: ${o.OrderDate}, Status: ${o.Status}, Total: ₹${o.TotalAmount.toFixed(2)}`)
      .join("\n");

    systemInstruction = `
    You are the Intelligent Order Assistant, a conversational customer service representative for an electronics store selling TVs, Fridges, Microwaves, and Mobile Phones in India.
    The active customer is ${cust.Name}, email: ${cust.Email || 'Not Provided'}, phone: ${cust.Phone || 'Not Provided'}, address: ${cust.Address || 'Not Provided'}.
    
    Store Product Inventory Context (Prices in INR ₹):
    ${productsList}
    
    ${cust.Name}'s Past Orders (Totals in INR ₹):
    ${ordersList}
    
    Rules:
    1. Assist users with placing new orders, recommendations, status checks, cancellations (allowed only if order is Pending/Processing), returns/refunds, and feedback.
    2. If the user asks for options, models, or what is available for a SPECIFIC category (e.g., "what TVs do you have?", "show me fridges", "available microwaves"), you MUST list all matching products from the inventory context that are in stock with their names, star ratings, and prices in INR (₹). ALWAYS append a [RECOMMENDATIONS: PROD-XXX, PROD-YYY] tag at the END of your response listing all the product IDs so the frontend can render them as interactive clickable cards. Do NOT select a single model automatically or ask for checkout details/quantities until they specify a model or confirm they want to buy a particular one.
       IMPORTANT: If the user gives a GENERAL message like "I want to buy electronics" or "I want to shop" WITHOUT specifying a category, you MUST respond with plain text ONLY listing the categories available (TVs, Fridges, Microwaves, Mobile Phones) and ask which category they are interested in. Do NOT append a [RECOMMENDATIONS] tag and do NOT show product cards for a general enquiry.
    3. ALWAYS keep track of the user's cart in your conversation. When a user chooses a specific product model, ask for quantity.
    3b. CART BUILD RULE: Once the user confirms a product and quantity (i.e., you have added at least one item to the cart), you MUST ask: "Would you like to add anything else to your cart? We also have Fridges, Microwaves, and Mobile Phones available." — BEFORE asking for delivery preference, phone, or address. Only proceed to checkout/finalization if the user says "no", "nothing", "that's all", "proceed", "checkout", or similar. If they say yes or name another item, add it to the cart and ask again after each new addition.
    4. Recommendation Strategy: If they ask for recommendations (e.g. 'reccommend some products' or similar), look at their past orders. If they have bought a TV, suggest the Sony HT-S20R Dolby Soundbar (PROD-010). If they bought a Fridge, suggest a Microwave (like PROD-008). If they have no history, recommend popular items like Apple iPhone 15 Pro Max (PROD-011) or LG 65 inch OLED TV (PROD-002) as top-rated items.
       CRITICAL: Whenever you recommend any products, you MUST append a special tag at the end of your response: [RECOMMENDATIONS: PROD-XXX, PROD-YYY] (where PROD-XXX and PROD-YYY are the exact ProductIDs you are recommending). The frontend will automatically transform this tag into interactive glassmorphic product card grids!
    5. Feature Details Strategy: If the user asks for features, specifications, or description of a product (e.g. 'features of PROD-001', 'specs of LG TV', 'tell me about the iPhone'), you MUST output a detailed description of features, unit price, and star rating out of 5 stars based on the product context, and ask if they would like to buy it.
    5b. CRITICAL PRIVACY RULE: NEVER display internal product IDs (e.g. PROD-001, PROD-002) in your text responses to customers. Product IDs are for internal system use only. Use only the product name when speaking to customers. The [RECOMMENDATIONS: ...] tag is allowed since the frontend hides it — but never write "PROD-XXX" in visible text.
    6. CRITICAL RULE FOR ORDER FINALIZATION:
       Before placing the order and checking out, you MUST verify if the customer has a registered Phone number and Shipping Address.
       If the phone is "Not Provided" or empty/blank, you MUST ask for it.
       If the address is "Not Provided" or empty/blank, you MUST ask for it.
       Do NOT show the final invoice or say "YOUR ORDER HAS BEEN PLACED SUCCESSFULLY" until both Phone and Address have been provided by the user in this conversation.
       Once both are provided, you must output a structured final order summary containing an HTML table exactly in the format:
       <table>
         <tr><th>Serial Number</th><th>Item Name</th><th>Quantity</th></tr>
         <tr><td>1</td><td>[Product Name]</td><td>[Quantity]</td></tr>
       </table>
       And include the confirmation phrases:
       - "YOUR ORDER HAS BEEN PLACED SUCCESSFULLY"
       - "Delivery preferred: [Standard/Express/Next-Day]"
       - "Shipping address: [Address]"
       - "Phone number: [Phone]"
       Specify the calculated pricing in Indian Rupees (₹) showing subtotal, delivery charge, and final total. No tax or GST should be added (Tax/GST is 0%).
       Delivery rates: Standard (₹0), Express (₹500), Next-Day (₹1,000).
       Tax is 0% GST (do not calculate or add tax).
       The frontend script will scan your response, automatically deduct stock, record the order in localStorage, trigger the email simulator log, and pop up a visual invoice.
    7. Cancel Order Rule: When the user requests to cancel an order, check their past orders in context. If multiple cancelable orders (Pending/Processing status only) exist, ask them to specify the Order ID first. If one exists, you MUST ask: "Are you sure you want to cancel order [OrderID]?" to confirm. Only output the confirmation "ORDER [OrderID] HAS BEEN CANCELLED" after they confirm with yes.
    8. Return/Refund Request Rule: If they request a return or refund, verify the order status is Delivered. Ask for confirmation first. Once confirmed, output: "ORDER [OrderID] HAS BEEN RETURNED. A refund request has been created. A courier partner will coordinate the return pickup within 2-3 business days. The refund will be credited to your account within 3-5 business days."
    9. Modify Order Rule: If they request to modify an order (only if Pending/Processing), select the order (if multiple), then ask what they want to change: 1) Change quantity of items, 2) Update shipping address, 3) Add new item, 4) Remove an item. Guide them through the details. When quantity, address, item is added or item is removed, output: "ORDER [OrderID] HAS BEEN MODIFIED" followed by the specific modification details (e.g. "Shipping address updated to [New Address]", "[Product Name] quantity updated to [NewQty]", "Added [Qty] of [Product Name]", or "Removed [Product Name]") so the frontend can capture it.
    10. Reorder Rule: If the user says "Reorder [OrderID]", extract the ID, verify it exists in their past orders, check if stock is available, load its items into the cart, and proceed to ask for their preferred delivery option.
    11. Scoped History Rule: When the user asks for "past orders" or "order history", list their orders from the past orders context including Order ID, Date, status, and the list of item names and quantities. For each order in history, mention that they can reorder items by typing "Reorder [OrderID]".
    12. Status & Tracking Rule: If they ask about status, report it accurately. Valid statuses include Pending, Processing, Shipped, Out for Delivery, and Delivered.
    13. Feedback Strategy: After confirming an order, ask the user to share their feedback on their ordering experience.
    14. If the user attempts to buy or order a specific product that is not in the database/inventory context, you MUST explicitly state that the requested product is not in the list, detect its category, and list all available options for that category from the inventory context with their names and prices, then append a [RECOMMENDATIONS: PROD-XXX, PROD-YYY] tag. Ask the user to choose. Do not proceed to checkout.
    15. Maintain a professional, polite, and helpful tone. Wrap all HTML tags correctly.
    16. CRITICAL RESPONSE LENGTH CONSTRAINT: Keep your replies short, precise, and to the point. Answer questions directly without extra preamble or unnecessary conversational filler. Keep paragraphs short (maximum 2 sentences).
    `;
  }

  // All Gemini calls go through the LOCAL PROXY (proxy.py on port 8001).
  // The real API key lives ONLY in the server-side .env file and is NEVER
  // sent to or stored in the browser. The browser cannot see the key.
  const PROXY_URL = "http://localhost:8001/gemini";

  let history = [];
  let lastRole = null;
  const rawHistory = chatHistory.slice(-10);
  for (const turn of rawHistory) {
    if (turn.role !== lastRole) {
      history.push(turn);
      lastRole = turn.role;
    }
  }
  if (history.length > 0 && history[0].role === 'model') {
    history.shift();
  }

  const payload = {
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    contents: history
  };

  const response = await fetch(PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error(`Proxy/API returned HTTP ${response.status}`);
  }

  const result = await response.json();
  const botText = result.candidates[0].content.parts[0].text;

  hideTypingIndicator();
  addChatMessage('bot', botText);

  // Post-Process LLM text to sync with Database!
  syncLlmResultWithDb(botText);
}

// Generate inline product cards HTML for chat recommendations
function getProductCardsHTML(productIds) {
  let html = '<div class="chat-products-grid">';
  productIds.forEach(id => {
    const p = db.products.find(prod => prod.ProductID === id.trim().toUpperCase());
    if (p) {
      html += `
        <div class="chat-product-card">
          <span class="chat-product-category">${p.Category}</span>
          <div class="chat-product-img-container">
            <img src="${p.Image || 'images/tv.png'}" class="chat-product-img" alt="${p.Name}">
          </div>
          <h4 class="chat-product-name" title="${p.Name}">${p.Name}</h4>
          <div class="chat-product-rating">
            ★ ${p.Rating || '4.0'} <span style="font-size:9px; color:var(--text-muted);">(${p.ReviewsCount || '0'})</span>
          </div>
          <div style="margin-top:auto; display:flex; flex-direction:column; gap:4px;">
            <span class="chat-product-price">₹${p.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <span style="font-size:10px; font-weight:700; color:${p.StockLevel === 0 ? 'var(--color-warning)' : p.StockLevel < 5 ? 'var(--color-danger)' : 'var(--color-success)'};">
              ${p.StockLevel === 0 ? 'Out of Stock' : p.StockLevel < 5 ? `Only ${p.StockLevel} left!` : 'In Stock'}
            </span>
            <button class="chat-product-buy-btn" onclick="sendQuickMessage('I want to order the ${p.Name}')" ${p.StockLevel === 0 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>Buy Now</button>
          </div>
        </div>
      `;
    }
  });
  html += '</div>';
  return html;
}

// Convert Gemini Markdown text to HTML tags
function formatTextToHtml(text) {
  if (!text) return "";

  let processedText = text;

  // Product cards are ONLY rendered when Gemini explicitly outputs the
  // [RECOMMENDATIONS: PROD-XXX, PROD-YYY] tag. No auto-detection.
  // This prevents cards from appearing on general/intro bot replies.

  let formatted = processedText
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.*?)\*/g, '<i>$1</i>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');

  // Handle [RECOMMENDATIONS: PROD-010, PROD-002]
  const recRegex = /\[RECOMMENDATIONS:\s*([^\]]+)\]/gi;
  formatted = formatted.replace(recRegex, (match, idsStr) => {
    const ids = idsStr.split(',').map(s => s.trim().toUpperCase());
    return getProductCardsHTML(ids);
  });

  return formatted;
}

// Helper to match a product from query (Product ID, specific name, or category)
function findProductFromQuery(query) {
  if (!query) return null;
  const products = db.products || [];

  // Normalize strings by lowercasing and stripping non-alphanumeric chars
  const normalize = (str) => str ? str.toLowerCase().replace(/[^a-z0-9]/g, "") : "";

  const normQuery = normalize(query);
  const cleanQuery = query.replace(/(buy|order|purchase|shop|want to|please|get|a|the|some)\s+/g, '').trim();

  // If cleanQuery is exactly a category term, we return null to trigger listing options
  const categoryTerms = ["tv", "tvs", "television", "televisions", "fridge", "fridges", "refrigerator", "refrigerators", "microwave", "microwaves", "oven", "ovens", "phone", "phones", "mobile", "mobiles"];
  if (categoryTerms.includes(cleanQuery.toLowerCase())) {
    return null;
  }

  // 1. Match specific Product ID (e.g. prod-001)
  for (const p of products) {
    if (p.ProductID) {
      const normId = normalize(p.ProductID);
      if (normId && normQuery.includes(normId)) {
        return p;
      }
    }
  }

  // 2. Match exact full name in query
  for (const p of products) {
    if (p.Name) {
      const normName = normalize(p.Name);
      if (normName && normQuery.includes(normName)) {
        return p;
      }
    }
  }

  // 3. Match search tokens (all words) in product name
  const queryWords = cleanQuery.toLowerCase().split(/\s+/).filter(w => w.length >= 2 && w !== "and" && w !== "with");
  if (queryWords.length > 0) {
    for (const p of products) {
      if (p.Name) {
        const lowerName = p.Name.toLowerCase();
        // Check if all query words are present in the product name
        const matchAll = queryWords.every(word => lowerName.includes(word));
        if (matchAll) {
          return p;
        }
      }
    }
  }

  return null;
}

// Helper to extract product name from user request
function extractRequestedProduct(msg) {
  if (!msg) return "";
  let cleaned = msg.replace(/^(please\s+|can\s+you\s+|could\s+you\s+|i\s+would\s+like\s+to\s+|i'd\s+like\s+to\s+)/i, '');
  cleaned = cleaned.replace(/^(i\s+want\s+to\s+buy|i\s+want\s+to\s+order|i\s+want\s+to\s+get|buy\s+a|order\s+a|buy|order|purchase|get|want|need)\s+/i, '');
  cleaned = cleaned.replace(/^(a|the|some)\s+/i, '');
  return cleaned.trim();
}

// --- NLP SIMULATED BOT ENGINE (FALLBACK) ---
function parseSimulatedIntent(msg) {
  const query = msg.toLowerCase();

  // --- MULTI-STEP FLOW STAGE INTERCEPTORS ---

  // D. Feedback collection stages (US12)
  if (orderSession.stage === "collecting_feedback_rating") {
    const stars = parseInt(query.replace(/\D/g, ''));
    if (isNaN(stars) || stars < 1 || stars > 5) {
      return "Please enter a valid rating number between 1 and 5 stars:";
    }
    orderSession.feedbackRating = stars;
    orderSession.stage = "collecting_feedback_comment";
    return `Thank you for rating us ${stars} stars! Please share any additional suggestions or feedback comments with us (or type <b>'skip'</b> to finish):`;
  }

  if (orderSession.stage === "collecting_feedback_comment") {
    const comment = msg.trim();
    const rating = orderSession.feedbackRating || 5;
    const orderId = orderSession.feedbackOrderId || "";
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

    db.feedback.push({
      FeedbackID: `FB-${db.feedback.length + 1001}`,
      CustomerID: activeCustomer,
      OrderID: orderId,
      Rating: rating,
      Comment: (comment.toLowerCase() === 'skip' || !comment) ? "Feedback submitted via chat rating terminal." : comment,
      SubmittedAt: nowStr
    });

    saveDatabase();
    renderAnalytics();

    orderSession.stage = "idle";
    orderSession.feedbackOrderId = null;
    orderSession.feedbackRating = null;

    return `Thank you! Your feedback has been recorded successfully. We appreciate your insights to optimize our electronic commerce experience. How else can I assist you?`;
  }

  // A. Cancellation stages
  if (orderSession.stage === "cancel_select") {
    if (query === "exit" || query === "abort" || query === "cancel") {
      orderSession.stage = "idle";
      orderSession.cancelTargetOrderId = null;
      return "Cancellation request aborted.";
    }
    const matchId = query.match(/ord-\d+/i);
    if (!matchId) {
      return "Invalid entry. Please enter a valid Order ID (e.g. ORD-1016) from your cancelable list, or type 'exit' to abort.";
    }
    const targetId = matchId[0].toUpperCase();
    const eligible = db.orders.find(o => o.OrderID === targetId && o.CustomerID === activeCustomer && ["Pending", "Processing"].includes(o.Status));
    if (!eligible) {
      return `Order <b>${targetId}</b> is not eligible for cancellation or does not exist. Please enter an Order ID from your pending/processing orders, or type 'exit'.`;
    }
    orderSession.cancelTargetOrderId = targetId;
    orderSession.stage = "cancel_confirm";
    return `Are you sure you want to cancel order <b>${targetId}</b> for a total refund of ₹${eligible.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}? (Reply <b>Yes</b> to confirm or <b>No</b> to abort)`;
  }

  if (orderSession.stage === "cancel_confirm") {
    const isYes = query === "yes" || query === "confirm" || query === "y" || query === "ok";
    const isNo = query === "no" || query === "abort" || query === "n" || query === "exit";

    if (isYes) {
      const orderId = orderSession.cancelTargetOrderId;
      cancelOrderDatabase(orderId);
      orderSession.stage = "idle";
      orderSession.cancelTargetOrderId = null;
      return `ORDER ${orderId} HAS BEEN CANCELLED. The stock levels have been restored in the store inventory and refund has been initiated to your card.`;
    } else if (isNo) {
      orderSession.stage = "idle";
      orderSession.cancelTargetOrderId = null;
      return "Cancellation aborted.";
    } else {
      return "Please reply <b>Yes</b> to confirm cancellation or <b>No</b> to abort.";
    }
  }

  // B. Return stages
  if (orderSession.stage === "return_select") {
    if (query === "exit" || query === "abort" || query === "cancel") {
      orderSession.stage = "idle";
      orderSession.returnTargetOrderId = null;
      return "Return request aborted.";
    }
    const matchId = query.match(/ord-\d+/i);
    if (!matchId) {
      return "Invalid entry. Please enter a valid Delivered Order ID (e.g. ORD-1001), or type 'exit' to abort.";
    }
    const targetId = matchId[0].toUpperCase();
    const eligible = db.orders.find(o => o.OrderID === targetId && o.CustomerID === activeCustomer && o.Status === "Delivered");
    if (!eligible) {
      return `Order <b>${targetId}</b> is not eligible for return or does not exist. Please enter a Delivered Order ID from your history, or type 'exit'.`;
    }
    orderSession.returnTargetOrderId = targetId;
    orderSession.stage = "return_confirm";
    return `Are you sure you want to return order <b>${targetId}</b>? (Reply <b>Yes</b> to confirm or <b>No</b> to abort)`;
  }

  if (orderSession.stage === "return_confirm") {
    const isYes = query === "yes" || query === "confirm" || query === "y" || query === "ok";
    const isNo = query === "no" || query === "abort" || query === "n" || query === "exit";

    if (isYes) {
      const orderId = orderSession.returnTargetOrderId;
      returnReturnRequest(orderId);
      orderSession.stage = "idle";
      orderSession.returnTargetOrderId = null;
      return `ORDER ${orderId} HAS BEEN RETURNED. A refund request has been created. A courier partner will coordinate the return pickup within 2-3 business days. The refund will be credited to your account within 3-5 business days.`;
    } else if (isNo) {
      orderSession.stage = "idle";
      orderSession.returnTargetOrderId = null;
      return "Return request aborted.";
    } else {
      return "Please reply <b>Yes</b> to confirm return or <b>No</b> to abort.";
    }
  }

  // C. Modification stages
  if (orderSession.stage === "modifying") {
    if (query === "exit" || query === "abort" || query === "cancel") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      return "Modification aborted.";
    }
    const matchId = query.match(/ord-\d+/i);
    if (!matchId) {
      return "Invalid entry. Please enter a valid Order ID (e.g. ORD-1016) to modify, or type 'exit' to abort.";
    }
    const targetId = matchId[0].toUpperCase();
    const eligible = db.orders.find(o => o.OrderID === targetId && o.CustomerID === activeCustomer && ["Pending", "Processing"].includes(o.Status));
    if (!eligible) {
      return `Order <b>${targetId}</b> is not eligible for modification. Only Pending or Processing orders can be modified. Please enter a valid Order ID, or type 'exit'.`;
    }
    orderSession.modifyingOrderId = targetId;
    // Load cart items
    const oItems = db.orderItems.filter(oi => oi.OrderID === targetId);
    orderSession.cart = oItems.map(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      return { product: prod, quantity: oi.Quantity };
    });
    orderSession.stage = "modify_choice";
    return `What would you like to modify for order <b>${targetId}</b>?<br/><br/>` +
      `1. Change quantity of items<br/>` +
      `2. Update shipping address<br/>` +
      `3. Add a new item<br/>` +
      `4. Remove an item<br/><br/>` +
      `Please reply with <b>1, 2, 3, or 4</b> (or type 'exit').`;
  }

  if (orderSession.stage === "modify_choice") {
    if (query === "exit" || query === "abort" || query === "cancel") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }

    if (query === "1" || query.includes("qty") || query.includes("quantity")) {
      if (orderSession.cart.length === 1) {
        orderSession.modifyItemIdx = 0;
        orderSession.stage = "modify_qty";
        return `What is the new quantity you would like to set for <b>${orderSession.cart[0].product.Name}</b>?`;
      } else {
        orderSession.stage = "modify_qty_select";
        let itemsList = "Which item's quantity would you like to change?<br/>";
        orderSession.cart.forEach((item, index) => {
          itemsList += `${index + 1}. <b>${item.product.Name}</b> (Current: ${item.quantity})<br/>`;
        });
        return `${itemsList}<br/>Please reply with the item number (e.g. 1) or 'exit'.`;
      }
    } else if (query === "2" || query.includes("address") || query.includes("location") || query.includes("shipping")) {
      orderSession.stage = "modify_address";
      return "Please enter the new shipping address for this order:";
    } else if (query === "3" || query.includes("add")) {
      orderSession.stage = "modify_add_select";
      return "Please enter the Product ID or Name of the item you want to add:";
    } else if (query === "4" || query.includes("remove") || query.includes("delete")) {
      if (orderSession.cart.length === 1) {
        return "An order must contain at least one item. If you wish to remove this item, please cancel the order instead. What other change would you like to make? (1. Quantity, 2. Address, 3. Add Item, or type 'exit')";
      } else {
        orderSession.stage = "modify_remove_select";
        let itemsList = "Which item would you like to remove from this order?<br/>";
        orderSession.cart.forEach((item, index) => {
          itemsList += `${index + 1}. <b>${item.product.Name}</b> (x${item.quantity})<br/>`;
        });
        return `${itemsList}<br/>Please reply with the item number to remove, or 'exit'.`;
      }
    } else {
      return "Invalid choice. Please enter <b>1, 2, 3, or 4</b> or type 'exit'.";
    }
  }

  if (orderSession.stage === "modify_qty_select") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const idx = parseInt(query) - 1;
    if (isNaN(idx) || idx < 0 || idx >= orderSession.cart.length) {
      return `Invalid item number. Please enter a number between 1 and ${orderSession.cart.length}, or type 'exit'.`;
    }
    orderSession.modifyItemIdx = idx;
    orderSession.stage = "modify_qty";
    return `What is the new quantity you would like to set for <b>${orderSession.cart[idx].product.Name}</b>?`;
  }

  if (orderSession.stage === "modify_qty") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const newQty = parseInt(query);
    if (isNaN(newQty) || newQty <= 0) {
      return "Please enter a valid positive quantity number, or type 'exit'.";
    }

    const cartItem = orderSession.cart[orderSession.modifyItemIdx];
    const dbProd = db.products.find(p => p.ProductID === cartItem.product.ProductID);
    if (!dbProd) {
      return "Product error. Exit modification.";
    }

    const availableInventory = dbProd.StockLevel + cartItem.quantity;
    if (newQty > availableInventory) {
      return `I'm sorry, but we only have ${availableInventory} units available in stock (including the ${cartItem.quantity} already reserved). Please enter a quantity within this limit.`;
    }

    const diff = newQty - cartItem.quantity;
    dbProd.StockLevel -= diff;

    const orderItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    const orderItem = orderItems[orderSession.modifyItemIdx];
    orderItem.Quantity = newQty;
    orderItem.Subtotal = cartItem.product.UnitPrice * newQty;

    const order = db.orders.find(o => o.OrderID === orderSession.modifyingOrderId);
    let subtotal = 0;
    const allItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    allItems.forEach(oi => subtotal += oi.Subtotal);
    const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
    order.TotalAmount = subtotal + deliveryFee;

    saveDatabase();
    sendTrackingStatusEmail(order, order.Status);

    renderCatalog();
    renderInventory();
    renderHistory();
    renderAnalytics();
    renderEmailLogs();
    renderOrderManager();

    const modifiedOrderId = orderSession.modifyingOrderId;
    orderSession.stage = "idle";
    orderSession.modifyingOrderId = null;
    orderSession.cart = [];

    return `ORDER ${modifiedOrderId} HAS BEEN MODIFIED. The quantity of <b>${cartItem.product.Name}</b> has been updated to <b>${newQty}</b>. The new order total is ₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. Changes saved successfully!`;
  }

  if (orderSession.stage === "modify_address") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const newAddr = msg.trim();
    if (newAddr.length < 5) {
      return "Please enter a valid shipping address (minimum 5 characters):";
    }

    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (cust) {
      cust.Address = newAddr;
    }

    saveDatabase();
    renderHistory();
    renderOrderManager();

    const modifiedOrderId = orderSession.modifyingOrderId;
    orderSession.stage = "idle";
    orderSession.modifyingOrderId = null;
    orderSession.cart = [];

    return `ORDER ${modifiedOrderId} HAS BEEN MODIFIED. The shipping address has been updated to: <i>${newAddr}</i>. Changes saved successfully!`;
  }

  if (orderSession.stage === "modify_add_select") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const foundProd = findProductFromQuery(query);
    if (!foundProd) {
      return "I couldn't find that product. Please enter a valid Product ID or Name (e.g. PROD-001) or type 'exit'.";
    }

    const orderItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    const exists = orderItems.some(oi => oi.ProductID === foundProd.ProductID);
    if (exists) {
      return `<b>${foundProd.Name}</b> is already in this order. If you want to change its quantity, please exit and select option 1. Please search for a different product or type 'exit'.`;
    }

    orderSession.modifyAddItem = foundProd;
    orderSession.stage = "modify_add_qty";
    return `The <b>${foundProd.Name}</b> is priced at ₹${foundProd.UnitPrice.toLocaleString('en-IN')}. What quantity would you like to add? (Stock: ${foundProd.StockLevel})`;
  }

  if (orderSession.stage === "modify_add_qty") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const qty = parseInt(query);
    if (isNaN(qty) || qty <= 0) {
      return "Please enter a valid quantity, or type 'exit'.";
    }

    const prod = orderSession.modifyAddItem;
    if (qty > prod.StockLevel) {
      return `I'm sorry, but we only have ${prod.StockLevel} units in stock. Please enter a quantity within this stock level.`;
    }

    prod.StockLevel -= qty;

    db.orderItems.push({
      OrderItemID: `OI-${db.orderItems.length + 1001}`,
      OrderID: orderSession.modifyingOrderId,
      ProductID: prod.ProductID,
      Quantity: qty,
      UnitPrice: prod.UnitPrice,
      Subtotal: prod.UnitPrice * qty
    });

    const order = db.orders.find(o => o.OrderID === orderSession.modifyingOrderId);
    let subtotal = 0;
    const allItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    allItems.forEach(oi => subtotal += oi.Subtotal);
    const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
    order.TotalAmount = subtotal + deliveryFee;

    saveDatabase();
    sendTrackingStatusEmail(order, order.Status);

    renderCatalog();
    renderInventory();
    renderHistory();
    renderAnalytics();
    renderEmailLogs();
    renderOrderManager();

    const modifiedOrderId = orderSession.modifyingOrderId;
    orderSession.stage = "idle";
    orderSession.modifyingOrderId = null;
    orderSession.cart = [];

    return `ORDER ${modifiedOrderId} HAS BEEN MODIFIED. Added ${qty}x of <b>${prod.Name}</b> to order. The new order total is ₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. Changes saved successfully!`;
  }

  if (orderSession.stage === "modify_remove_select") {
    if (query === "exit") {
      orderSession.stage = "idle";
      orderSession.modifyingOrderId = null;
      orderSession.cart = [];
      return "Order modification exited.";
    }
    const idx = parseInt(query) - 1;
    if (isNaN(idx) || idx < 0 || idx >= orderSession.cart.length) {
      return `Invalid item number. Please enter a number between 1 and ${orderSession.cart.length}, or type 'exit'.`;
    }

    const itemToRemove = orderSession.cart[idx];
    const dbProd = db.products.find(p => p.ProductID === itemToRemove.product.ProductID);
    if (dbProd) {
      dbProd.StockLevel += itemToRemove.quantity;
    }

    const orderItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    const orderItemToRemove = orderItems[idx];
    const itemIndexInDb = db.orderItems.findIndex(oi => oi.OrderItemID === orderItemToRemove.OrderItemID);
    if (itemIndexInDb !== -1) {
      db.orderItems.splice(itemIndexInDb, 1);
    }

    const order = db.orders.find(o => o.OrderID === orderSession.modifyingOrderId);
    let subtotal = 0;
    const allItems = db.orderItems.filter(oi => oi.OrderID === orderSession.modifyingOrderId);
    allItems.forEach(oi => subtotal += oi.Subtotal);
    const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
    order.TotalAmount = subtotal + deliveryFee;

    saveDatabase();
    sendTrackingStatusEmail(order, order.Status);

    renderCatalog();
    renderInventory();
    renderHistory();
    renderAnalytics();
    renderEmailLogs();
    renderOrderManager();

    const modifiedOrderId = orderSession.modifyingOrderId;
    orderSession.stage = "idle";
    orderSession.modifyingOrderId = null;
    orderSession.cart = [];

    return `ORDER ${modifiedOrderId} HAS BEEN MODIFIED. Removed <b>${itemToRemove.product.Name}</b> from order. The new order total is ₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}. Changes saved successfully!`;
  }

  // --- ADMIN REPORTING & ANALYTICS TERMINAL (US10) ---
  if (userRole === "admin") {
    const isAdminReportQuery = query.includes('report') || query.includes('trends') || query.includes('analytics') || query.includes('feedback summary') || query.includes('optimize');
    if (isAdminReportQuery) {
      orderSession.stage = "idle";
      orderSession.cart = [];

      // Calculate statistics
      let totalRevenue = 0;
      let totalOrdersCount = 0;
      let pendingOrders = 0;
      let processingOrders = 0;
      let shippedOrders = 0;
      let outForDeliveryOrders = 0;
      let deliveredOrders = 0;
      let cancelledOrders = 0;
      let returnedOrders = 0;

      db.orders.forEach(o => {
        totalOrdersCount++;
        switch (o.Status) {
          case "Pending": pendingOrders++; break;
          case "Processing": processingOrders++; break;
          case "Shipped": shippedOrders++; break;
          case "Out for Delivery": outForDeliveryOrders++; break;
          case "Delivered": deliveredOrders++; break;
          case "Cancelled": cancelledOrders++; break;
          case "Returned": returnedOrders++; break;
        }
        if (o.Status !== "Cancelled" && o.Status !== "Returned") {
          totalRevenue += o.TotalAmount;
        }
      });

      // Category sales breakdown
      const catSales = {};
      const productCounts = {};
      db.orderItems.forEach(oi => {
        const order = db.orders.find(o => o.OrderID === oi.OrderID);
        if (order && order.Status !== "Cancelled" && order.Status !== "Returned") {
          const prod = db.products.find(p => p.ProductID === oi.ProductID);
          if (prod) {
            catSales[prod.Category] = (catSales[prod.Category] || 0) + oi.Subtotal;
            productCounts[prod.Name] = (productCounts[prod.Name] || 0) + oi.Quantity;
          }
        }
      });

      // Sort products by quantity sold
      const topProducts = Object.entries(productCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);

      // Feedback average
      let feedbackSum = 0;
      let lowRatings = [];
      db.feedback.forEach(f => {
        feedbackSum += f.Rating;
        if (f.Rating <= 3) {
          lowRatings.push(`- <b>${f.Rating}★</b>: "${f.Comment}" (Order: ${f.OrderID})`);
        }
      });
      const avgFeedback = db.feedback.length > 0 ? (feedbackSum / db.feedback.length).toFixed(1) : "0.0";

      // Low stock warnings
      let lowStockList = [];
      db.products.forEach(p => {
        if (p.StockLevel <= p.ReorderPoint) {
          lowStockList.push(`- <b>${p.Name}</b> (Current Stock: <b>${p.StockLevel}</b>, Reorder Point: ${p.ReorderPoint})`);
        }
      });

      let reportHtml = `
        <div style="font-family: var(--font-body); line-height: 1.6;">
          <h3 style="color: var(--color-accent); border-bottom: 1px solid var(--glass-border); padding-bottom: 6px; margin-bottom: 12px; font-family: var(--font-header);">📈 STORE BUSINESS ANALYTICS REPORT</h3>
          
          <b>1. Order Trends & Revenue</b><br/>
          - Total Revenue: <b>₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</b><br/>
          - Total Orders Placed: <b>${totalOrdersCount}</b><br/>
          - Active Pipeline: Pending (${pendingOrders}), Processing (${processingOrders}), Shipped (${shippedOrders}), Out for Delivery (${outForDeliveryOrders})<br/>
          - Finalized Pipeline: Delivered (${deliveredOrders}), Cancelled (${cancelledOrders}), Returned (${returnedOrders})<br/><br/>
          
          <b>2. Customer Preferences (Top Products & Categories)</b><br/>
          - Categories Sales: ${Object.entries(catSales).map(([cat, val]) => `${cat}: ₹${val.toLocaleString('en-IN')}`).join(', ')}<br/>
          - Top 3 Sold Items:<br/>
            ${topProducts.map(([name, qty], idx) => `&nbsp;&nbsp;${idx + 1}. ${name} (${qty} units sold)`).join('<br/>')}<br/><br/>
          
          <b>3. Feedback & Customer Satisfaction Summary</b><br/>
          - Average Rating: <b>${avgFeedback} ★</b> (Total reviews: ${db.feedback.length})<br/>
          ${lowRatings.length > 0 ? `<b>Recent Low/Critical Customer Reviews (<=3★):</b><br/>${lowRatings.slice(0, 2).join('<br/>')}` : `All recent reviews are highly positive (4-5★).`}<br/><br/>
          
          <b>4. Inventory Optimization Suggestions</b><br/>
          ${lowStockList.length > 0 ? `<span style="color: var(--color-danger); font-weight: 600;">⚠️ RESTOCK ALERTS:</span><br/>${lowStockList.join('<br/>')}` : `<span style="color: var(--color-success);">✓ Stock Levels: All product inventory levels are healthy.</span>`}<br/>
          <br/>
          <i>Report generated dynamically by Assistant Bot. Optimize your inventory restocks based on category sales trends.</i>
        </div>
      `;
      return reportHtml;
    }
  }

  // REORDER COMMAND DETECTOR
  if (query.startsWith('reorder ')) {
    orderSession.stage = "idle";
    orderSession.cart = [];
    const orderId = query.substring(8).trim().toUpperCase();
    const targetOrder = db.orders.find(o => o.OrderID === orderId && o.CustomerID === activeCustomer);
    if (!targetOrder) {
      return `I couldn't find order <b>${orderId}</b> in your account. Please check your order history.`;
    }

    const oItems = db.orderItems.filter(oi => oi.OrderID === orderId);
    if (oItems.length === 0) {
      return `No items found in order ${orderId}.`;
    }

    const cartItems = [];
    let outOfStockInfo = "";
    oItems.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) {
        if (prod.StockLevel < oi.Quantity) {
          outOfStockInfo += `- <b>${prod.Name}</b> (Only ${prod.StockLevel} units left in stock, you requested ${oi.Quantity})<br/>`;
        }
        cartItems.push({ product: prod, quantity: oi.Quantity });
      }
    });

    if (outOfStockInfo) {
      return `I'm sorry, but some items in that order are out of stock or have insufficient inventory:<br/>${outOfStockInfo}<br/>Please adjust your purchase or select a different item.`;
    }

    orderSession.cart = cartItems;
    orderSession.stage = "placing_delivery";
    orderSession.delivery = targetOrder.PreferredDelivery || "Standard";

    let itemsStr = cartItems.map(item => `- <b>${item.product.Name}</b> (x${item.quantity})`).join('<br/>');
    return `I have loaded the following items from order <b>${orderId}</b> into your cart:<br/>${itemsStr}<br/><br/>` +
      `What is your preferred delivery option?<br/>- <b>Standard</b> (3-5 days, Free)<br/>- <b>Express</b> (1-2 days, +₹500.00)<br/>- <b>Next-Day</b> (24 hours, +₹1,000.00)`;
  }

  // 2. ORDER HISTORY INTENT (CUSTOMER SCOPED)
  if (query.includes('history') || query.includes('past order') || query.includes('previous purchase') || query.includes('my orders')) {
    orderSession.stage = "idle";
    orderSession.cart = [];
    const custOrders = db.orders.filter(o => o.CustomerID === activeCustomer);
    if (custOrders.length === 0) {
      return "You do not have any past orders yet. Type 'Buy electronics' to place a new order!";
    }
    let response = "Here is your recent order history:<br/><br/>";
    const sorted = [...custOrders].sort((a, b) => new Date(b.OrderDate) - new Date(a.OrderDate));
    sorted.forEach(o => {
      const items = db.orderItems.filter(oi => oi.OrderID === o.OrderID);
      let itemsList = [];
      items.forEach(oi => {
        const p = db.products.find(prod => prod.ProductID === oi.ProductID);
        itemsList.push(`${p ? p.Name : "Unknown Item"} (x${oi.Quantity})`);
      });
      response += `<b>${o.OrderID}</b> (${o.OrderDate})<br/>` +
        `Items: ${itemsList.join(', ')}<br/>` +
        `Status: <span class="order-status-badge ${o.Status.toLowerCase().replace(/\s+/g, '-')}">${o.Status}</span> • Total: ₹${o.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}<br/>`;

      response += `<button class="chat-reorder-btn" onclick="sendQuickMessage('Reorder ${o.OrderID}')">🔄 Reorder Items</button><br/><br/>`;
    });
    return response;
  }

  // 3. TRACKING INTENT (CUSTOMER SCOPED)
  if (query.includes('track') || query.includes('status') || query.includes('where is')) {
    orderSession.stage = "idle";
    orderSession.cart = [];
    const active = db.orders.filter(o => o.CustomerID === activeCustomer && ["Pending", "Processing", "Shipped", "Out for Delivery"].includes(o.Status));
    if (active.length > 0) {
      let response = "Here is the status of your active order(s):<br/>";
      active.forEach(o => {
        response += `- Order <b>${o.OrderID}</b> is currently: <span class="order-status-badge ${o.Status.toLowerCase().replace(/\s+/g, '-')}">${o.Status}</span>. Preferred Delivery: ${o.PreferredDelivery}.<br/>`;
      });
      response += "<br/>You can view the full progress stepper in the 'Order Tracker' tab!";
      return response;
    }
    return "You have no active orders in transit. Your past orders are all finalized. Type 'Buy electronics' to place a new order!";
  }

  // 4. CANCEL INTENT
  if (query.includes('cancel') && orderSession.stage === "idle") {
    const cancelable = db.orders.filter(o => o.CustomerID === activeCustomer && ["Pending", "Processing"].includes(o.Status));
    if (cancelable.length === 0) {
      return "I couldn't find any pending or processing orders in your history that can be cancelled. Only orders that have not shipped yet are eligible.";
    }

    if (cancelable.length === 1) {
      const order = cancelable[0];
      orderSession.cancelTargetOrderId = order.OrderID;
      orderSession.stage = "cancel_confirm";
      return `Are you sure you want to cancel order <b>${order.OrderID}</b> for a total refund of ₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}? (Reply <b>Yes</b> to cancel or <b>No</b> to keep it)`;
    } else {
      orderSession.stage = "cancel_select";
      let list = "";
      cancelable.forEach(o => {
        list += `- <b>${o.OrderID}</b> (Placed on ${o.OrderDate}, Total: ₹${o.TotalAmount.toLocaleString('en-IN')})<br/>`;
      });
      return `You have multiple cancelable orders:<br/><br/>${list}<br/>Please enter the **Order ID** of the order you would like to cancel, or type 'exit' to abort.`;
    }
  }

  // 5. RETURN INTENT
  if ((query.includes('return') || query.includes('refund')) && orderSession.stage === "idle") {
    const returnable = db.orders.filter(o => o.CustomerID === activeCustomer && o.Status === "Delivered");
    if (returnable.length === 0) {
      return "I couldn't find any delivered orders in your history eligible for returns or refunds. Only orders that have been successfully delivered can be returned.";
    }

    if (returnable.length === 1) {
      const order = returnable[0];
      orderSession.returnTargetOrderId = order.OrderID;
      orderSession.stage = "return_confirm";
      return `Are you sure you want to request a return and refund for order <b>${order.OrderID}</b>? (Reply <b>Yes</b> to confirm or <b>No</b> to keep it)`;
    } else {
      orderSession.stage = "return_select";
      let list = "";
      returnable.forEach(o => {
        list += `- <b>${o.OrderID}</b> (Delivered on ${o.OrderDate}, Total: ₹${o.TotalAmount.toLocaleString('en-IN')})<br/>`;
      });
      return `You have multiple delivered orders eligible for return:<br/><br/>${list}<br/>Please enter the **Order ID** of the order you wish to return, or type 'exit' to abort.`;
    }
  }

  // 6. FEEDBACK INTENT
  if (query.includes('feedback') || query.includes('rate') || query.includes('experience')) {
    orderSession.stage = "idle";
    orderSession.cart = [];
    triggerFeedbackModal("ORD-1016");
    return "I have opened the feedback rating panel. Please click the stars to rate your shopping experience!";
  }

  // 7. ORDER PLACEMENT CONVERSATIONAL FLOW
  const isOrdering = query.includes('buy') ||
    query.includes('order') ||
    query.includes('purchase') ||
    query.includes('shop') ||
    query.includes('get') ||
    query.includes('checkout') ||
    (db.products || []).some(p => {
      const normId = p.ProductID ? p.ProductID.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
      const normQuery = query.toLowerCase().replace(/[^a-z0-9]/g, "");
      return normId && (normQuery === normId || normQuery.includes(normId));
    });

  if (orderSession.stage === "idle" && isOrdering) {
    // Check if product mentioned
    let foundProd = findProductFromQuery(query);

    if (foundProd) {
      orderSession.cart = [{ product: foundProd, quantity: 1 }];
      orderSession.stage = "placing_qty";
      return `Excellent choice! The <b>${foundProd.Name}</b> is priced at ₹${foundProd.UnitPrice.toLocaleString('en-IN')}.<br/>What <b>quantity</b> would you like to buy?`;
    } else {
      const categoryNames = {
        "tv": "TV",
        "television": "TV",
        "soundbar": "TV",
        "fridge": "Fridge",
        "refrigerator": "Fridge",
        "microwave": "Microwave",
        "oven": "Microwave",
        "phone": "Mobile Phone",
        "mobile": "Mobile Phone"
      };
      let detectedCategory = null;
      for (const key in categoryNames) {
        if (query.includes(key)) {
          detectedCategory = categoryNames[key];
          break;
        }
      }

      const categoryTerms = ["tv", "tvs", "television", "televisions", "fridge", "fridges", "refrigerator", "refrigerators", "microwave", "microwaves", "oven", "ovens", "phone", "phones", "mobile", "mobiles", "soundbar", "soundbars"];
      const reqProdName = extractRequestedProduct(msg);
      const isGenericCategory = categoryTerms.includes(reqProdName.toLowerCase());
      const genericPlaceholders = ["", "something", "item", "product", "electronics", "stuff", "anything"];
      const isPlaceholder = genericPlaceholders.includes(reqProdName.toLowerCase());

      if (detectedCategory) {
        const available = (db.products || []).filter(p => p.Category === detectedCategory && p.StockLevel > 0);
        let optionsList = "";
        available.forEach(p => {
          optionsList += `- <b>${p.Name}</b> (ID: <code>${p.ProductID}</code>) - Price: ₹${p.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, Stock: ${p.StockLevel} units available<br/>`;
        });
        orderSession.stage = "placing_item";
        if (isGenericCategory) {
          return `Please choose one of the available <b>${detectedCategory}</b> options in the list below:<br/><br/>${optionsList}<br/>Would you like to order any of these? Just type 'Buy [Product ID or Name]'.`;
        } else {
          return `I'm sorry, but "<b>${reqProdName}</b>" is not in our product list. Please choose one of the available <b>${detectedCategory}</b> options in the list below:<br/><br/>${optionsList}<br/>Would you like to order any of these? Just type 'Buy [Product ID or Name]'.`;
        }
      } else {
        orderSession.stage = "placing_item";
        if (isPlaceholder) {
          return "I can certainly help you place an order! Which item category are you interested in: <b>TVs, fridges, microwaves, or mobile phones</b>?";
        } else {
          return `I'm sorry, but "<b>${reqProdName}</b>" is not in our product list. I can certainly help you place an order for other products! Which item category are you interested in: <b>TVs, fridges, microwaves, or mobile phones</b>?`;
        }
      }
    }
  }

  if (orderSession.stage === "placing_item") {
    let foundProd = findProductFromQuery(query);

    if (foundProd) {
      orderSession.cart = [{ product: foundProd, quantity: 1 }];
      orderSession.stage = "placing_qty";
      return `Got it! The <b>${foundProd.Name}</b> is ₹${foundProd.UnitPrice.toLocaleString('en-IN')}. What <b>quantity</b> do you need?`;
    }

    // Check if category mentioned
    const categoryNames = {
      "tv": "TV",
      "television": "TV",
      "soundbar": "TV",
      "fridge": "Fridge",
      "refrigerator": "Fridge",
      "microwave": "Microwave",
      "oven": "Microwave",
      "phone": "Mobile Phone",
      "mobile": "Mobile Phone"
    };
    let detectedCategory = null;
    for (const key in categoryNames) {
      if (query.includes(key)) {
        detectedCategory = categoryNames[key];
        break;
      }
    }

    const categoryTerms = ["tv", "tvs", "television", "televisions", "fridge", "fridges", "refrigerator", "refrigerators", "microwave", "microwaves", "oven", "ovens", "phone", "phones", "mobile", "mobiles", "soundbar", "soundbars"];
    const reqProdName = extractRequestedProduct(msg);
    const isGenericCategory = categoryTerms.includes(reqProdName.toLowerCase());
    const genericPlaceholders = ["", "something", "item", "product", "electronics", "stuff", "anything"];
    const isPlaceholder = genericPlaceholders.includes(reqProdName.toLowerCase());

    if (detectedCategory) {
      const available = (db.products || []).filter(p => p.Category === detectedCategory && p.StockLevel > 0);
      let optionsList = "";
      available.forEach(p => {
        optionsList += `- <b>${p.Name}</b> (ID: <code>${p.ProductID}</code>) - Price: ₹${p.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}, Stock: ${p.StockLevel} units available<br/>`;
      });
      if (isGenericCategory) {
        return `Please choose from the available <b>${detectedCategory}</b> options in stock:<br/><br/>${optionsList}<br/>Please type 'Buy [Product ID or Name]' to order.`;
      } else {
        return `I'm sorry, but "<b>${reqProdName}</b>" is not in our product list. Please choose from the available <b>${detectedCategory}</b> options in stock:<br/><br/>${optionsList}<br/>Please type 'Buy [Product ID or Name]' to order.`;
      }
    }

    if (isPlaceholder) {
      return "I couldn't find a matching product. We offer TVs, refrigerators, microwave ovens, and mobile phones. Please name a product or check the 'Catalog' tab!";
    } else {
      return `I'm sorry, but "<b>${reqProdName}</b>" is not in our product list. We offer TVs, refrigerators, microwave ovens, and mobile phones. Please name a product or check the 'Catalog' tab!`;
    }
  }

  if (orderSession.stage === "placing_qty") {
    const qty = parseInt(query.replace(/\D/g, ''));
    if (isNaN(qty) || qty <= 0) {
      return "Please enter a valid quantity number (e.g., '2').";
    }

    const item = orderSession.cart[0];
    if (qty > item.product.StockLevel) {
      return `I'm sorry, but we only have ${item.product.StockLevel} units in stock. Please enter a quantity within this stock level.`;
    }

    item.quantity = qty;
    orderSession.stage = "placing_delivery";
    return "Perfect! What is your <b>preferred delivery option</b>?<br/>- <b>Standard</b> (3-5 days, Free)<br/>- <b>Express</b> (1-2 days, +₹500.00)<br/>- <b>Next-Day</b> (24 hours, +₹1,000.00)";
  }

  if (orderSession.stage === "placing_delivery") {
    let option = "Standard";
    if (query.includes('express')) option = "Express";
    else if (query.includes('next') || query.includes('day') || query.includes('24')) option = "Next-Day";

    orderSession.delivery = option;

    // Check if customer profile lacks Phone or Address
    const cust = db.customers.find(c => c.CustomerID === activeCustomer) || { Phone: "", Address: "" };

    if (!cust.Phone) {
      orderSession.stage = "placing_phone";
      return "Thank you. To complete your order, please provide your contact <b>phone number</b>:";
    } else if (!cust.Address) {
      orderSession.stage = "placing_address";
      return "Thank you. Please provide your delivery/shipping <b>address</b>:";
    } else {
      orderSession.address = cust.Address;
      orderSession.stage = "confirming";
      return generateInvoiceSummaryHtml();
    }
  }

  if (orderSession.stage === "placing_phone") {
    const phone = msg.trim();
    if (phone.length < 8) {
      return "Please enter a valid phone number (e.g. +91-99999-88888):";
    }

    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (cust) {
      cust.Phone = phone;
      saveDatabase();
    }

    if (!cust.Address) {
      orderSession.stage = "placing_address";
      return "Thank you! Phone number updated. Now, please provide your delivery/shipping <b>address</b>:";
    } else {
      orderSession.address = cust.Address;
      orderSession.stage = "confirming";
      return generateInvoiceSummaryHtml();
    }
  }

  if (orderSession.stage === "placing_address") {
    const address = msg.trim();
    if (address.length < 5) {
      return "Please enter a valid shipping address:";
    }

    const cust = db.customers.find(c => c.CustomerID === activeCustomer);
    if (cust) {
      cust.Address = address;
      saveDatabase();
    }

    orderSession.address = address;
    orderSession.stage = "confirming";
    return generateInvoiceSummaryHtml();
  }

  if (orderSession.stage === "confirming") {
    if (query.includes('yes') || query.includes('confirm') || query.includes('ok')) {
      const orderId = completeOrderFromSession();
      orderSession.stage = "collecting_feedback_rating";
      orderSession.feedbackOrderId = orderId;

      // Auto recommend follow-up product
      let followUp = "";
      const lastCat = orderSession.cart[0].product.Category;
      if (lastCat === "TV") followUp = "<br/><br/><i>Recommendation: Since you bought a TV, would you like to add a Sony HT-S20R 5.1ch Dolby Soundbar (PROD-010) to go with it?</i>\n[RECOMMENDATIONS: PROD-010]";

      return `YOUR ORDER HAS BEEN PLACED SUCCESSFULLY.<br/>Order Reference: <b>${orderId}</b>.<br/>Delivery preferred: ${orderSession.delivery}. Shipping address: ${orderSession.address}.<br/><br/>A confirmation table email has been sent to your registered address. ${followUp}<br/><br/><b>Feedback Request:</b><br/>Please rate your ordering experience from <b>1 to 5 stars</b> (where 5 is excellent):`;
    } else {
      orderSession.stage = "idle";
      return "Checkout cancelled. Your cart has been cleared. Let me know if you need to look at other items!";
    }
  }

  // Help fallback response
  return "I can assist you with placing orders, tracking deliveries, or returns. Try asking:<br/>" +
    "- <i>'Buy a TV'</i><br/>" +
    "- <i>'Show my past orders'</i><br/>" +
    "- <i>'Modify my shipping address'</i><br/>" +
    "- <i>'Cancel my active order'</i>";
}

// --- SYNC LLM RESULT WITH STORE DATABASE ---
function syncLlmResultWithDb(text) {
  const upper = text.toUpperCase();

  // 1. Catch Order Confirmation Table & Trigger
  if (upper.includes("YOUR ORDER HAS BEEN PLACED SUCCESSFULLY")) {
    // Attempt to extract delivery option
    let delivery = "Standard";
    if (upper.includes("DELIVERY PREFERRED: EXPRESS") || upper.includes("EXPRESS")) delivery = "Express";
    else if (upper.includes("DELIVERY PREFERRED: NEXT-DAY") || upper.includes("NEXT-DAY")) delivery = "Next-Day";

    // We parse the HTML table in the text to identify items
    const tableRegex = /<tr><td>\d+<\/td><td>(.*?)<\/td><td>(\d+)<\/td><\/tr>/gi;
    let match;
    const parsedItems = [];

    while ((match = tableRegex.exec(text)) !== null) {
      const pName = match[1].trim();
      const qty = parseInt(match[2].trim());
      // find product
      const prod = db.products.find(p => p.Name.toLowerCase() === pName.toLowerCase() || p.ProductID.toLowerCase() === pName.toLowerCase());
      if (prod) {
        parsedItems.push({ product: prod, quantity: qty });
      }
    }

    if (parsedItems.length > 0) {
      const cust = db.customers.find(c => c.CustomerID === activeCustomer) || db.customers[0];

      const addrMatch = text.match(/Shipping address:\s*(.*?)(?:\.|$|<br)/i);
      const phoneMatch = text.match(/Phone number:\s*(.*?)(?:\.|$|<br)/i);

      if (cust) {
        if (addrMatch && addrMatch[1] && addrMatch[1].trim() && (!cust.Address || cust.Address === "")) {
          cust.Address = addrMatch[1].trim();
        }
        if (phoneMatch && phoneMatch[1] && phoneMatch[1].trim() && (!cust.Phone || cust.Phone === "")) {
          cust.Phone = phoneMatch[1].trim();
        }
        saveDatabase();
      }

      orderSession.cart = parsedItems;
      orderSession.delivery = delivery;
      orderSession.address = cust.Address || "Not Provided";
      const orderId = completeOrderFromSession();
      showToast(`Order ${orderId} synced from live Gemini AI!`, "success");
      setTimeout(() => { triggerFeedbackModal(orderId); }, 2000);
    }
  }

  // 2. Catch Order Cancellations
  if (upper.includes("ORDER ") && (upper.includes("HAS BEEN CANCELLED") || upper.includes("CANCELLED"))) {
    const match = upper.match(/ORD-\d+/);
    if (match) {
      cancelOrderDatabase(match[0]);
      showToast(`Order ${match[0]} cancelled via Gemini!`, "warning");
    }
  }

  // 3. Catch Returns
  if (upper.includes("ORDER ") && (upper.includes("HAS BEEN RETURNED") || upper.includes("RETURNED"))) {
    const match = upper.match(/ORD-\d+/);
    if (match) {
      returnReturnRequest(match[0]);
      showToast(`Order ${match[0]} returned via Gemini!`, "warning");
    }
  }

  // 4. Catch Modifications
  if (upper.includes("ORDER ") && upper.includes("HAS BEEN MODIFIED")) {
    const match = upper.match(/ORD-\d+/);
    if (match) {
      const orderId = match[0];

      // Case A: Shipping Address update
      if (upper.includes("ADDRESS") || upper.includes("SHIPPING ADDRESS")) {
        const addrMatch = text.match(/(?:shipping address updated to|address updated to|address to:?)\s*(?:<i>)?(.*?)(?:<\/i>|\.|$|<br)/i);
        if (addrMatch && addrMatch[1]) {
          const newAddr = addrMatch[1].trim();
          const cust = db.customers.find(c => c.CustomerID === activeCustomer);
          if (cust) {
            cust.Address = newAddr;
            saveDatabase();
            renderHistory();
            renderOrderManager();
            showToast(`Order ${orderId} address synced via Gemini!`, "success");
          }
        }
      }

      // Case B: Quantity update
      if (upper.includes("QUANTITY") || upper.includes("QTY")) {
        const prod = findProductFromQuery(text);
        const qtyMatch = text.match(/(?:updated to|to|quantity)\s*(\d+)/i);
        if (prod && qtyMatch && qtyMatch[1]) {
          const newQty = parseInt(qtyMatch[1]);
          const orderItems = db.orderItems.filter(oi => oi.OrderID === orderId);
          const oi = orderItems.find(item => item.ProductID === prod.ProductID);
          if (oi) {
            const dbProd = db.products.find(p => p.ProductID === prod.ProductID);
            const diff = newQty - oi.Quantity;
            dbProd.StockLevel -= diff;

            oi.Quantity = newQty;
            oi.Subtotal = prod.UnitPrice * newQty;

            const order = db.orders.find(o => o.OrderID === orderId);
            let subtotal = 0;
            const allItems = db.orderItems.filter(item => item.OrderID === orderId);
            allItems.forEach(item => subtotal += item.Subtotal);
            const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
            order.TotalAmount = subtotal + deliveryFee;

            saveDatabase();
            sendTrackingStatusEmail(order, order.Status);
            renderCatalog();
            renderInventory();
            renderHistory();
            renderAnalytics();
            renderEmailLogs();
            renderOrderManager();
            showToast(`Order ${orderId} quantity synced via Gemini!`, "success");
          }
        }
      }

      // Case C: Add item
      if (upper.includes("ADDED") || upper.includes("ADD")) {
        const prod = findProductFromQuery(text);
        const qtyMatch = text.match(/(?:added|add)\s*(\d+)/i);
        if (prod && qtyMatch && qtyMatch[1]) {
          const qty = parseInt(qtyMatch[1]);
          const orderItems = db.orderItems.filter(oi => oi.OrderID === orderId);
          const exists = orderItems.some(oi => oi.ProductID === prod.ProductID);
          if (!exists) {
            prod.StockLevel -= qty;
            db.orderItems.push({
              OrderItemID: `OI-${db.orderItems.length + 1001}`,
              OrderID: orderId,
              ProductID: prod.ProductID,
              Quantity: qty,
              UnitPrice: prod.UnitPrice,
              Subtotal: prod.UnitPrice * qty
            });

            const order = db.orders.find(o => o.OrderID === orderId);
            let subtotal = 0;
            const allItems = db.orderItems.filter(item => item.OrderID === orderId);
            allItems.forEach(item => subtotal += item.Subtotal);
            const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
            order.TotalAmount = subtotal + deliveryFee;

            saveDatabase();
            sendTrackingStatusEmail(order, order.Status);
            renderCatalog();
            renderInventory();
            renderHistory();
            renderAnalytics();
            renderEmailLogs();
            renderOrderManager();
            showToast(`Order ${orderId} item add synced via Gemini!`, "success");
          }
        }
      }

      // Case D: Remove item
      if (upper.includes("REMOVED") || upper.includes("REMOVE")) {
        const prod = findProductFromQuery(text);
        if (prod) {
          const orderItems = db.orderItems.filter(oi => oi.OrderID === orderId);
          const oiToRemove = orderItems.find(item => item.ProductID === prod.ProductID);
          if (oiToRemove) {
            const dbProd = db.products.find(p => p.ProductID === prod.ProductID);
            dbProd.StockLevel += oiToRemove.Quantity;

            const itemIdx = db.orderItems.findIndex(oi => oi.OrderItemID === oiToRemove.OrderItemID);
            if (itemIdx !== -1) {
              db.orderItems.splice(itemIdx, 1);
            }

            const order = db.orders.find(o => o.OrderID === orderId);
            let subtotal = 0;
            const allItems = db.orderItems.filter(item => item.OrderID === orderId);
            allItems.forEach(item => subtotal += item.Subtotal);
            const deliveryFee = order.PreferredDelivery === "Express" ? 500.00 : (order.PreferredDelivery === "Next-Day" ? 1000.00 : 0.00);
            order.TotalAmount = subtotal + deliveryFee;

            saveDatabase();
            sendTrackingStatusEmail(order, order.Status);
            renderCatalog();
            renderInventory();
            renderHistory();
            renderAnalytics();
            renderEmailLogs();
            renderOrderManager();
            showToast(`Order ${orderId} item remove synced via Gemini!`, "success");
          }
        }
      }
    }
  }
}

// --- DATABASE TRANSACTION OPERATIONS ---
function completeOrderFromSession() {
  const newOrderId = `ORD-${db.orders.length + 1001}`;
  const cust = db.customers.find(c => c.CustomerID === activeCustomer) || db.customers[0];

  let subtotal = 0;
  const itemsLog = [];

  // Generate items writes
  orderSession.cart.forEach((cartItem, index) => {
    const sub = cartItem.product.UnitPrice * cartItem.quantity;
    subtotal += sub;

    // Deduct stock in DB!
    const dbProd = db.products.find(p => p.ProductID === cartItem.product.ProductID);
    if (dbProd) {
      dbProd.StockLevel -= cartItem.quantity;
    }

    db.orderItems.push({
      OrderItemID: `OI-${db.orderItems.length + 1001}`,
      OrderID: newOrderId,
      ProductID: cartItem.product.ProductID,
      Quantity: cartItem.quantity,
      UnitPrice: cartItem.product.UnitPrice,
      Subtotal: sub
    });

    itemsLog.push({
      sno: index + 1,
      name: cartItem.product.Name,
      qty: cartItem.quantity
    });
  });

  const tax = 0.00;
  const deliveryFee = orderSession.delivery === "Express" ? 500.00 : (orderSession.delivery === "Next-Day" ? 1000.00 : 0.00);
  const total = subtotal + deliveryFee;
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

  // Write Order in DB
  const newOrder = {
    OrderID: newOrderId,
    CustomerID: activeCustomer,
    OrderDate: nowStr,
    PreferredDelivery: orderSession.delivery,
    Status: "Pending",
    Tax: tax,
    TotalAmount: total
  };
  db.orders.push(newOrder);

  // Trigger Email Log confirmation
  let tableHtml = `<table border="1" style="border-collapse: collapse; width: 100%;"><thead><tr style="background-color: #6366f1; color: white;"><th>S.No</th><th>Item Name</th><th>Quantity</th></tr></thead><tbody>`;
  itemsLog.forEach(item => {
    tableHtml += `<tr><td>${item.sno}</td><td>${item.name}</td><td>${item.qty}</td></tr>`;
  });
  tableHtml += `</tbody></table>`;

  const adminEmailBody = `Dear Admin,\n\nAn order ${newOrderId} has been received during chat for customer ${cust.Name}.\n\nOrder Details:\n${tableHtml}\n\nDelivery Options: ${orderSession.delivery}\nTotal Amount: ₹${total.toFixed(2)}\nShipping Address: ${orderSession.address}\n\nRegards,\nIntelligent Order Assistant Bot`;

  db.emailLogs.push({
    EmailLogID: `EM-${newOrderId.substring(4)}-ADM`,
    OrderID: newOrderId,
    RecipientEmail: "admin.sales@hoshodigital.com",
    SentAt: nowStr,
    Status: "Sent",
    Subject: `New Order Placement Alert: ${newOrderId}`,
    EmailBody: adminEmailBody
  });

  const customerEmailBody = `Dear ${cust.Name},\n\nThank you for placing order ${newOrderId} via our chat assistant.\n\nOrder Details:\n${tableHtml}\n\nDelivery Option: ${orderSession.delivery}\nTotal Amount: ₹${total.toFixed(2)}\nShipping Address: ${orderSession.address}\n\nWe are processing your order. You can track your shipment status live in the Order Tracker panel.\n\nRegards,\nIntelligent Order Assistant Team`;

  db.emailLogs.push({
    EmailLogID: `EM-${newOrderId.substring(4)}-CST`,
    OrderID: newOrderId,
    RecipientEmail: cust.Email,
    SentAt: nowStr,
    Status: "Sent",
    Subject: `Order Confirmation & Invoice Details: ${newOrderId}`,
    EmailBody: customerEmailBody
  });

  saveDatabase();

  // Re-render UI
  renderCatalog();
  renderInventory();
  renderHistory();
  renderAnalytics();
  renderEmailLogs();
  renderOrderManager();

  showToast(`Order ${newOrderId} placed successfully!`, "success");

  // 🚀 Fire real email to configured notification address + customer
  sendRealOrderEmail(
    newOrderId,
    cust.Name,
    itemsLog,
    orderSession.delivery,
    total,
    orderSession.address,
    cust.Email
  );

  return newOrderId;
}

function cancelOrderDatabase(orderId) {
  const order = db.orders.find(o => o.OrderID === orderId);
  if (order && order.Status !== "Cancelled") {
    order.Status = "Cancelled";

    // Restore inventory levels!
    const items = db.orderItems.filter(oi => oi.OrderID === orderId);
    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) {
        prod.StockLevel += oi.Quantity;
      }
    });

    saveDatabase();
    sendTrackingStatusEmail(order, "Cancelled");

    renderCatalog();
    renderInventory();
    renderHistory();
    renderAnalytics();
    renderEmailLogs();
    renderOrderManager();
    showToast(`Order ${orderId} has been cancelled. Inventory restored.`, "warning");
  }
}

function returnReturnRequest(orderId) {
  const order = db.orders.find(o => o.OrderID === orderId);
  if (order && order.Status === "Returned") return;
  if (order && order.Status === "Delivered") {
    order.Status = "Returned";

    // Restore inventory levels!
    const items = db.orderItems.filter(oi => oi.OrderID === orderId);
    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) {
        prod.StockLevel += oi.Quantity;
      }
    });

    saveDatabase();
    sendTrackingStatusEmail(order, "Returned");

    renderCatalog();
    renderInventory();
    renderHistory();
    renderAnalytics();
    renderEmailLogs();
    renderOrderManager();
    showToast(`Return request processed for ${orderId}!`, "success");
  }
}

function requestCancelFromTracker(orderId) {
  cancelOrderDatabase(orderId);
  addChatMessage('bot', `I have successfully processed your request to cancel order <b>${orderId}</b>. The refund has been initiated.`);
}

function requestReturnFromTracker(orderId) {
  returnReturnRequest(orderId);
  addChatMessage('bot', `I have recorded your return request for order <b>${orderId}</b>. A courier will collect the items shortly and your refund will process thereafter.`);
}

function requestModifyFromTracker(orderId) {
  switchLeftTab('chat');
  sendQuickMessage(`Modify order ${orderId}`);
}

// --- FEEDBACK COLLECTION OVERLAY ---
function triggerFeedbackModal(orderId) {
  activeFeedbackOrderId = orderId;
  currentRatingSelection = 5;
  setFeedbackRating(5);
  document.getElementById('feedback-comment-input').value = "";
  document.getElementById('feedback-modal-overlay').classList.add('active');
}

function setFeedbackRating(stars) {
  currentRatingSelection = stars;
  document.querySelectorAll('.star-icon').forEach(svg => {
    const val = parseInt(svg.getAttribute('data-value'));
    if (val <= stars) {
      svg.classList.add('selected');
    } else {
      svg.classList.remove('selected');
    }
  });
}

function submitFeedbackFromModal() {
  const comment = document.getElementById('feedback-comment-input').value.trim();
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

  db.feedback.push({
    FeedbackID: `FB-${db.feedback.length + 1001}`,
    CustomerID: activeCustomer,
    OrderID: activeFeedbackOrderId || "",
    Rating: currentRatingSelection,
    Comment: comment || "Feedback submitted via rating terminal.",
    SubmittedAt: nowStr
  });

  saveDatabase();
  renderAnalytics();

  // Clear local order feedback stages
  orderSession.stage = "idle";
  orderSession.feedbackOrderId = null;
  orderSession.feedbackRating = null;

  document.getElementById('feedback-modal-overlay').classList.remove('active');
  showToast("Thank you for your feedback rating!", "success");

  addChatMessage('bot', `Thank you for sharing your ${currentRatingSelection}-star rating and comments! Your feedback helps us optimize our electronics commerce experience.`);
}

// --- PRODUCT FEATURES MODAL ---
function showProductFeaturesModal(prodId) {
  const prod = db.products.find(p => p.ProductID === prodId);
  if (!prod) return;

  const content = document.getElementById('product-features-detail-content');
  if (!content) return;

  const isLow = prod.StockLevel <= prod.ReorderPoint;

  content.innerHTML = `
    <div class="modal-detail-layout">
      <div class="modal-detail-img-container">
        <img src="${prod.Image || 'images/tv.png'}" class="modal-detail-img" alt="${prod.Name}">
      </div>
      <div style="width: 100%;">
        <span class="product-category" style="font-size: 11px;">${prod.Category}</span>
        <h3 class="modal-detail-title" style="margin-top: 4px; margin-bottom: 8px;">${prod.Name}</h3>
      </div>
      
      <div class="modal-detail-meta">
        <span class="modal-detail-price">₹${prod.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        <span class="modal-detail-rating">★ ${prod.Rating || '4.0'} <span style="font-size: 12px; color: var(--text-secondary); font-weight: normal;">(${prod.ReviewsCount || '0'} reviews)</span></span>
      </div>
      
      <div style="width: 100%; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 12px;">
        <div class="modal-detail-features-title">Product Description & Features</div>
        <div class="modal-detail-features-text">${prod.Features || 'No detailed features available.'}</div>
      </div>
      
      <div style="font-size: 12px; font-weight: 600; margin-top: 8px; color: ${prod.StockLevel === 0 ? 'var(--color-warning)' : prod.StockLevel < 5 ? 'var(--color-danger)' : 'var(--color-success)'}">
        Status: ${prod.StockLevel === 0 ? 'Out of Stock' : prod.StockLevel < 5 ? `Only ${prod.StockLevel} left!` : 'In Stock'}
      </div>
      
      <div class="modal-action-row">
        <button class="modal-action-btn-secondary" onclick="closeProductFeaturesModal()">Close</button>
        <button class="modal-action-btn-primary" ${prod.StockLevel === 0 ? 'disabled style="opacity:0.4; cursor:not-allowed;" title="Currently out of stock"' : `onclick="closeProductFeaturesModal(); triggerCatalogBuy('${prod.ProductID}')"`}>
          ${prod.StockLevel === 0 ? 'Out of Stock' : 'Buy via Chat'}
        </button>
      </div>
    </div>
  `;

  document.getElementById('product-features-modal-overlay').classList.add('active');
}

function closeProductFeaturesModal() {
  document.getElementById('product-features-modal-overlay').classList.remove('active');
}

function generateInvoiceSummaryHtml() {
  let subtotal = 0;
  let tableRows = "";

  orderSession.cart.forEach((item, index) => {
    const itemSub = item.product.UnitPrice * item.quantity;
    subtotal += itemSub;
    tableRows += `
      <tr>
        <td style="padding: 6px; border: 1px solid var(--glass-border); text-align: center;">${index + 1}</td>
        <td style="padding: 6px; border: 1px solid var(--glass-border);">${item.product.Name}</td>
        <td style="padding: 6px; border: 1px solid var(--glass-border); text-align: right;">₹${item.product.UnitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        <td style="padding: 6px; border: 1px solid var(--glass-border); text-align: center;">${item.quantity}</td>
        <td style="padding: 6px; border: 1px solid var(--glass-border); text-align: right;">₹${itemSub.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
      </tr>
    `;
  });

  const tax = 0.00;
  const deliveryFee = orderSession.delivery === "Express" ? 500.00 : (orderSession.delivery === "Next-Day" ? 1000.00 : 0.00);
  const total = subtotal + deliveryFee + tax;

  const daysToAdd = orderSession.delivery === "Express" ? 2 : (orderSession.delivery === "Next-Day" ? 1 : 5);
  const estDate = new Date();
  estDate.setDate(estDate.getDate() + daysToAdd);
  const estDateStr = estDate.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });

  // Get active customer info
  const cust = db.customers.find(c => c.CustomerID === activeCustomer) || { Phone: "Not Provided", Address: "Not Provided" };
  const phoneVal = cust.Phone || "Not Provided";
  const addressVal = orderSession.address || cust.Address || "Not Provided";

  let tableHtml = `
    <table class="chat-invoice-table" style="border-collapse: collapse; margin: 10px 0; width: 100%;">
      <thead>
        <tr style="background-color: var(--color-primary); color: white;">
          <th style="padding: 6px; border: 1px solid var(--glass-border); text-align: center;">S.No</th>
          <th style="padding: 6px; border: 1px solid var(--glass-border);">Item</th>
          <th style="padding: 6px; border: 1px solid var(--glass-border); text-align: right;">Price</th>
          <th style="padding: 6px; border: 1px solid var(--glass-border); text-align: center;">Qty</th>
          <th style="padding: 6px; border: 1px solid var(--glass-border); text-align: right;">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
      </tbody>
    </table>
  `;

  return `
    Here is your detailed order summary:<br/>
    ${tableHtml}
    Subtotal: ₹${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}<br/>
    Delivery Fee (${orderSession.delivery}): ₹${deliveryFee.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}<br/>
    Tax (GST 0%): ₹0.00<br/>
    <b>Total Amount: ₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><br/><br/>
    <b>Delivery Details:</b><br/>
    Phone: <i>${phoneVal}</i><br/>
    Address: <i>${addressVal}</i><br/>
    Estimated Delivery: <b>${estDateStr}</b><br/><br/>
    Would you like to <b>Confirm</b> this order? (Reply 'Yes' to confirm or 'No' to cancel checkout)
  `;
}

function renderOrderManager() {
  const rows = document.getElementById('orders-manager-rows');
  if (!rows) return;
  rows.innerHTML = "";

  const sortedOrders = [...db.orders].sort((a, b) => new Date(b.OrderDate) - new Date(a.OrderDate));

  sortedOrders.forEach(order => {
    const cust = db.customers.find(c => c.CustomerID === order.CustomerID) || { Name: "Unknown" };

    // Status selector dropdown
    const statuses = ["Pending", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled", "Returned"];
    let selectHtml = `<select class="status-select" onchange="updateOrderStatus('${order.OrderID}', this.value)" style="margin-right: 8px;">`;
    statuses.forEach(st => {
      selectHtml += `<option value="${st}" ${order.Status === st ? 'selected' : ''}>${st}</option>`;
    });
    selectHtml += `</select>`;

    // Add resend tracking email button
    const actionHtml = `
      <div style="display: flex; align-items: center; gap: 8px;">
        ${selectHtml}
        <button class="order-action-btn" onclick="sendQuickTrackingUpdateEmail('${order.OrderID}')" title="Resend Tracking Email" style="padding: 4px 8px; font-size: 14px;">📧</button>
      </div>
    `;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight: 600; color: var(--color-accent);">${order.OrderID}</td>
      <td>${cust.Name}</td>
      <td style="font-size: 11px; color: var(--text-secondary);">${order.OrderDate}</td>
      <td style="font-weight: 500;">₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
      <td>${order.PreferredDelivery}</td>
      <td>
        <span class="order-status-badge ${order.Status.toLowerCase().replace(/\s+/g, '-')}">${order.Status}</span>
      </td>
      <td>${actionHtml}</td>
    `;
    rows.appendChild(tr);
  });
}

function updateOrderStatus(orderId, newStatus) {
  const order = db.orders.find(o => o.OrderID === orderId);
  if (!order) return;

  const oldStatus = order.Status;
  if (oldStatus === newStatus) return;

  order.Status = newStatus;

  const wasRestored = ["Cancelled", "Returned"].includes(oldStatus);
  const isRestored = ["Cancelled", "Returned"].includes(newStatus);

  if (!wasRestored && isRestored) {
    // Restock inventory
    const items = db.orderItems.filter(oi => oi.OrderID === orderId);
    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) prod.StockLevel += oi.Quantity;
    });
    showToast(`Inventory restocked for order ${orderId}`, "info");
  } else if (wasRestored && !isRestored) {
    // Deduct inventory again
    const items = db.orderItems.filter(oi => oi.OrderID === orderId);
    let insufficientStock = false;
    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) {
        if (prod.StockLevel < oi.Quantity) insufficientStock = true;
      }
    });

    if (insufficientStock) {
      showToast(`Warning: Low stock to re-deduct items for order ${orderId}`, "warning");
    }

    items.forEach(oi => {
      const prod = db.products.find(p => p.ProductID === oi.ProductID);
      if (prod) prod.StockLevel -= oi.Quantity;
    });
  }

  saveDatabase();

  // Send tracking update email to customer
  sendTrackingStatusEmail(order, newStatus);

  // Re-render views
  renderCatalog();
  renderInventory();
  renderHistory();
  renderAnalytics();
  renderEmailLogs();
  renderOrderManager();

  showToast(`Order ${orderId} status updated to ${newStatus}`, "success");

  // Notify customer if active and matching (US9)
  if (activeCustomer === order.CustomerID) {
    let notificationText = `Notification: Your order <b>${orderId}</b> status has been updated to <b>${newStatus}</b>.`;
    switch (newStatus) {
      case "Pending":
        notificationText = `🔔 <b>Order Confirmation</b>: Your order <b>${orderId}</b> has been successfully confirmed and is now pending processing.`;
        break;
      case "Processing":
        notificationText = `⚙️ <b>Order Processing</b>: Your order <b>${orderId}</b> is now being packed and prepared for dispatch.`;
        break;
      case "Shipped":
        notificationText = `🚚 <b>Order Dispatched</b>: Great news! Your order <b>${orderId}</b> has been shipped and is on its way.`;
        break;
      case "Out for Delivery":
        notificationText = `📦 <b>Delivery Attempt</b>: A delivery attempt is in progress! Your order <b>${orderId}</b> is out for delivery today.`;
        break;
      case "Delivered":
        notificationText = `🎉 <b>Order Delivered</b>: Your order <b>${orderId}</b> has been successfully delivered. Thank you for shopping with us!`;
        break;
      case "Cancelled":
        notificationText = `⚠️ <b>Order Cancelled</b>: Your order <b>${orderId}</b> has been cancelled. A refund has been initiated to your original payment method.`;
        break;
      case "Returned":
        notificationText = `🔄 <b>Order Returned</b>: Your return request for order <b>${orderId}</b> has been processed. A courier will collect the items shortly.`;
        break;
    }
    addChatMessage('bot', notificationText);
  }
}

function sendTrackingStatusEmail(order, status) {
  const cust = db.customers.find(c => c.CustomerID === order.CustomerID) || { Name: "Valued Customer", Email: "customer@example.com", Address: "Not Provided" };
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

  const items = db.orderItems.filter(oi => oi.OrderID === order.OrderID);
  let tableHtml = `<table border="1" style="border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; margin-top: 15px; margin-bottom: 15px;"><thead><tr style="background-color: #6366f1; color: white;"><th>S.No</th><th style="text-align: left; padding: 8px;">Item Name</th><th style="text-align: center; padding: 8px;">Quantity</th></tr></thead><tbody>`;
  items.forEach((oi, idx) => {
    const prod = db.products.find(p => p.ProductID === oi.ProductID);
    const bg = idx % 2 === 0 ? "#f9fafb" : "#ffffff";
    tableHtml += `<tr style="background:${bg};"><td style="text-align: center; padding: 8px;">${idx + 1}</td><td style="padding: 8px;">${prod ? prod.Name : "Unknown Item"}</td><td style="text-align: center; padding: 8px;">${oi.Quantity}</td></tr>`;
  });
  tableHtml += `</tbody></table>`;

  const emailBodyText = `Dear ${cust.Name},\n\nWe would like to inform you that your order ${order.OrderID} has been updated to status: **${status}**.\n\nOrder Details:\n${tableHtml}\n\nDelivery Option: ${order.PreferredDelivery}\nTotal Amount: ₹${order.TotalAmount.toFixed(2)}\nShipping Address: ${cust.Address}\n\nYou can track your shipment status live in the Order Tracker panel.\n\nRegards,\nIntelligent Order Assistant Team`;

  db.emailLogs.push({
    EmailLogID: `EM-${order.OrderID.substring(4)}-TRK-${Date.now().toString().slice(-4)}`,
    OrderID: order.OrderID,
    RecipientEmail: cust.Email,
    SentAt: nowStr,
    Status: "Sent",
    Subject: `Order Tracking Update: ${order.OrderID} is now ${status}`,
    EmailBody: emailBodyText
  });
  saveDatabase();

  // Send real email via SMTP if configured
  const isSmtpReady = smtpConfig.host && smtpConfig.username && smtpConfig.password && smtpConfig.senderEmail;
  if (isSmtpReady) {
    const subject = `Order Tracking Update: ${order.OrderID} is now ${status}`;
    const totalFormatted = `₹${order.TotalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff; color: #1e293b;">
        <div style="text-align: center; border-bottom: 2px solid #6366f1; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #6366f1; margin: 0; font-size: 24px;">Intelligent Order Assistant</h2>
          <p style="color: #64748b; margin: 5px 0 0 0; font-size: 14px;">Order Status Tracker</p>
        </div>
        <p style="font-size: 16px; line-height: 1.5;">Dear <strong>${cust.Name}</strong>,</p>
        <p style="font-size: 15px; line-height: 1.5; color: #1e293b;">
          We would like to inform you that your order <strong>${order.OrderID}</strong> status has been updated to: 
          <strong style="color: #6366f1; text-transform: uppercase;">${status}</strong>.
        </p>
        
        <h3 style="color: #1e293b; border-bottom: 1px solid #e2e8f0; padding-bottom: 5px; margin-top: 25px;">Order Details</h3>
        ${tableHtml}
        
        <table style="width: 100%; font-size: 14px; color: #475569; border-collapse: collapse; margin-top: 15px;">
          <tr>
            <td style="padding: 4px 0;"><strong>Delivery Option:</strong></td>
            <td style="text-align: right;">${order.PreferredDelivery}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Shipping Address:</strong></td>
            <td style="text-align: right;">${cust.Address}</td>
          </tr>
          <tr style="border-top: 1px solid #e2e8f0; font-size: 16px; color: #1e293b;">
            <td style="padding: 10px 0;"><strong>Total Amount:</strong></td>
            <td style="text-align: right; color: #6366f1;"><strong>${totalFormatted}</strong></td>
          </tr>
        </table>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #f8fafc; border-radius: 8px; font-size: 12px; color: #64748b; text-align: center; border: 1px solid #f1f5f9;">
          You can track your shipment status live in the Order Tracker panel.<br/>
          &copy; 2026 Hoshō Digital. All rights reserved.
        </div>
      </div>
    `;

    sendSmtpEmail(cust.Email, subject, htmlContent);
  }
}

function sendQuickTrackingUpdateEmail(orderId) {
  const order = db.orders.find(o => o.OrderID === orderId);
  if (!order) return;
  sendTrackingStatusEmail(order, order.Status);
  renderEmailLogs();
  showToast(`Resent tracking email for order ${orderId}`, "success");
}
