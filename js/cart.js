
let danhSachGioHang = document.getElementById("danhSachGioHang");
let tongTien = document.getElementById("tongTien");
let nutThanhToan = document.getElementById("nutThanhToan");

let gioHang = JSON.parse(localStorage.getItem("gioHang")) || [];

function luuGioHang() {
    localStorage.setItem("gioHang", JSON.stringify(gioHang));
}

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

    gioHang.forEach(function(product, index) {
        let thanhTien = product.price * product.quantity;
        tong += thanhTien;

        danhSachGioHang.innerHTML += `
            <div class="cartItem">
                <img src="${product.image}" alt="${product.name}">

                <div class="cartInfo">
                    <h3>${product.name}</h3>
                    <p>${product.price.toLocaleString("vi-VN")}đ</p>

                    <div class="soLuong">
                        <button onclick="giamSoLuong(${index})">-</button>
                        <span>${product.quantity}</span>
                        <button onclick="tangSoLuong(${index})">+</button>
                    </div>
                </div>

                <button class="xoaSanPham" onclick="xoaSanPham(${index})">
                    Xóa
                </button>
            </div>
        `;
    });

    tongTien.innerText = tong.toLocaleString("vi-VN") + "đ";
}

function tangSoLuong(index) {
    gioHang[index].quantity++;
    luuGioHang();
    hienThiGioHang();
}

function giamSoLuong(index) {
    if (gioHang[index].quantity > 1) {
        gioHang[index].quantity--;
    } else {
        gioHang.splice(index, 1);
    }

    luuGioHang();
    hienThiGioHang();
}

function xoaSanPham(index) {
    gioHang.splice(index, 1);
    luuGioHang();
    hienThiGioHang();
}

nutThanhToan.addEventListener("click", function() {
    if (gioHang.length == 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    window.location.href = "checkout.html";
});

hienThiGioHang();
