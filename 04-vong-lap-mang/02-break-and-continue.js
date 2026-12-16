// Chạy lần lượt 5 test case, đánh số từ 1 đến 5
for (let testNumber = 1; testNumber <= 5; testNumber++) {
  if (testNumber === 2) {
    console.log(`TC${testNumber}: đang tạm tắt, bỏ qua`);
    continue; // nhảy sang lượt kế tiếp của vòng lặp, bỏ qua các câu lệnh phía dưới 
  }
  if (testNumber === 4) {
    console.log(`TC${testNumber}: trang đăng nhập không mở được, dừng chạy`);
    break; // thoát hẳn vòng lặp
  }
  console.log(`TC${testNumber}: PASS`);
}
console.log('Kết thúc');



for(let i = 1; i <= 10; i++) {
// chờ phần tử đến khi xuất hiện
console.log(`Đang chờ giây thứ ` + i);
    if(i === 5) {
        console.log(`Đã thấy phần tử số ${i} dừng chờ`);
        break; // thoát hẳn vòng lặp
        }
}