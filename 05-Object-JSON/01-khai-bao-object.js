// Thẻ nhân viên: nhiều thông tin của MỘT người gom vào một Object
const nhanVien = {
  ten: 'An',
  tuoi: 25,
  diaChi: "Ha Noi",
  daKyHopDong: true,
};


let hocSinh = {
  hoTen: "Nguyen Van B",
  tuoi: 18,
  diaChi: "Ha Noi",
  lop: "12A1",
  diemTB: 8.5
};


let sanPham = {
  ten: "Iphone 14 Pro Max",
  gia: 30000000,
  hangSX: "Apple",
  namSX: 2022,
  baoHanh: true
};


// truy xuất giá trị của object
console.log(hocSinh.hoTen);
console.log(hocSinh.diemTB);
console.log(sanPham.gia + 1000000);


let login = {
  username: "admin",
  password: "123456",
  isLogin: true
}

  // page.getByRole('textbox', { name: 'Username' }).fill(login.username);
  // page.getByRole('textbox', { name: 'Password' }).fill(login.password);