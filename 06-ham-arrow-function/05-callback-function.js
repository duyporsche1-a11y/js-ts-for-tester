const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// Hàm nhận MỘT HÀM KHÁC (callback), rồi gọi lại nó cho từng user
function chayVoiMoiUser(danhSach, callback) {
  for (const user of danhSach) {
    callback(user); //biến tham số sẽ nhận giá trị là hàm inEmail, inRole, inLoginPath, rồi gọi lại nó với user là tham số truyền vào
  }
}

// Cách 1: truyền một hàm có tên. Viết inEmail, KHÔNG viết inEmail()
function inEmail(user) {
  console.log('Email:', user.email);
}

function inRole(user) {
  console.log('Role:', user.role);
}

function inLoginPath(user) {
  console.log('Login Path:', user.loginPath);
}


chayVoiMoiUser(users, inEmail);
chayVoiMoiUser(users, inRole);
chayVoiMoiUser(users, inLoginPath);