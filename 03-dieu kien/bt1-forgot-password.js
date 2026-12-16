const pageTitle = '\n            Forgot Password        ';
const mongDoi = 'Forgot Password';
// const cleanTitle = pageTitle.trim(); 
const cleanTitle = pageTitle; 

// if else
if (cleanTitle === mongDoi) {
  console.log('PASS');
} else {
  console.log(`FAIL: mong đợi là "${mongDoi}", thực tế là "${cleanTitle}"`);
}

// toán tử 3 ngôi
console.log(cleanTitle === mongDoi ? 'PASS' : 'FAIL');