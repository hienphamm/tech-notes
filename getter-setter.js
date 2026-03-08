// Getter và Setter là cơ chế trong JavaScript cho phép bạn định nghĩa cách đọc (get) và ghi (set) giá trị của một property, thay vì truy cập trực tiếp.

// Nói đơn giản:

// Getter → chạy khi đọc property

// Setter → chạy khi gán property

// 1. Ví dụ cơ bản
// class User {
//   constructor(name) {
//     this._name = name;
//   }

//   get name() {
//     return this._name;
//   }

//   set name(value) {
//     this._name = value;
//   }
// }

// const user = new User("Hien");

// console.log(user.name); // gọi getter

// user.name = "Minh";     // gọi setter

// Điều đặc biệt:

// user.name

// trông giống property, nhưng thực chất đang gọi function.

// 2. Vì sao phải dùng Getter / Setter?

// Có 4 lý do chính:

// 1️⃣ Validation dữ liệu
// class User {
//   constructor(age) {
//     this._age = age;
//   }

//   set age(value) {
//     if (value < 0) {
//       throw new Error("Age must be positive");
//     }
//     this._age = value;
//   }

//   get age() {
//     return this._age;
//   }
// }
// user.age = -5

// ❌ Error

// 👉 ngăn dữ liệu sai.

// 2️⃣ Computed property

// Getter có thể tính toán giá trị.

// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }

//   get area() {
//     return this.width * this.height;
//   }
// }

// const rect = new Rectangle(10, 5);

// console.log(rect.area); // 50

// Không cần:

// rect.getArea()

// 👉 code clean hơn.

// 3️⃣ Encapsulation (đóng gói)

// Ngăn truy cập trực tiếp.

// Convention:

// _name

// dấu _ nghĩa là private-like.

// class User {
//   constructor(name) {
//     this._name = name;
//   }

//   get name() {
//     return this._name.toUpperCase();
//   }
// }
// user.name

// Output:

// HIEN
// 4️⃣ Side effects

// Khi thay đổi giá trị có thể trigger logic khác.

// class Product {
//   constructor(price) {
//     this._price = price;
//   }

//   set price(value) {
//     this._price = value;
//     console.log("Price updated!");
//   }

//   get price() {
//     return this._price;
//   }
// }
// 3. Tại sao phải dùng _name?

// Nếu viết như sau:

// class User {
//   set name(value) {
//     this.name = value;
//   }
// }

// Sẽ gây infinite recursion.

// Setter gọi lại setter.

// Maximum call stack exceeded

// Vì vậy dùng:

// this._name
// 4. Getter / Setter thực chất là gì trong JS?

// Bên dưới JavaScript engine, chúng là property descriptor.

// Ví dụ:

// Object.defineProperty(obj, "name", {
//   get() { ... },
//   set(value) { ... }
// })

// Class syntax chỉ là syntax sugar.

// 5. Getter không cần setter
// class Circle {
//   constructor(radius) {
//     this.radius = radius;
//   }

//   get diameter() {
//     return this.radius * 2;
//   }
// }
// circle.diameter

// 👉 read-only property.

// 6. Setter không cần getter (hiếm)
// class Logger {
//   set log(value) {
//     console.log(value);
//   }
// }

// logger.log = "Hello"
// 7. Getter/Setter trong Object

// Không cần class.

// const user = {
//   firstName: "Hien",
//   lastName: "Pham",

//   get fullName() {
//     return this.firstName + " " + this.lastName;
//   }
// }

// console.log(user.fullName)
// 8. Static getter / setter

// Có thể dùng với static.

// class Config {
//   static _version = "1.0";

//   static get version() {
//     return this._version;
//   }
// }

// console.log(Config.version)
// 9. So sánh với method
// Method
// user.getName()
// Getter
// user.name

// Getter làm code tự nhiên như property.

// 10. Memory & performance

// Getter/Setter:

// không tạo thêm property

// chỉ là function được gọi khi access

// Performance:

// gần như giống function call

// chênh lệch rất nhỏ

// 11. Ví dụ thực tế frontend
// React model
// class Cart {
//   constructor(items) {
//     this.items = items;
//   }

//   get totalPrice() {
//     return this.items.reduce((sum, item) => sum + item.price, 0);
//   }
// }
// cart.totalPrice
// 12. Tóm tắt
// 	Getter	Setter
// Mục đích	đọc giá trị	ghi giá trị
// Trigger	obj.prop	obj.prop = value
// Return	phải có	không cần
// Params	không có	1 param
// 13. Quy tắc quan trọng
// get prop()
// set prop(value)

// tên phải giống nhau

// setter chỉ có 1 param

// 14. Câu hỏi phỏng vấn hay gặp

// 1️⃣ Getter có thể async không?

// ❌ Không nên.

// get data() {
//   return fetch(...)
// }

// dễ gây confusion.

// 2️⃣ Getter có được cache không?

// ❌ Không.

// Mỗi lần access đều chạy.

// 3️⃣ Getter nằm ở đâu trong memory?

// 👉 prototype