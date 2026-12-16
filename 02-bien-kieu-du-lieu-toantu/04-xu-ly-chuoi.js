// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length);// độ dài của chuỗi rawHeading là 28 ký tự, bao gồm cả các khoảng trắng và ký tự xuống dòng
console.log(rawHeading === 'Login');

const heading = rawHeading.trim(); // trim() loại bỏ khoảng trắng ở đầu và cuối chuỗi

console.log(heading);
console.log(heading.length); // độ dài của chuỗi heading là 5 ký tự, chỉ còn lại các ký tự 'Login'
console.log(heading === 'Login');

console.log('==========================================');

const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);


// ghép chuỗi
let firstName = 'Anh';
let lastName = 'Duy';
let fullName = firstName + ' ' + lastName; // ghép chuỗi bằng toán tử cộng

console.log("Họ và Tên: " + fullName);
console.log(fullName);


let number1 = 100;
let numberString = "200";
console.log(number1 + numberString); // 100200