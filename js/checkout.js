
let formThanhToan = document.getElementById("formThanhToan");
let danhSachXacNhan = document.getElementById("danhSachXacNhan");
let tongTien = document.getElementById("tongTien");
let thongBao = document.getElementById("thongBao");
let nutDatHang = document.getElementById("nutDatHang");
let ketQua = document.getElementById("ketQua");

let gioHang = [];
let tong = 0;
let nguoiDung = null;

// Lấy giỏ hàng từ Firestore
async function loadCart() {
    gioHang = [];
    tong = 0;

    if (!nguoiDung) {
        return;
    }

    try {
        let data = await db.collection("carts")
            .doc(nguoiDung.uid)
            .collection("items")
            .get();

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

        hienThiDonHang();

    } catch (error) {
        console.log("Lỗi tải giỏ hàng:", error);
        danhSachXacNhan.innerHTML = "<p>Không thể tải đơn hàng.</p>";
        nutDatHang.disabled = true;
    }
}

// Hiển thị danh sách xác nhận đơn hàng
function hienThiDonHang() {
    danhSachXacNhan.innerHTML = "";
    tong = 0;

    if (gioHang.length == 0) {
        danhSachXacNhan.innerHTML = "<p>Giỏ hàng đang trống.</p>";
        tongTien.innerText = "0đ";
        nutDatHang.disabled = true;
        return;
    }

    gioHang.forEach(function(product) {
        let thanhTien = product.price * product.quantity;
        tong += thanhTien;

        danhSachXacNhan.innerHTML += `
            <div class="sanPham">
                <span>${product.name} x ${product.quantity}</span>
                <strong>${thanhTien.toLocaleString("vi-VN")}đ</strong>
            </div>
        `;
    });

    tongTien.innerText = tong.toLocaleString("vi-VN") + "đ";
    nutDatHang.disabled = false;
}

// Xóa giỏ hàng trên Firestore
async function xoaGioHang() {
    let data = await db.collection("carts")
        .doc(nguoiDung.uid)
        .collection("items")
        .get();

    let batch = db.batch();

    data.forEach(function(doc) {
        batch.delete(doc.ref);
    });

    await batch.commit();
}

// Kiểm tra trạng thái đăng nhập
auth.onAuthStateChanged(async function(user) {
    nguoiDung = user;

    if (!user) {
        formThanhToan.style.display = "none";
        danhSachXacNhan.innerHTML = `
            <p>Bạn cần <a href="sigin.html">đăng nhập</a> trước khi đặt hàng.</p>
        `;
        tongTien.innerText = "0đ";
        return;
    }

    formThanhToan.style.display = "flex";

    await loadCart();
});

// Xử lý đặt hàng
formThanhToan.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!nguoiDung) {
        thongBao.innerText = "Bạn cần đăng nhập trước khi đặt hàng.";
        return;
    }

    // Tải lại giỏ hàng trước khi đặt
    await loadCart();

    if (gioHang.length == 0) {
        thongBao.innerText = "Giỏ hàng đang trống.";
        return;
    }

    let hoTen = document.getElementById("hoTen").value.trim();
    let soDienThoai = document.getElementById("soDienThoai").value.trim();
    let diaChi = document.getElementById("diaChi").value.trim();
    let ghiChu = document.getElementById("ghiChu").value.trim();

    if (!hoTen || !soDienThoai || !diaChi) {
        thongBao.innerText = "Vui lòng nhập đầy đủ thông tin.";
        return;
    }

    nutDatHang.disabled = true;
    nutDatHang.innerText = "Đang xử lý...";
    thongBao.innerText = "";

    try {
        // Lưu đơn hàng vào Firestore
        await db.collection("donHang").add({
            uid: nguoiDung.uid,
            email: nguoiDung.email,
            hoTen: hoTen,
            soDienThoai: soDienThoai,
            diaChi: diaChi,
            ghiChu: ghiChu,
            sanPham: gioHang,
            tongTien: tong,
            trangThai: "Chờ xác nhận",
            ngayDat: firebase.firestore.FieldValue.serverTimestamp()
        });

        // Xóa giỏ hàng sau khi đặt thành công
        await xoaGioHang();

        gioHang = [];
        tong = 0;

        formThanhToan.style.display = "none";

        ketQua.innerHTML = `
            <h2>Đặt hàng thành công!</h2>
            <p>Đơn hàng của bạn đã được lưu.</p>
            <a href="index.html">Tiếp tục mua hàng</a>
        `;

        hienThiDonHang();

    } catch (error) {
        console.log("Lỗi đặt hàng:", error);
        thongBao.innerText = "Không thể đặt hàng. Vui lòng thử lại.";
        nutDatHang.disabled = false;
        nutDatHang.innerText = "Xác nhận đặt hàng";
    }
});
