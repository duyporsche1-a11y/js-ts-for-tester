var baseUrl = 'https://crm.anhtester.com/'; // nên xài const thay vì var, vì const không thể gán lại giá trị, còn var có thể gán lại giá trị.
const loginUrl = '${baseUrl}/admin/authentication'; // xài backticks `` thay vì ''
                                                   // thừa / sau baseUrl, nên xóa 1 / đi
const rawHeading = '\n            Login        ';
const quantityText = '10';
const retryCount = 0; // nên xài let

console.log(loginUrl); // expected: 'https://crm.anhtester.com//admin/authentication'
console.log(rawHeading == 'Login'); // false, chưa trim() nên vẫn còn khoảng trắng
console.log(quantityText + 5); // 105, đổi kiểu Number(quantityText) + 5 sẽ ra 15
console.log('900' > '1250'); // true ? [JS so từng ký tự ('9' > '1'), nên ra true]

retryCount++;
console.log(retryCount);