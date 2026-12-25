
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
    },
    {
        id: 7,
        name: "Yonex Astrox 100 ZZ",
        price: 4500000,
        image: "LINK_ANH_SAN_PHAM_7"
    },
    {
        id: 8,
        name: "Yonex Nanoflare 1000 Z",
        price: 4300000,
        image: "LINK_ANH_SAN_PHAM_8"
    },
    {
        id: 9,
        name: "Li-Ning Axforce 100",
        price: 3900000,
        image: "LINK_ANH_SAN_PHAM_9"
    },
    {
        id: 10,
        name: "Victor Auraspeed 100X",
        price: 3100000,
        image: "LINK_ANH_SAN_PHAM_10"
    },
    {
        id: 11,
        name: "Yonex Astrox 88D Pro",
        price: 3600000,
        image: "LINK_ANH_SAN_PHAM_11"
    },
    {
        id: 12,
        name: "Li-Ning Halbertec 9000",
        price: 3400000,
        image: "LINK_ANH_SAN_PHAM_12"
    },
    {
        id: 13,
        name: "Yonex Astrox 88S Pro",
        price: 3500000,
        image: "LINK_ANH_SAN_PHAM_13"
    },
    {
        id: 14,
        name: "Yonex Arcsaber 7 Pro",
        price: 2800000,
        image: "LINK_ANH_SAN_PHAM_14"
    },
    {
        id: 15,
        name: "Li-Ning Axforce 80",
        price: 3300000,
        image: "LINK_ANH_SAN_PHAM_15"
    },
    {
        id: 16,
        name: "Victor Thruster F C",
        price: 3000000,
        image: "LINK_ANH_SAN_PHAM_16"
    },
    {
        id: 17,
        name: "Yonex Nanoflare 700 Pro",
        price: 2900000,
        image: "LINK_ANH_SAN_PHAM_17"
    },
    {
        id: 18,
        name: "Li-Ning Axforce 90 Dragon",
        price: 4100000,
        image: "LINK_ANH_SAN_PHAM_18"
    },
    {
        id: 19,
        name: "Victor Auraspeed 90K II",
        price: 3200000,
        image: "LINK_ANH_SAN_PHAM_19"
    },
    {
        id: 20,
        name: "Yonex Duora Z Strike",
        price: 3700000,
        image: "LINK_ANH_SAN_PHAM_20"
    }
];

let productList = document.getElementById("danhSachSanPham");
let searchInput = document.getElementById("timKiem");

// Cập nhật số lượng sản phẩm trong giỏ hàng
async function capNhatSoLuongGioHang(user) {
    let hienThi = document.getElementById("soLuongGioHang");

    if (!hienThi) {
        return;
    }

    if (!user) {
        hienThi.innerText = 0;
        return;
    }

    try {
        let data = await db.collection("carts")
            .doc(user.uid)
            .collection("items")
            .get();

        let soLuong = 0;

        data.forEach(function(doc) {
            soLuong += doc.data().quantity;
        });

        hienThi.innerText = soLuong;

    } catch (error) {
        console.log("Lỗi cập nhật số lượng giỏ hàng:", error);
    }
}

// Hiển thị danh sách sản phẩm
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

// Thêm sản phẩm vào Firestore
async function addToCart(id) {
    let user = auth.currentUser;

    if (!user) {
        alert("Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng!");
        window.location.href = "sigin.html";
        return;
    }

    let product = products.find(function(item) {
        return item.id == id;
    });

    if (!product) {
        return;
    }

    try {
        let cartRef = db.collection("carts")
            .doc(user.uid)
            .collection("items")
            .doc(String(product.id));

        let data = await cartRef.get();

        if (data.exists) {
            let soLuong = data.data().quantity;

            await cartRef.update({
                quantity: soLuong + 1
            });
        } else {
            await cartRef.set({
                quantity: 1
            });
        }

        await capNhatSoLuongGioHang(user);

        alert("Đã thêm sản phẩm vào giỏ hàng!");

    } catch (error) {
        console.log("Lỗi thêm sản phẩm:", error);
        alert("Không thể thêm sản phẩm vào giỏ hàng!");
    }
}

// Tải danh sách sản phẩm từ Firestore
async function loadProducts() {
    try {
        productList.innerHTML = "<p>Đang tải sản phẩm...</p>";

        let data = await db.collection("sanPham").get();

        let batch = db.batch();

        products.forEach(function(product) {
            let productRef = db.collection("sanPham").doc(String(product.id));

            if (!data.docs.some(function(doc) {
                return doc.id == String(product.id);
            })) {
                batch.set(productRef, product);
            }
        });

        await batch.commit();

        data = await db.collection("sanPham").get();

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

// Tìm kiếm sản phẩm
searchInput.addEventListener("input", function() {
    let keyword = searchInput.value.toLowerCase();

    let result = products.filter(function(product) {
        return product.name.toLowerCase().includes(keyword);
    });

    showProducts(result);
});

// Theo dõi trạng thái đăng nhập
auth.onAuthStateChanged(function(user) {
    capNhatSoLuongGioHang(user);
});

// Khởi chạy
loadProducts();
