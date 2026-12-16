1 + 2 + '3' // 33
'1' + 2 + 3 // 15 ?
'5' * '2' // Error ?
'a' === 'A' // false
'Login' !== 'login' // true
0.1 + 0.2 === 0.3 // true
'a-b-c'.replace('-', '') // 'abc'
'Remember me'.split(' ').length // 10
typeof Number('abc') // 'number'
true && false || true // true ?


console.log(1 + 2 + '3'); 
console.log('1' + 2 + 3); // expected: '123', + đi từ trái sang phải, gặp chuỗi thì nối chuỗi.
console.log('5' * '2'); // expected: 10 (JavaScript converts the strings to numbers for multiplication)
console.log('a' === 'A'); 
console.log('Login' !== 'login'); 
console.log(0.1 + 0.2 === 0.3); // Máy lưu số thực dưới dạng nhị phân. 0.1 và 0.2 không biểu diễn chính xác được
                               // nên 0.1 + 0.2 ra 0.30000000000000004, khác 0.3
                               // Trong test, số tiền thập phân không nên so bằng === trực tiếp 
console.log('a-b-c'.replace('-', '')); 
console.log('Remember me'.split(' ').length); // expected: 2 (the string is split into an array of two elements: ['Remember', 'me'])
console.log(typeof Number('abc')); // expected: 'number' (Number('abc') is NaN, which is of type 'number')
console.log(true && false || true); // expected: true. && ưu tiên cao hơn ||, nên tính true && false trước, ra false
                                    //Sau đó false || true ra true.