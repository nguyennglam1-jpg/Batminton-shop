
let formProfile = document.getElementById("formProfile");
let hoTen = document.getElementById("hoTen");
let email = document.getElementById("email");
let avatar = document.getElementById("avatar");
let chonAnh = document.getElementById("chonAnh");
let thongBao = document.getElementById("thongBao");

let nguoiDung = null;
let anhMoi = null;

firebase.auth().onAuthStateChanged(async function(user) {
    if (user) {
        nguoiDung = user;

        try {
            let data = await firebase.firestore()
                .collection("nguoiDung")
                .doc(user.uid)
                .get();

            let thongTin = data.exists ? data.data() : {};

            hoTen.value = thongTin.hoTen || user.displayName || "";
            email.value = user.email || "";
            avatar.src = user.photoURL || thongTin.avatar ||
                "https://placehold.co/150x150?text=Avatar";
        } catch (error) {
            thongBao.innerText = "Không thể tải thông tin tài khoản.";
        }
    } else {
        window.location.href = "sigin.html";
    }
});

chonAnh.addEventListener("change", function() {
    let file = chonAnh.files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            thongBao.innerText = "Vui lòng chọn file ảnh!";
            chonAnh.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            thongBao.innerText = "Ảnh không được lớn hơn 5MB!";
            chonAnh.value = "";
            return;
        }

        anhMoi = file;

        let reader = new FileReader();

        reader.onload = function(event) {
            avatar.src = event.target.result;
        };

        reader.readAsDataURL(file);
        thongBao.innerText = "";
    }
});

formProfile.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!nguoiDung) {
        return;
    }

    let tenMoi = hoTen.value.trim();
    let emailMoi = email.value.trim();

    if (tenMoi == "" || emailMoi == "") {
        thongBao.innerText = "Vui lòng nhập đầy đủ thông tin!";
        return;
    }

    try {
        thongBao.style.color = "#278653";
        thongBao.innerText = "Đang cập nhật...";

        let anhURL = nguoiDung.photoURL || "";

        if (anhMoi) {
            let duongDan = "avatars/" + nguoiDung.uid + "/" + Date.now() + "_" + anhMoi.name;
            let anhRef = firebase.storage().ref().child(duongDan);

            await anhRef.put(anhMoi);
            anhURL = await anhRef.getDownloadURL();
        }

        await nguoiDung.updateProfile({
            displayName: tenMoi,
            photoURL: anhURL
        });

        if (emailMoi != nguoiDung.email) {
            await nguoiDung.updateEmail(emailMoi);
        }

        await firebase.firestore()
            .collection("nguoiDung")
            .doc(nguoiDung.uid)
            .set({
                hoTen: tenMoi,
                email: emailMoi,
                avatar: anhURL
            }, { merge: true });

        thongBao.style.color = "green";
        thongBao.innerText = "Cập nhật thông tin thành công!";

        anhMoi = null;
        chonAnh.value = "";

    } catch (error) {
        thongBao.style.color = "red";

        if (error.code == "auth/requires-recent-login") {
            thongBao.innerText = "Bạn cần đăng nhập lại trước khi đổi email.";
        } else {
            thongBao.innerText = "Cập nhật thất bại: " + error.message;
        }
    }
});
