
async function kiemTraFirebase() {
    let thongBao = document.getElementById("thongBao");

    thongBao.innerText = "Đang kiểm tra...";

    try {
        let ketQua = await db.collection("sanPham").limit(1).get();

        thongBao.innerText = "Kết nối Firebase thành công!";
    } catch (loi) {
        console.log(loi);
        thongBao.innerText = "Kết nối thất bại! Hãy kiểm tra lại cấu hình Firebase và Rules.";
    }
}
