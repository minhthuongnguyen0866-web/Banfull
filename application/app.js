// TODO 1: render products thành cards trong #catalog bằng createElement/textContent.
// TODO 2: gắn listener cho #query, #category và #sort.
// TODO 3: cập nhật cartCount/cartTotal khi thêm sản phẩm.
// TODO 4: kiểm tra form #contact bằng checkValidity() và báo kết quả.
// Dữ liệu mẫu nằm trong README; xem solution ở gói riêng để đối chiếu.

// Dữ liệu 6 sản phẩm khớp 4 danh mục trong <select id="category">
const products = [
  { id: 1, name: "Laptop Nova 14", category: "Laptop", price: 18990000, badge: "SALE", art: "assets/item-1.svg", desc: "Laptop mỏng nhẹ, pin lâu, phù hợp học tập và văn phòng." },
  { id: 2, name: "Tai nghe AirBeat", category: "Âm thanh", price: 1290000, badge: "NEW", art: "assets/item-2.svg", desc: "Chống ồn tốt, kết nối Bluetooth ổn định." },
  { id: 3, name: "Chuột không dây Swift", category: "Phụ kiện", price: 490000, badge: "", art: "assets/item-3.svg", desc: "Thiết kế công thái học, bấm êm tay." },
  { id: 4, name: "Bàn phím Compact", category: "Phụ kiện", price: 890000, badge: "SALE", art: "assets/item-4.svg", desc: "Gọn nhẹ, gõ êm, tương thích Windows và macOS." },
  { id: 5, name: "Màn hình View 24", category: "Màn hình", price: 3790000, badge: "", art: "assets/item-5.svg", desc: "Màn hình 24 inch IPS Full HD, màu sắc rõ nét." },
  { id: 6, name: "Webcam Clear HD", category: "Phụ kiện", price: 790000, badge: "NEW", art: "assets/item-6.svg", desc: "Hình ảnh Full HD sắc nét cho học và họp online." }
];

// Lấy thẻ #catalog để vẽ card sản phẩm vào
const catalogEl = document.getElementById("catalog");

// Đổi số thành định dạng tiền Việt Nam: 18.990.000 ₫
function formatCurrency(amount) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(amount);
}

// Hàm vẽ danh sách sản phẩm ra #catalog bằng createElement & textContent
function renderProducts(list) {
  catalogEl.innerHTML = "";

  list.forEach(function (p) {
    const col = document.createElement("div");
    col.className = "col";

    const card = document.createElement("article");
    card.className = "card product-card shadow-sm border-0 position-relative";

    const img = document.createElement("img");
    img.src = p.art;
    img.alt = p.name;
    img.className = "card-img-top product-art p-2";
    card.appendChild(img);

    if (p.badge) {
      const badge = document.createElement("span");
      badge.className = p.badge === "SALE"
        ? "badge text-bg-danger position-absolute top-0 start-0 m-2"
        : "badge text-bg-success position-absolute top-0 start-0 m-2";
      badge.textContent = p.badge;
      card.appendChild(badge);
    }

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const cat = document.createElement("p");
    cat.className = "small text-uppercase text-secondary mb-1";
    cat.textContent = p.category;

    const title = document.createElement("h3");
    title.className = "h6 card-title fw-bold mb-1";
    title.textContent = p.name;

    const price = document.createElement("p");
    price.className = "price mb-2";
    price.textContent = formatCurrency(p.price);

    const desc = document.createElement("p");
    desc.className = "small text-secondary mb-3 flex-grow-1";
    desc.textContent = p.desc;

    const btnRow = document.createElement("div");
    btnRow.className = "d-flex gap-2 mt-auto";

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary btn-sm flex-fill";
    addBtn.textContent = "Thêm vào giỏ";

    const detailBtn = document.createElement("button");
    detailBtn.type = "button";
    detailBtn.className = "btn btn-outline-primary btn-sm";
    detailBtn.textContent = "Chi tiết";

    btnRow.append(addBtn, detailBtn);
    body.append(cat, title, price, desc, btnRow);
    card.appendChild(body);
    col.appendChild(card);
    catalogEl.appendChild(col);
  });
}



// Lấy các thẻ điều khiển lọc & thông báo rỗng
const queryInput = document.getElementById("query");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const emptyEl = document.getElementById("empty");

// Hàm lọc theo từ khóa + danh mục + sắp xếp
function applyFilters() {
  const q = queryInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const sort = sortSelect.value;

  // filter() tạo ra mảng MỚI nên không làm xáo trộn thứ tự gốc của products
  const result = products.filter(function (p) {
    const matchText =
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    const matchCategory = cat === "all" || p.category === cat;
    return matchText && matchCategory;
  });

  // Sắp xếp theo giá nếu người dùng chọn
  if (sort === "low") {
    result.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sort === "high") {
    result.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  // Nếu không có sản phẩm nào thì hiện alert #empty, ngược lại ẩn đi
  emptyEl.classList.toggle("d-none", result.length > 0);

  // Vẽ lại danh sách sau khi lọc
  renderProducts(result);
}

// Gắn sự kiện cho 3 ô điều khiển
queryInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);
// Gọi vẽ lần đầu tiên
applyFilters();