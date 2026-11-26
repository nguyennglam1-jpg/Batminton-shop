
let formDangKy = document.getElementById("formDangKy");
let formDangNhap = document.getElementById("formDangNhap");
let thongBao = document.getElementById("thongBao");

if (formDangKy) {
    formDangKy.addEventListener("submit", async function(event) {
        event.preventDefault();

        let hoTen = document.getElementById("hoTen").value.trim();
        let email = document.getElementById("email").value.trim();
        let matKhau = document.getElementById("matKhau").value;
        let xacNhanMatKhau = document.getElementById("xacNhanMatKhau").value;

        if (matKhau !== xacNhanMatKhau) {
            thongBao.innerText = "Mật khẩu xác nhận không khớp!";
            return;
        }

        if (matKhau.length < 6) {
            thongBao.innerText = "Mật khẩu phải có ít nhất 6 ký tự!";
            return;
        }

        try {
            let ketQua = await auth.createUserWithEmailAndPassword(email, matKhau);

            await ketQua.user.updateProfile({
                displayName: hoTen
            });

            await db.collection("nguoiDung").doc(ketQua.user.uid).set({
                hoTen: hoTen,
                email: email,
                ngayTao: firebase.firestore.FieldValue.serverTimestamp()
            });

            thongBao.innerText = "Đăng ký thành công!";

            setTimeout(function() {
                window.location.href = "index.html";
            }, 1500);

        } catch (loi) {
            console.log(loi);

            if (loi.code == "auth/email-already-in-use") {
                thongBao.innerText = "Email này đã được đăng ký!";
            } else if (loi.code == "auth/invalid-email") {
                thongBao.innerText = "Email không hợp lệ!";
            } else if (loi.code == "auth/weak-password") {
                thongBao.innerText = "Mật khẩu quá yếu!";
            } else {
                thongBao.innerText = "Đăng ký thất bại: " + loi.message;
            }
        }
    });
}

if (formDangNhap) {
    formDangNhap.addEventListener("submit", async function(event) {
        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let matKhau = document.getElementById("matKhau").value;

        try {
            await auth.signInWithEmailAndPassword(email, matKhau);

            thongBao.innerText = "Đăng nhập thành công!";

            setTimeout(function() {
                window.location.href = "index.html";
            }, 1000);

        } catch (loi) {
            console.log(loi);
            thongBao.innerText = "Email hoặc mật khẩu không chính xác!";
        }
    });
}

