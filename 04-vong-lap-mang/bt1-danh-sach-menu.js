const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];

// làm sạch bằng map
const lamSachMenu = menu.map((item) => item.trim());

// bỏ phần tử rỗng bằng filter
const items = lamSachMenu.filter((item) => item !== '');

// in từng tên kèm số thứ tự từ 1 bằng for
for (let i = 0; i < items.length; i++) {
  console.log(`${i + 1}. ${items[i]}`);
}

// check có "Projects" hay không
console.log(items.includes('Projects'));