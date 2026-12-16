// ghép chuỗi
let firstName = 'Anh';
let lastName = 'Duy';
let fullName = firstName + ' ' + lastName; // ghép chuỗi bằng toán tử cộng

console.log("Họ và Tên: " + fullName);
console.log(fullName);


let number1 = 100;
let numberString = "200";
console.log(number1 + numberString); // 100200

// tách chuỗi dùng split() và lấy phần tử trong mảng kết quả
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login - Dashboard';
const pageTitleArray = pageTitle.split(' - '); // tách chuỗi pageTitle thành mảng các phần tử, dùng ký tự
// ['Perfex CRM | Anh Tester Demo', 'Login', 'Dashboard']
console.log(pageTitleArray);
console.log(pageTitleArray[2]); // lấy phần tử thứ 3 trong mảng pageTitleArray, là chuỗi 'Dashboard'

let str1 = pageTitleArray[1];
console.log(str1 === 'Login'); // true
let str2 = pageTitleArray[2];
console.log(str2 === 'Dashboard'); // true

let str3 = "Showing 1 to 25 of 4,254 entries";
let soItem = str3.split(' ')[5]; // tách chuỗi str3 thành mảng các phần tử, dùng ký tự khoảng trắng
console.log(soItem); // lấy phần tử thứ 6 trong mảng, là chuỗi '4,254'
let soItemNumber = Number(soItem.replace(',', '')); // loại bỏ dấu phẩy và chuyển chuỗi thành số nguyên

console.log(soItemNumber); // 4254
console.log(soItem === 4254); // false, vì soItem là chuỗi '4,254' còn 4254 là số nguyên
console.log(soItemNumber + 16); // 4270
