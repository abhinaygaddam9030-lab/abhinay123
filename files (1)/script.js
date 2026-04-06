// ─────────────────────────────────────────
//  LOGIN
// ─────────────────────────────────────────
function login_GAbhinay_24BCE0612() {
  const user = document.getElementById("username_24BCE0612").value.trim();
  const pass = document.getElementById("password_24BCE0612").value;
  const err  = document.getElementById("loginError_24BCE0612");

  if (user && pass) {
    window.location.href = "index.html";
  } else {
    err.style.display = "block";
    setTimeout(() => { err.style.display = "none"; }, 3000);
  }
}

// Enter key on password field
document.addEventListener("DOMContentLoaded", () => {
  const pw = document.getElementById("password_24BCE0612");
  if (pw) {
    pw.addEventListener("keydown", (e) => {
      if (e.key === "Enter") login_GAbhinay_24BCE0612();
    });
  }
});


// ─────────────────────────────────────────
//  IMAGE PREVIEW
// ─────────────────────────────────────────
function previewImage(input) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById("imagePreview");
    const icon    = document.getElementById("uploadIcon");
    const text    = document.getElementById("uploadText");
    preview.src           = e.target.result;
    preview.style.display = "block";
    if (icon) icon.style.display = "none";
    if (text) text.style.display = "none";
  };
  reader.readAsDataURL(input.files[0]);
}


// ─────────────────────────────────────────
//  ADD PRODUCT
// ─────────────────────────────────────────
let productCount = 0;

function addProduct_GAbhinay_24BCE0612() {
  const name    = document.getElementById("name_24BCE0612").value.trim();
  const price   = document.getElementById("price_24BCE0612").value.trim();
  const contact = document.getElementById("contact_24BCE0612").value.trim();
  const imgFile = document.getElementById("image_24BCE0612").files[0];

  if (!name || !price || !contact || !imgFile) {
    showToast("⚠ Please fill all fields!", "error");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {

    // hide empty state
    const empty = document.getElementById("emptyState");
    if (empty) empty.style.display = "none";

    // unique id for this card
    const cardId = "card_" + Date.now();

    // build card element
    const card = document.createElement("div");
    card.className = "productCard_24BCE0612";
    card.id = cardId;
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${reader.result}" alt="${name}">
      </div>
      <div class="card-body">
        <div class="card-name">${name}</div>
        <div class="card-price">₹${parseFloat(price).toLocaleString('en-IN')}</div>
        <div class="card-contact">📞 ${contact}</div>
      </div>
      <div class="card-footer">
        <span class="sold-label">Mark as sold</span>
        <button class="btn-delete" onclick="deleteProduct('${cardId}')">
          🗑 Delete
        </button>
      </div>
    `;

    document.getElementById("productList_24BCE0612").appendChild(card);

    // update counters
    productCount++;
    updateCounter();

    // reset form
    document.getElementById("name_24BCE0612").value    = "";
    document.getElementById("price_24BCE0612").value   = "";
    document.getElementById("contact_24BCE0612").value = "";
    document.getElementById("image_24BCE0612").value   = "";
    const preview = document.getElementById("imagePreview");
    const icon    = document.getElementById("uploadIcon");
    const text    = document.getElementById("uploadText");
    if (preview) { preview.style.display = "none"; preview.src = ""; }
    if (icon)    icon.style.display = "block";
    if (text)    text.style.display = "block";

    showToast("✅ Product listed successfully!");
  };

  reader.readAsDataURL(imgFile);
}


// ─────────────────────────────────────────
//  DELETE PRODUCT
// ─────────────────────────────────────────
function deleteProduct(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;

  // slide-out animation then remove
  card.style.transition  = "all 0.35s ease";
  card.style.opacity     = "0";
  card.style.transform   = "scale(0.85) translateY(-10px)";

  setTimeout(() => {
    card.remove();
    productCount--;
    updateCounter();

    // show empty state if no products left
    const list = document.getElementById("productList_24BCE0612");
    if (list && list.children.length === 0) {
      const empty = document.getElementById("emptyState");
      if (empty) empty.style.display = "block";
    }

    showToast("🗑 Product removed!", "error");
  }, 350);
}


// ─────────────────────────────────────────
//  HELPERS
// ─────────────────────────────────────────
function updateCounter() {
  const listed = document.getElementById("listedCount");
  const badge  = document.getElementById("countBadge");
  if (listed) listed.textContent = productCount;
  if (badge)  badge.textContent  = productCount + " item" + (productCount !== 1 ? "s" : "");
}

function showToast(msg, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent    = msg;
  toast.style.color        = type === "error" ? "#f75c7c" : "#6af7c8";
  toast.style.borderColor  = type === "error" ? "#f75c7c" : "#6af7c8";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}
