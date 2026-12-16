const globalTotalCustomer = "10000"; //Giả sử lấy

function getCustomerTotal() {
  //Dùng automation Playwight để get text từ UI số lượng cutsomer
  const totalCustomer = "4585"; //Giả sử lấy được số lượng customer là 4584
  console.log("Tổng số lượng customer bên ngoài hàm: " + globalTotalCustomer);
  return totalCustomer; //Mang giá trị ra ngoài hàm để có thể sử dụng ở bên ngoài hàm
}

function getCustomerTotal2() {
  //Dùng automation Playwight để get text từ UI số lượng cutsomer
  const totalCustomer = "4584"; //Giả sử lấy được số lượng customer là 4584
  console.log("Tổng số lượng customer bên trong hàm: " + totalCustomer);
}

console.log("Tổng số lượng customer: " + getCustomerTotal());
console.log("Tổng số lượng customer 2: " + getCustomerTotal2());

const totalCustomer = getCustomerTotal(); //Gán giá trị trả về của hàm vào biến totalCustomer
console.log("So sánh Tổng số lượng customer (gán biến): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));


// hàm có trả về (return) thì có thể gán giá trị trả về của hàm vào biến
// còn hàm không có return thì không thể gán giá trị trả về của hàm vào biến được

function verifyTheCustomerTotal() {
  //loginCRM
  // tới trang customer
  const totalCustomer = getCustomerTotal(); //Gán giá trị trả về của hàm vào biến totalCustomer
  // so sánh với giá trị mong muốn
  console.log("So sánh Tổng số lượng customer (hàm verify): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));
}

verifyTheCustomerTotal();

function getCustomerTotalOnDashboard() {
    const totalCustomerOnDashboard = "200"; 
    console.log("Tổng số lượng customer trong dashboard: " + totalCustomerOnDashboard);
    return totalCustomerOnDashboard;
}

function verifyTheCustomerTotalOnDashboard() {
      //loginCRM
      //tới dashboard
      // tới trang customer
      // get total customer from UI
  const totalCustomer = getCustomerTotal(); //Gán giá trị trả về của hàm vào biến totalCustomer
     //back to dashboard
     // get total customer from dshboard page
    const totalCustomerOnDashboard = getCustomerTotalOnDashboard(); //Giả sử lấy được số lượng customer là 4584
     // so sánh với giá trị mong muốn
  console.log("So sánh Tổng số lượng customer (hàm verify): " + (totalCustomer === "4584" ? "Đúng" : "Sai"));
}
