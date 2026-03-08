// call, apply, và bind là 3 method của Function trong JavaScript dùng để kiểm soát giá trị this khi gọi function.

// Đây là phần rất quan trọng trong JS vì this không được quyết định lúc function được định nghĩa mà lúc function được gọi (runtime binding).

// 1. Vấn đề gốc: this trong JavaScript

// Trong JavaScript, this phụ thuộc vào cách gọi function.

// Ví dụ:

// const person = {
//   name: "Hien",
//   sayHello() {
//     console.log(this.name);
//   }
// };

// person.sayHello();

// Output

// Hien

// Vì this = person.

// Nhưng nếu tách function ra:

// const sayHello = person.sayHello;

// sayHello();

// Output

// undefined

// Vì:

// this = global object (hoặc undefined trong strict mode)

// 👉 call, apply, bind được tạo ra để ép giá trị this theo ý muốn.

// 2. Function.prototype.call()
// Syntax
// function.call(thisArg, arg1, arg2, arg3)
// Ý nghĩa

// gọi function ngay lập tức

// truyền this

// truyền từng argument riêng lẻ

// Ví dụ
// function greet() {
//   console.log("Hello " + this.name);
// }

// const user = { name: "Hien" };

// greet.call(user);

// Output

// Hello Hien
// Ví dụ với arguments
// function introduce(age, city) {
//   console.log(this.name, age, city);
// }

// const user = { name: "Hien" };

// introduce.call(user, 23, "Hanoi");

// Output

// Hien 23 Hanoi
// 3. Function.prototype.apply()
// Syntax
// function.apply(thisArg, [argsArray])
// Khác với call:

// arguments truyền bằng array

// Ví dụ
// function introduce(age, city) {
//   console.log(this.name, age, city);
// }

// const user = { name: "Hien" };

// introduce.apply(user, [23, "Hanoi"]);

// Output giống call.

// 4. Function.prototype.bind()
// Syntax
// function.bind(thisArg, arg1, arg2)
// Khác hoàn toàn:

// không gọi function

// trả về function mới

// Ví dụ
// function greet() {
//   console.log("Hello " + this.name);
// }

// const user = { name: "Hien" };

// const greetUser = greet.bind(user);

// greetUser();

// Output

// Hello Hien
// 5. So sánh 3 method
// 	call	apply	bind
// gọi function	✅	✅	❌
// return	return value	return value	new function
// arguments	list	array	list
// 6. Visualization

// Function gốc

// greet()
// call
// greet.call(user)
// ↓
// run greet with this=user
// apply
// greet.apply(user, [args])
// ↓
// run greet with this=user
// bind
// greet.bind(user)
// ↓
// create new function
// ↓
// call later
// 7. Use case thực tế
// 1️⃣ Borrow method
// const person1 = {
//   name: "Hien",
//   greet() {
//     console.log("Hello " + this.name);
//   }
// };

// const person2 = {
//   name: "Lan"
// };

// person1.greet.call(person2);

// Output

// Hello Lan

// 👉 person2 mượn method của person1

// 8. Function borrowing với Array

// Một trick JS nổi tiếng:

// const arrayLike = {
//   0: "a",
//   1: "b",
//   length: 2
// };

// Array.prototype.join.call(arrayLike, "-");

// Output

// a-b
// 9. Math.max với apply
// const numbers = [1, 5, 9, 3];

// Math.max.apply(null, numbers);

// Output

// 9

// Trước khi có:

// spread operator
// Modern way
// Math.max(...numbers)
// 10. bind trong React (classic)

// Trước React Hooks:

// class Button extends React.Component {
//   constructor() {
//     super();
//     this.handleClick = this.handleClick.bind(this);
//   }

//   handleClick() {
//     console.log(this);
//   }
// }

// Nếu không bind:

// this = undefined
// 11. Partial function với bind

// Bind có thể pre-set arguments.

// function multiply(a, b) {
//   return a * b;
// }

// const double = multiply.bind(null, 2);

// console.log(double(5));

// Output

// 10
// 12. bind chaining
// function greet() {
//   console.log(this.name);
// }

// const user = { name: "Hien" };

// const f = greet.bind(user);

// f();

// Nếu bind lại:

// f.bind({ name: "Lan" })();

// Output vẫn:

// Hien

// 👉 bind chỉ có hiệu lực lần đầu

// 13. call/apply với constructor
// function Animal(name) {
//   this.name = name;
// }

// function Dog(name) {
//   Animal.call(this, name);
// }

// const d = new Dog("Lucky");

// 👉 dùng cho inheritance cũ trước class

// 14. call/apply với arguments object
// function sum() {
//   return Array.prototype.reduce.call(arguments, (a, b) => a + b);
// }

// sum(1,2,3);
// 15. Implementation concept (simplified)

// Cách call hoạt động:

// Pseudo code:

// Function.prototype.myCall = function(obj, ...args) {
//   obj.fn = this;
//   const result = obj.fn(...args);
//   delete obj.fn;
//   return result;
// }
// 16. Arrow function và call/apply/bind

// Arrow function không có this riêng.

// const obj = {
//   name: "Hien",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// obj.greet();

// Output

// undefined

// Và:

// obj.greet.call({name:"Lan"})

// ❌ không thay đổi được this

// 17. Performance

// Bind:

// tạo function mới

// tốn memory hơn call/apply

// Call/apply:

// gọi trực tiếp

// Nhưng trong thực tế không đáng kể.

// 18. Tóm tắt
// Method	Khi nào dùng
// call	gọi function với this custom
// apply	giống call nhưng args array
// bind	tạo function mới với this cố định