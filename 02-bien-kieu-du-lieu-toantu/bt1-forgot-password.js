const tabTitle = 'Perfex CRM | Anh Tester Demo - Login';
const baseUrl = 'https://crm.anhtester.com';
const forgotPathUrl = '/admin/authentication/forgot_password';
const rawHeading = '\n            Forgot Password        '; 
const rawButton = '\n                    Confirm                ';

let fullUrl = baseUrl + forgotPathUrl;
console.log(fullUrl);

let cleanHeading = rawHeading.trim();
let cleanButton = rawButton.trim();
console.log(cleanHeading);
console.log(cleanButton);


// in ra độ dài của heading và button trước và sau khi trim
console.log('heading trước khi trim: ' + rawHeading.length);
console.log('heading sau khi trim: ' + cleanHeading.length);

console.log('====================');

console.log('button trước khi trim: ' + rawButton.length);
console.log('button sau khi trim: ' + cleanButton.length);

// kiểm tra tiêu đề trang
let isHeadingCorrect = cleanHeading === 'Forgot Password';
let hasForgot = tabTitle.includes('Forgot');  
console.log('Heading đúng:', isHeadingCorrect);
console.log('Tab chứa Forgot:', hasForgot);