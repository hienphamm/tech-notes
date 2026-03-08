// Static Initialization Block là một tính năng trong JavaScript (ES2022) cho phép bạn chạy một đoạn code khởi tạo cho class ngay khi class được định nghĩa, đặc biệt hữu ích khi làm việc với static property, private static field, hoặc logic khởi tạo phức tạp.

// Nói ngắn gọn:

// Static initialization block = block code chạy 1 lần khi class được load/define để khởi tạo static state của class.

// 1. Ví dụ cơ bản
// class Config {
//   static env;

//   static {
//     console.log("Static block is running...");
//     this.env = "production";
//   }
// }

// console.log(Config.env);

// Output:

// Static block is running...
// production

// Điều xảy ra:

// class load
//    ↓
// static block chạy
//    ↓
// static property được khởi tạo
// 2. Static block chạy khi nào?

// Static block chạy ngay khi class được evaluate.

// Ví dụ:

// class Test {
//   static {
//     console.log("Init Test");
//   }
// }

// console.log("After class");

// Output:

// Init Test
// After class
// 3. Vì sao cần Static Initialization Block?

// Trước ES2022, việc khởi tạo static logic phức tạp rất khó.

// Ví dụ:

// class Config {
//   static port = process.env.PORT || 3000;
// }

// Nếu logic phức tạp hơn:

// if
// loop
// try catch
// multiple variables

// thì không làm được.

// Static block giải quyết vấn đề này
// class Config {
//   static port;
//   static host;

//   static {
//     try {
//       this.port = process.env.PORT || 3000;
//       this.host = process.env.HOST || "localhost";
//     } catch {
//       console.log("Config error");
//     }
//   }
// }
// 4. Static block có thể access gì?

// Trong static block có thể truy cập:

// Access	Có
// static property	✅
// static method	✅
// private static field	✅
// instance property	❌
// constructor instance	❌
// Ví dụ
// class Counter {
//   static #count = 0;
//   static total;

//   static {
//     this.total = this.#count;
//   }
// }

// Private static vẫn truy cập được.

// 5. Không access instance property

// Sai:

// class Test {
//   value = 10;

//   static {
//     console.log(this.value);
//   }
// }

// Output:

// undefined

// Vì this trong static block là class, không phải instance.

// 6. Có thể dùng nhiều static block
// class Demo {
//   static a = 1;

//   static {
//     console.log("block 1");
//   }

//   static {
//     console.log("block 2");
//   }
// }

// Output:

// block 1
// block 2

// Chạy theo thứ tự khai báo.

// 7. Thứ tự khởi tạo trong class

// JS engine xử lý theo thứ tự:

// 1. static property
// 2. static block
// 3. static property tiếp theo
// 4. static block tiếp theo

// Ví dụ:

// class Example {
//   static a = 1;

//   static {
//     console.log(this.a);
//   }

//   static b = 2;
// }

// Output:

// 1
// 8. Static block có scope riêng

// Biến trong static block không leak ra ngoài class.

// class Test {
//   static {
//     const secret = 123;
//   }
// }

// console.log(secret);

// ❌ Error

// 9. Static block và private field

// Một use case lớn là khởi tạo private static field.

// class Database {
//   static #connection;

//   static {
//     this.#connection = "DB_CONNECTED";
//   }

//   static getConnection() {
//     return this.#connection;
//   }
// }

// console.log(Database.getConnection());
// 10. Use case thực tế
// 1️⃣ Config loading
// class Config {
//   static settings;

//   static {
//     this.settings = {
//       api: "https://api.example.com",
//       timeout: 5000
//     };
//   }
// }
// 2️⃣ Enum setup
// class Status {
//   static OPEN;
//   static CLOSED;

//   static {
//     this.OPEN = "open";
//     this.CLOSED = "closed";
//   }
// }
// 3️⃣ Register class
// class Registry {
//   static classes = [];

//   static {
//     this.classes.push("User");
//   }
// }
// 11. Static block vs Constructor
// 	Static Block	Constructor
// chạy khi	class load	new instance
// chạy bao nhiêu lần	1	mỗi instance
// access instance	❌	✅
// access static	✅	✅
// 12. Static block vs static method

// Trước đây dev phải viết:

// class Config {
//   static init() {
//     this.port = 3000;
//   }
// }

// Config.init();

// Nhược điểm:

// phải gọi thủ công

// dễ bị quên

// Static block:

// class Config {
//   static {
//     this.port = 3000;
//   }
// }

// tự chạy.

// 13. Static block trong inheritance
// class A {
//   static {
//     console.log("A init");
//   }
// }

// class B extends A {
//   static {
//     console.log("B init");
//   }
// }

// Output:

// A init
// B init
// 14. Không dùng await

// Static block không hỗ trợ await trực tiếp.

// static {
//   await fetch()
// }

// ❌ Syntax Error

// 15. Browser support

// Static initialization block:

// Chrome 91+

// Node.js 16+

// ECMAScript 2022

// 16. Tóm tắt
// Feature	Static Initialization Block
// chạy khi	class load
// chạy mấy lần	1
// access static	✅
// access instance	❌
// access private static	✅
// nhiều block	✅
// async	❌