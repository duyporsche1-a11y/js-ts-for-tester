const number1Text = '  $2,400.00 ';
const number2Text = '3.600.000 ₫';
const text1 = 'Showing 1 to 25 of 137 entries';

//clean and convert to number
const number1 = Number(number1Text.replaceAll(',', '').replace('$', '').trim());
const number2 = Number(number2Text.replaceAll('.', '').replace('₫', '').trim());
const number3 = Number(text1.split(' ')[5]);

console.log(number1, typeof number1);
console.log(number2, typeof number2);
console.log(number3, typeof number3);
