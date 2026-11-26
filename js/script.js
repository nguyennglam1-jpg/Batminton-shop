
let khuVucTaiKhoan = document.getElementById("khuVucTaiKhoan");

firebase.auth().onAuthStateChanged(function(user) {
    if (user) {
        let ten = user.displayName || user.email || "Người dùng";
        let chuCai = ten.charAt(0).toUpperCase();

        khuVucTaiKhoan.innerHTML = "";

        let avatarLink = document.createElement("a");
        avatarLink.href = "profile.html";
        avatarLink.className = "avatarLink";
        avatarLink.title = "Thông tin cá nhân";

        if (user.photoURL) {
            let avatar = document.createElement("img");
            avatar.src = user.photoURL;
            avatar.alt = "Avatar";
            avatar.className = "avatarNguoiDung";
            avatarLink.appendChild(avatar);
        } else {
            let avatar = document.createElement("div");
            avatar.className = "avatarChu";
            avatar.innerText = chuCai;
            avatarLink.appendChild(avatar);
        }

        khuVucTaiKhoan.appendChild(avatarLink);

        let nutDangXuat = document.createElement("button");
        nutDangXuat.className = "nutDangXuat";
        nutDangXuat.innerText = "Đăng xuất";

        nutDangXuat.onclick = function() {
            firebase.auth().signOut().then(function() {
                window.location.href = "index.html";
            }).catch(function(error) {
                alert("Đăng xuất thất bại: " + error.message);
            });
        };

        khuVucTaiKhoan.appendChild(nutDangXuat);
    } else {
        khuVucTaiKhoan.innerHTML = `
            <a href="sigin.html" class="nutTaiKhoan">Đăng nhập</a>
            <a href="register.html" class="nutTaiKhoan">Đăng ký</a>
        `;
    }
});
