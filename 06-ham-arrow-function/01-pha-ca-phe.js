// // Công thức pha cà phê: viết MỘT lần, pha bao nhiêu ly cũng được
function phaCaPhe(loai, soMuongDuong, soMuongSua) {
  const ly = `1 ly ${loai}, ${soMuongDuong} muỗng đường, ${soMuongSua} muỗng sữa`;
  return ly; // ly cà phê làm ra = giá trị trả về
}

// Gọi hàm: mỗi lần một nguyên liệu khác
const lyCuaAn = phaCaPhe('bạc xỉu', 2, 1);
const lyCuaBinh = phaCaPhe('cà phê đen', 0, 0);

console.log(lyCuaAn);
console.log(lyCuaBinh);


function loginCRM(){
    const email = "admin@example.com";
    const password = "123456";
    
    console.log('Đăng nhập CRM');
    console.log('Điền email: ' + email);
    console.log('Điền password: ' + password);
}

loginCRM();