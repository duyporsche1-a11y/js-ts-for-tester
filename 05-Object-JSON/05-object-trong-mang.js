// Dữ liệu giả lập theo dạng một API danh sách khách hàng hay trả về
const response = {
  status: 200,
  data: {
    total: 2,
    customers: [
      {
        id: 1,
        company: 'Anh Tester Co',
        isActive: true,
        contacts: [
          { name: 'Mint', email: 'mint@example.com', isPrimary: true },
          { name: 'Bùi', email: 'bui@example.com', isPrimary: false },
        ],
      },
      {
        id: 2,
        company: 'Beta Ltd',
        isActive: false,
        contacts: [
          { name: 'Trúc', email: 'truc@example.com', isPrimary: true },
          { name: 'Hân', email: 'han@example.com', isPrimary: false },
        ],
      },
      {
        id: 3,
        company: 'Gamma Inc',
        isActive: true,
        contacts: [
          { name: 'CJ', email: 'cj@example.com', isPrimary: true },
          { name: 'Sweet', email: 'sweet@example.com', isPrimary: false },
        ],
        VAT: 10
      }
    ],
  },
};

// 1. In cả cục: phần lồng sâu bị ghi gọn thành [Object]
console.log(response);


for (const customer of response.data.customers) {
  console.log(`${customer.company}: ${customer.contacts.length} liên hệ`);

  for (const contact of customer.contacts) {
    console.log(`  - ${contact.name} (${contact.email})`);
  }
}