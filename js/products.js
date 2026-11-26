
let products = [
    {
        id: 1,
        name: "Yonex Astrox 99 Pro",
        price: 4200000,
        image: "https://thegioicaulong.vn/wp-content/uploads/2022/09/ynx-ax99-p-3.webp"
    },
    {
        id: 2,
        name: "Yonex Nanoflare 800",
        price: 3500000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl1Rc0PiRBn36dayUEpBwDmTE3yij1os_2FZLLUntwRQ&s=10"
    },
    {
        id: 3,
        name: "Li-Ning Axforce 90",
        price: 3800000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFMxZA2-vXN3kSISHwT1ZJeF0QEr8_bXBwKixvWrK-zA&s"
    },
    {
        id: 4,
        name: "Victor Thruster Ryuga",
        price: 2900000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKQUPWKEC1zGvcvy8WgueM8rTdlIQ0Pd5ofCwFxNkrwQ&s=10"
    },
    {
        id: 5,
        name: "Yonex Arcsaber 11 Pro",
        price: 3200000,
        image: "https://thegioicaulong.vn/wp-content/uploads/2022/09/ynx-arc11-p-1-510x510-1.webp"
    },
    {
        id: 6,
        name: "Li-Ning Halbertec 8000",
        price: 2700000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBBX43E4IOjRSYnFh8PCI-bYyxJstMZSsO6g_Hc0_Gng&s=10"
    }
];

let productList = document.getElementById("danhSachSanPham");
let searchInput = document.getElementById("timKiem");

function capNhatSoLuongGioHang() {
    let gioHang = JSON.parse(localStorage.getItem("gioHang")) || [];
    let soLuong = 0;

    gioHang.forEach(function(item) {
        soLuong += item.quantity;
    });

    let hienThi = document.getElementById("soLuongGioHang");

    if (hienThi) {
        hienThi.innerText = soLuong;
    }
}

function showProducts(list) {
    productList.innerHTML = "";

    if (list.length == 0) {
        productList.innerHTML = "<p>Không tìm thấy sản phẩm.</p>";
        return;
    }

    list.forEach(function(product) {
        productList.innerHTML += `
            <div class="sanPhamItem">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="gia">${Number(product.price).toLocaleString("vi-VN")}đ</p>
                <button onclick="addToCart(${product.id})">Thêm vào giỏ</button>
            </div>
        `;
    });
}

function addToCart(id) {
    let product = products.find(function(item) {
        return item.id == id;
    });

    if (!product) {
        return;
    }

    let gioHang = JSON.parse(localStorage.getItem("gioHang")) || [];

    let sanPhamCu = gioHang.find(function(item) {
        return item.id == id;
    });

    if (sanPhamCu) {
        sanPhamCu.quantity++;
    } else {
        gioHang.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem("gioHang", JSON.stringify(gioHang));

    capNhatSoLuongGioHang();

    alert("Đã thêm sản phẩm vào giỏ hàng!");
}

async function loadProducts() {
    try {
        productList.innerHTML = "<p>Đang tải sản phẩm...</p>";

        let data = await db.collection("sanPham").get();

        if (data.empty) {
            let batch = db.batch();

            products.forEach(function(product) {
                let productRef = db.collection("sanPham").doc(String(product.id));
                batch.set(productRef, product);
            });

            await batch.commit();

            data = await db.collection("sanPham").get();
        }

        products = [];

        data.forEach(function(doc) {
            products.push(doc.data());
        });

        products.sort(function(a, b) {
            return a.id - b.id;
        });

        showProducts(products);

    } catch (error) {
        console.log("Lỗi tải sản phẩm:", error);
        productList.innerHTML = "<p>Không thể tải sản phẩm.</p>";
    }
}

searchInput.addEventListener("input", function() {
    let keyword = searchInput.value.toLowerCase();

    let result = products.filter(function(product) {
        return product.name.toLowerCase().includes(keyword);
    });

    showProducts(result);
});

capNhatSoLuongGioHang();
loadProducts();
