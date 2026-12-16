// let status = 404;
const status = 404; // sửa: không gán lại nên dùng const
const retries = 0;
const env = 'staging';
// const errorCount = '0';
const errorCount = 0; // sửa 5: chuỗi '0' -> số 0
const actualTitle = 'Perfex CRM | Anh Tester Demo - Login';

// if (status = 200) {
//   console.log('Trang phản hồi thành công');
// }
// sửa 1: = (gán) -> === (so sánh); thêm else để in mã status
if (status === 200) {
  console.log('Trang phản hồi thành công');
} else {
  console.log(`Trang phản hồi mã ${status}`);
}

// const retryCount = retries || 3;
const retryCount = retries ?? 3; // sửa 2: || -> ?? để giữ nguyên giá trị 0
console.log(`Số lần chạy lại: ${retryCount}`);

let baseUrl;
// switch (env) {
//   case 'dev':
//     baseUrl = 'https://dev.crm.example.com';
//   case 'staging':
//     baseUrl = 'https://staging.crm.example.com';
//   case 'prod':
//     baseUrl = 'https://crm.anhtester.com';
// }
switch (env) {
  case 'dev':
    baseUrl = 'https://dev.crm.example.com';
    break; // sửa 3: thêm break
  case 'staging':
    baseUrl = 'https://staging.crm.example.com';
    break; // sửa 3: thêm break
  case 'prod':
    baseUrl = 'https://crm.anhtester.com';
    break; // sửa 3: thêm break
  default: // sửa 4: thêm default cho env không hợp lệ
    console.log(`ENV "${env}" không hợp lệ`);
    process.exit(1);
}
console.log(`Mở trang: ${baseUrl}`);

// const result = errorCount == 0 ? (actualTitle.includes('Login') ? 'PASS' : 'FAIL-TITLE') : 'FAIL-ERROR';
// sửa 5: == -> === với số 0
// sửa 6: bỏ toán tử 3 ngôi lồng nhau, viết lại bằng if / else if / else
let result;
if (errorCount !== 0) {
  result = 'FAIL-ERROR';
} else if (!actualTitle.includes('Login')) {
  result = 'FAIL-TITLE';
} else {
  result = 'PASS';
}
console.log(result);
