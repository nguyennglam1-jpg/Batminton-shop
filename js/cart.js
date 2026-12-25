
let danhSachGioHang = document.getElementById("danhSachGioHang");
let tongTien = document.getElementById("tongTien");
let nutThanhToan = document.getElementById("nutThanhToan");

let gioHang = [];
let userHienTai = null;

// Hiển thị giỏ hàng
function hienThiGioHang() {
    danhSachGioHang.innerHTML = "";

    if (gioHang.length == 0) {
        danhSachGioHang.innerHTML = `
            <div class="gioHangTrong">
                <h3>Giỏ hàng đang trống</h3>
                <p>Hãy chọn sản phẩm bạn yêu thích.</p>
                <a href="index.html">Quay lại mua hàng</a>
            </div>
        `;

        tongTien.innerText = "0đ";
        return;
    }

    let tong = 0;

    gioHang.forEach(function(product) {
        let thanhTien = product.price * product.quantity;
        tong += thanhTien;

        danhSachGioHang.innerHTML += `
            <div class="cartItem">
                <img src="${product.image}" alt="${product.name}">

                <div class="cartInfo">
                    <h3>${product.name}</h3>
                    <p>${Number(product.price).toLocaleString("vi-VN")}đ</p>

                    <div class="soLuong">
                        <button onclick="giamSoLuong('${product.id}')">-</button>
                        <span>${product.quantity}</span>
                        <button onclick="tangSoLuong('${product.id}')">+</button>
                    </div>
                </div>

                <button class="xoaSanPham" onclick="xoaSanPham('${product.id}')">
                    Xóa
                </button>
            </div>
        `;
    });

    tongTien.innerText = tong.toLocaleString("vi-VN") + "đ";
}

// Lấy giỏ hàng từ Firestore
async function loadCart() {
    if (!userHienTai) {
        gioHang = [];
        hienThiGioHang();
        return;
    }

    try {
        let data = await db.collection("carts")
            .doc(userHienTai.uid)
            .collection("items")
            .get();

        gioHang = [];

        for (let doc of data.docs) {
            let cartItem = doc.data();

            let productData = await db.collection("sanPham")
                .doc(doc.id)
                .get();

            if (productData.exists) {
                let product = productData.data();

                gioHang.push({
                    id: doc.id,
                    name: product.name,
                    price: Number(product.price),
                    image: product.image,
                    quantity: cartItem.quantity
                });
            }
        }

        hienThiGioHang();

    } catch (error) {
        console.log("Lỗi tải giỏ hàng:", error);
        danhSachGioHang.innerHTML = "<p>Không thể tải giỏ hàng.</p>";
    }
}

// Tăng số lượng sản phẩm
async function tangSoLuong(id) {
    try {
        let cartRef = db.collection("carts")
            .doc(userHienTai.uid)
            .collection("items")
            .doc(String(id));

        let data = await cartRef.get();

        if (data.exists) {
            let soLuong = data.data().quantity;

            if (soLuong >= 99) {
                alert("Số lượng tối đa là 99!");
                return;
            }

            await cartRef.update({
                quantity: soLuong + 1
            });

            await loadCart();
        }

    } catch (error) {
        console.log("Lỗi tăng số lượng:", error);
        alert("Không thể cập nhật số lượng!");
    }
}

// Giảm số lượng sản phẩm
async function giamSoLuong(id) {
    try {
        let cartRef = db.collection("carts")
            .doc(userHienTai.uid)
            .collection("items")
            .doc(String(id));

        let data = await cartRef.get();

        if (data.exists) {
            let soLuong = data.data().quantity;

            if (soLuong > 1) {
                await cartRef.update({
                    quantity: soLuong - 1
                });
            } else {
                await cartRef.delete();
            }

            await loadCart();
        }

    } catch (error) {
        console.log("Lỗi giảm số lượng:", error);
        alert("Không thể cập nhật số lượng!");
    }
}

// Xóa sản phẩm khỏi giỏ hàng
async function xoaSanPham(id) {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
        return;
    }

    try {
        await db.collection("carts")
            .doc(userHienTai.uid)
            .collection("items")
            .doc(String(id))
            .delete();

        await loadCart();

    } catch (error) {
        console.log("Lỗi xóa sản phẩm:", error);
        alert("Không thể xóa sản phẩm!");
    }
}

// Chuyển sang trang đặt hàng
nutThanhToan.addEventListener("click", function() {
    if (gioHang.length == 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    window.location.href = "checkout.html";
});

// Kiểm tra trạng thái đăng nhập
auth.onAuthStateChanged(function(user) {
    userHienTai = user;

    if (!user) {
        gioHang = [];
        hienThiGioHang();

        danhSachGioHang.innerHTML = `
            <div class="gioHangTrong">
                <h3>Bạn chưa đăng nhập</h3>
                <p>Vui lòng đăng nhập để xem giỏ hàng.</p>
                <a href="sigin.html">Đăng nhập</a>
            </div>
        `;

        return;
    }

    loadCart();
});
