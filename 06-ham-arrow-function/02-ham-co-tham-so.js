
function loginCRM(email, password){

    console.log('Đăng nhập CRM');
    console.log('Điền email: ' + email);
    console.log('Điền password: ' + password);
}

loginCRM("admin@example.com", "123456");
loginCRM("user@example.com", "654321");
loginCRM("guest@example.com", "guest123");



function tinhLaiSuat(soTienVay, laiSuat, thoiGianVay){

    const tienLai = soTienVay * (laiSuat/100) * thoiGianVay;
    return tienLai;
}

const tienLaiCuoi = tinhLaiSuat(100000000, 0.8, 12);
console.log('Tiền lãi: ' + tienLaiCuoi);

const tienLaiCuoi2 = tinhLaiSuat(200000000, 0.6, 6);
console.log('Tiền lãi: ' + tienLaiCuoi2);