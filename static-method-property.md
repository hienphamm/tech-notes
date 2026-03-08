static property & static method
static property & static meothd đều là thuộc tính của chính class, không phải của instance (object được tạo từ class).
```javascript
class Cat {
    constructor(name, color) {
        this.name = name;
        this.color = color;
        // this.taste = 'felis catus' // thuộc cá thể Cat
    }

    static taste = 'felis catus' // thuộc class Cat

    static sayHello() {
        console.log("Hello from Cat class"); // thuộc class Cat
    }

    meow() {
        console.log(this.name + " says meow"); // thuộc về object được tạo từ class.
    }
}

console.log(Cat.taste); // 'felis catus'
const cat1 = new Cat('Mimi', 'white');
console.log(cat1.taste); // undefined
Cat.sayHello(); // ✅ đúng
cat1.meow(); // ✅ Mimi says meow
// cat1.sayHello(); // ❌ Error
```

Static method không gọi được từ instance.
static thuộc về class
this.xxx trong constructor thuộc về instance

USE CASES: 
static method => helper/utility function
```javascript
class MathUtils {
    static add(a, b) {
        return a + b;
    }
}
```

MathUtils.add(2, 3)
instance method => behavior của object 
```javascript
class User {
    constructor(name) {
        this.name = name;
    }

    sayHi() {
        console.log("Hi, I'm " + this.name);
    }
}

const user = new User("Hien");
user.sayHi();
```

NOTE: static method ko thể lấy value từ this (this sẽ refer đến chính nó)

khác biệt: 
property trong constructor
```javascript
class Cat {
    constructor(name) {
```

this.name = name
this.taste = "felis catus"
}
}
Khi tạo nhiều object:
```javascript
const cat1 = new Cat("a")
const cat2 = new Cat("b")
const cat3 = new Cat("c")
```

Memory sẽ là:
cat1 -> taste
cat2 -> taste
cat3 -> taste
Static property
```javascript
class Cat {
```

static taste = "felis catus"
Memory:
```javascript
Cat (class)
```

└── taste
Instance:
cat1
cat2
cat3
👉 chỉ có 1 property duy nhất trên class

Bad
```javascript
class Cat {
  constructor(name) {
```

this.name = name
this.meow = function() {
```javascript
      console.log("meow")
//     }
//   }
// }
```

👉 mỗi instance tạo function mới
Good
```javascript
class Cat {
    constructor(name) {
```

this.name = name
}
```javascript
    meow() {
        console.log("meow")
//     }
// }
```

👉 function nằm ở prototype → share
Memory:
Cat.prototype.meow(1 function)

3. Use case thực tế: Factory Method (rất phổ biến)

Static method thường dùng để tạo instance.

```javascript
class User {
  constructor(name, role) {
    this.name = name;
    this.role = role;
//   }

//   static createAdmin(name) {
    return new User(name, "admin");
//   }

//   static createGuest() {
    return new User("Guest", "guest");
//   }
// }

const admin = User.createAdmin("Hien");

console.log(admin);
```

Output

```javascript
User { name: "Hien", role: "admin" }
```

👉 Static method tạo instance bằng constructor.
