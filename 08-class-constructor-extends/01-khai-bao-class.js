class HocSinh {

    diaChiTruong ="Hà Nội";

    constructor(ten, tuoi, diaChi) {
        this.name = ten;
        this.age = tuoi;
        this.address = diaChi;
    }

    getInfo() {
        console.log("Họ tên: " + this.name);
        console.log("Tuổi: " + this.age)  
        console.log("Địa chỉ: " + this.address);
        console.log("Địa chỉ trường: " + this.diaChiTruong)
    }
}

const hocSinh1 = new HocSinh("Nguyễn Văn A", 20, "Hạ Long");
const hocSinh2 = new HocSinh("Nguyễn Văn B", 21, "Hồ Chí Minh");
const hocSinh3 = new HocSinh("Nguyễn Văn C", 22, "Đà Nẵng");

hocSinh1.getInfo();
hocSinh2.getInfo();
hocSinh3.getInfo();