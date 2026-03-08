// Trong JavaScript (đặc biệt từ ES2022 trở đi), class có thể có public và private property/method để kiểm soát khả năng truy cập dữ liệu. Đây là một phần của encapsulation (đóng gói) trong OOP.

// Tôi sẽ giải thích theo thứ tự từ cơ bản → chi tiết → behavior trong JS engine.

// 1. Public Property / Method là gì?

// Public nghĩa là có thể truy cập từ bất kỳ đâu.

// Ví dụ:

// class User {
//   constructor(name) {
//     this.name = name; // public property
//   }

//   sayHello() {        // public method
//     console.log("Hello " + this.name);
//   }
// }

// const user = new User("Hien");

// console.log(user.name); // OK
// user.sayHello();        // OK
// Access
// user.name
// user.sayHello()

// 👉 Public = ai cũng truy cập được

// 2. Private Property / Method là gì?

// Private nghĩa là chỉ được truy cập bên trong class.

// JavaScript dùng ký hiệu:

// #

// Ví dụ:

// class User {
//   #password;

//   constructor(name, password) {
//     this.name = name;
//     this.#password = password;
//   }

//   #encryptPassword() {
//     return "encrypted-" + this.#password;
//   }

//   getPassword() {
//     return this.#encryptPassword();
//   }
// }

// const user = new User("Hien", "123456");

// console.log(user.getPassword());
// Truy cập private từ bên ngoài
// user.#password

// ❌ Syntax Error

// Private field '#password' must be declared in an enclosing class
// 3. So sánh Public vs Private
// 	Public	Private
// Syntax	name	#name
// Access bên ngoài	✅ Có	❌ Không
// Access trong class	✅ Có	✅ Có
// Access subclass	✅ Có	❌ Không
// 4. Ví dụ thực tế (encapsulation)
// class BankAccount {
//   #balance = 0;

//   deposit(amount) {
//     this.#balance += amount;
//   }

//   withdraw(amount) {
//     if (amount > this.#balance) {
//       throw new Error("Not enough money");
//     }
//     this.#balance -= amount;
//   }

//   getBalance() {
//     return this.#balance;
//   }
// }

// const account = new BankAccount();

// account.deposit(100);

// console.log(account.getBalance());

// Output

// 100

// Nhưng:

// account.#balance

// ❌ Error

// 5. Private Method

// Private method dùng để ẩn logic nội bộ.

// class Payment {
//   process(cardNumber) {
//     const encrypted = this.#encrypt(cardNumber);
//     console.log(encrypted);
//   }

//   #encrypt(number) {
//     return "encrypted-" + number;
//   }
// }

// Bên ngoài không gọi được:

// payment.#encrypt()

// ❌ Error

// 6. Private Static

// Private có thể dùng với static.

// class Counter {
//   static #count = 0;

//   static increment() {
//     this.#count++;
//   }

//   static getCount() {
//     return this.#count;
//   }
// }

// Counter.increment();
// Counter.increment();

// console.log(Counter.getCount());
// 7. Private vs Convention _

// Trước ES2022 dev thường dùng:

// _name

// Ví dụ:

// class User {
//   constructor(name) {
//     this._name = name;
//   }
// }

// Nhưng:

// user._name

// vẫn truy cập được.

// 👉 chỉ là convention, không phải private thật.

// 8. Behavior quan trọng của Private

// Private property:

// không nằm trên prototype

// không enumerable

// không accessible bằng bracket

// Ví dụ:

// Object.keys(user)

// không thấy private field.

// 9. Private và Inheritance

// Private không được kế thừa.

// class A {
//   #secret = 123;
// }

// class B extends A {
//   test() {
//     console.log(this.#secret);
//   }
// }

// ❌ Error

// Private field '#secret' must be declared in an enclosing class
// 10. Private field được lưu ở đâu?

// JS engine lưu private field trong internal slot.

// Không nằm trong:

// object property
// prototype

// Ví dụ object thực tế:

// User instance
//  ├─ name
//  └─ [[PrivateFields]]
//       └─ #password
// 11. Kiểm tra private field

// JS có syntax:

// #field in obj

// Ví dụ:

// class Test {
//   #value = 10;

//   check(obj) {
//     return #value in obj;
//   }
// }
// 12. Private vs Closure

// Trước khi có #, dev dùng closure để tạo private.

// function Counter() {
//   let count = 0;

//   this.inc = function () {
//     count++;
//   };

//   this.get = function () {
//     return count;
//   };
// }

// count không truy cập được từ ngoài.

// 13. Khi nào nên dùng Private?

// Use case phổ biến:

// 1️⃣ Sensitive data
// password
// token
// apiKey
// 2️⃣ Internal state
// cache
// internal flag
// connection
// 3️⃣ Helper method
// validate
// encrypt
// format
// 14. Ví dụ thực tế Frontend

// Model object:

// class Cart {
//   #items = [];

//   add(item) {
//     this.#items.push(item);
//   }

//   get totalPrice() {
//     return this.#items.reduce((sum, item) => sum + item.price, 0);
//   }
// }
// 15. Performance

// Private field:

// access nhanh gần như property

// JS engine optimize bằng internal slot

// Performance gần như:

// this.name
// this.#name
// 16. Tổng kết
// 	Public	Private
// Syntax	name	#name
// Access outside	✅	❌
// Access inside class	✅	✅
// Access subclass	✅	❌
// Security	thấp	cao