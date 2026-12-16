const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  profile: {
    displayName: 'Admin Anh Tester',
    language: 'en',
    address: { city: 'Hà Nội', 
               country: 'Việt Nam' 
            },
  },
};

// truy xuất giá trị thuộc tính trong object nhiều cấp
console.log(adminUser.profile.displayName);
console.log(adminUser.profile.address.city);

// update city thành SG
adminUser.profile.address.city = 'SG';

console.log(adminUser.profile.address.city);

// xóa thuộc tính address trong profile
delete adminUser.profile.address.country
console.log(adminUser); // undefined