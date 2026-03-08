// 1. 4 Rules quyết định this trong JavaScript

// this không phụ thuộc nơi function được viết, mà phụ thuộc cách function được gọi (call-site).

// Có 4 rule chính (theo thứ tự ưu tiên):

// 1. new binding
// 2. explicit binding (call, apply, bind)
// 3. implicit binding
// 4. default binding

// Nếu nhiều rule cùng áp dụng → rule phía trên thắng.

// 1️⃣ Default Binding

// Xảy ra khi function được gọi đơn giản.

// function show() {
//   console.log(this);
// }

// show();
// Non-strict mode
// this = window (browser)
// this = global (Node)
// Strict mode
// this = undefined
// 2️⃣ Implicit Binding

// Khi function được gọi thông qua object.

// const user = {
//   name: "Hien",
//   greet() {
//     console.log(this.name);
//   }
// };

// user.greet();
// this = user
// Implicit binding bị mất
// const greet = user.greet;

// greet();
// this = window / undefined

// Vì call-site không còn object nữa.

// 3️⃣ Explicit Binding

// Dùng:

// call
// apply
// bind

// Ví dụ:

// function greet() {
//   console.log(this.name);
// }

// const user = { name: "Hien" };

// greet.call(user);
// this = user
// 4️⃣ new Binding

// Khi function được gọi bằng new.

// function User(name) {
//   this.name = name;
// }

// const u = new User("Hien");

// new làm 4 việc:

// 1. tạo object mới {}
// 2. prototype link
// 3. this = object mới
// 4. return object
// 2. Thứ tự ưu tiên của 4 rule
// new > explicit > implicit > default
// Ví dụ
// function show() {
//   console.log(this.name);
// }

// const obj = { name: "A" };

// const bound = show.bind(obj);

// new bound();

// new override bind.

// 3. Tại sao bind không thể override bằng call

// Ví dụ:

// function test() {
//   console.log(this.x);
// }

// const obj = { x: 10 };

// const bound = test.bind(obj);

// bound.call({ x: 20 });

// Output:

// 10

// Không phải 20.

// Lý do

// bind tạo function wrapper mới.

// Pseudo concept:

// boundFunction = wrapper(originalFunction, boundThis)

// Khi gọi:

// boundFunction()

// wrapper luôn gọi originalFunction với boundThis.

// Pseudo implementation:

// Function.prototype.myBind = function(context) {
//   const fn = this;

//   return function(...args) {
//     return fn.apply(context, args);
//   };
// };

// Khi gọi:

// bound.call(otherObj)

// thực tế:

// wrapper.call(otherObj)

// Nhưng wrapper vẫn gọi:

// fn.apply(context)

// → this vẫn là context.

// 4. Nhưng new có thể override bind

// Ví dụ:

// function User(name) {
//   this.name = name;
// }

// const obj = { name: "A" };

// const BoundUser = User.bind(obj);

// const u = new BoundUser("Hien");

// console.log(u.name);

// Output

// Hien

// this = instance mới.

// Vì spec nói:

// if function called with new
// ignore bound this
// 5. Internal mechanics của bind (simplified)

// ECMAScript spec gọi function tạo bởi bind là:

// Bound Function Exotic Object

// Nó có 3 internal slots:

// [[BoundTargetFunction]]
// [[BoundThis]]
// [[BoundArguments]]

// Ví dụ:

// const bound = fn.bind(obj, 1, 2);

// internal:

// [[BoundTargetFunction]] = fn
// [[BoundThis]] = obj
// [[BoundArguments]] = [1,2]

// Khi gọi:

// bound(3,4)

// engine chạy:

// fn.call(obj, 1,2,3,4)
// 6. Bind cũng hỗ trợ partial application
// function add(a,b,c){
//  return a+b+c
// }

// const add5 = add.bind(null,5)

// add5(2,3)

// engine chạy:

// add(5,2,3)
// 7. Arrow function phá vỡ toàn bộ rules này

// Arrow function không có this riêng.

// const obj = {
//   name: "Hien",
//   greet: () => {
//     console.log(this.name);
//   }
// };

// obj.greet();

// Output:

// undefined

// Vì arrow function lấy this từ scope ngoài.

// Ngay cả:

// obj.greet.call({name:"Lan"})

// vẫn:

// undefined
// 8. Một câu hỏi phỏng vấn cực phổ biến

// Code sau in gì?

// var name = "Global";

// const obj = {
//   name: "Hien",
//   greet() {
//     console.log(this.name);
//   }
// };

// const f = obj.greet;

// f();

// Output:

// Global

// vì default binding.

// 9. Câu hỏi phỏng vấn khó hơn

// Code sau in gì?

// function foo() {
//   console.log(this.a);
// }

// var a = 1;

// const obj = {
//   a: 2,
//   foo: foo
// };

// const bar = obj.foo;

// bar();

// Output

// 1
// 10. Case rất tricky
// function foo() {
//   console.log(this.a);
// }

// const obj = { a: 2 };

// setTimeout(obj.foo, 100);

// Output

// undefined

// Fix:

// setTimeout(obj.foo.bind(obj))
// 11. Một câu cực hay trong interview

// Code sau in gì?

// function foo() {
//   console.log(this.name);
// }

// const obj1 = { name: "A" };
// const obj2 = { name: "B" };

// const f = foo.bind(obj1);

// f.call(obj2);

// Output

// A
// 12. Summary
// Rule	When
// default	function()
// implicit	obj.fn()
// explicit	call/apply/bind
// new	new Fn()

// Priority

// new
// > explicit
// > implicit
// > default