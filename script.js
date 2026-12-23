const soLuongEl = document.getElementById("soluong");
const tongTienEl = document.getElementById("tongtien");
const btnXoa = document.getElementById("xoa");

let tongSoLuong = 0;
let tongTien = 0;

function capNhat() {
    soLuongEl.textContent = tongSoLuong;
    tongTienEl.textContent = tongTien + "₫";
}

const danhSach = document.querySelector(".danhsach");

danhSach.addEventListener("click", (event) => {
    const btn = event.target.closest(".giohang");
    if (!btn) return;

    const card = btn.closest(".sanpham");
    const gia = Number(card.dataset.price);

    tongSoLuong += 1;
    tongTien += gia;
    capNhat();
});

btnXoa.addEventListener("click", () => {
    tongSoLuong = 0;
    tongTien = 0;
    capNhat();
});