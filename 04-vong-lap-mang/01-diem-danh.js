// Điểm danh lớp có 5 bạn: cùng một việc, làm 5 lần
// i++ là tăng giá trị của i lên 1 đơn vị sau mỗi lần lặp
// i+=2 là tăng giá trị của i lên 2 đơn vị sau mỗi lần lặp

for (let i = 1; i < 10; i+=2) {
//   console.log(`Điểm danh bạn số ${i}`);
  console.log(`Điểm danh bạn số ` + i);
}
console.log('\n => Điểm danh xong');


for(let i = 0; i <= 20; i++) {
    // kiểm tra số chẵn
  if(i % 2 === 0) {
    console.log(`số ${i} là số chẵn`);
  } else {
    console.log(`số ${i} là số lẻ`);
  }
}