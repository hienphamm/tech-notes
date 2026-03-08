1. Hoisting trong JavaScript
1.1 Hoisting là gì

Hoisting là cơ chế của JavaScript trong đó khai báo(declaration) của biến và function được đưa lên đầu scope trước khi code chạy.

Nhưng lưu ý:

JavaScript chỉ hoist declaration, không hoist initialization.

Ví dụ:

```javascript
console.log(a)
var a = 10
```

Engine hiểu như sau:

```javascript
var a
console.log(a)
```

a = 10

Output

undefined
1.2 Hoisting xảy ra khi nào

Hoisting xảy ra trong Creation Phase của Execution Context

JavaScript chạy code theo 2 phase:

Phase 1 — Creation Phase

Engine:

Tạo Execution Context

Tạo scope

Hoist:

```javascript
function declaration
```

var

```javascript
    let / const (nhưng không initialize)
```

Phase 2 — Execution Phase

Engine bắt đầu chạy từng dòng code.

1.3 Hoisting của var
```javascript
    console.log(a)
var a = 5

var a
console.log(a)

```

Hoist:
a = 5
Output:

undefined
1.4 Hoisting của function declaration

Function declaration được hoist hoàn toàn.

    hello()

```javascript
function hello() {
    console.log("hello")
}

function hello() {
    console.log("hello")
}

hello()
```

Engine:

Output

hello
1.5 Hoisting của function expression
hello()

```javascript
var hello = function () {
    console.log("hello")
}

var hello
hello()

hello = function () {
    console.log("hello")
}

TypeError: hello is not a function

    vì:

```

Hoist:
Output:
    hello = undefined

1.6 Hoisting của let và const
```javascript
    console.log(a)
let a = 5
```

Output

ReferenceError

Vì:

```javascript
let và const hoisted
```

nhưng không được initialize

→ tạo ra Temporal Dead Zone

engine thực sự chạy code:

Execution Context
     ↓
Lexical Environment
     ↓
Scope Chain
     ↓
Event Loop
1. Execution Context(EC)
1.1 Execution Context là gì

Execution Context = môi trường mà JavaScript thực thi code.

Nó chứa tất cả thông tin cần để chạy code:

variables
functions
this
scope

Bạn có thể tưởng tượng:

Execution Context = container để chạy code
1.2 JavaScript có 3 loại Execution Context
1️⃣ Global Execution Context

Được tạo khi chương trình bắt đầu.

Ví dụ:

```javascript
var a = 10

function foo() {
    console.log(a)
}

foo()
```

Engine tạo:

Global Execution Context

Trong browser:

this = window

2️⃣ Function Execution Context

Mỗi lần function chạy → tạo EC mới.

```javascript
function add(a, b) {
    return a + b
}

add(2, 3)
```

Khi gọi add:

Function Execution Context
3️⃣ Eval Execution Context(hiếm)

Dùng khi gọi eval().

2. Execution Context Structure

Mỗi Execution Context có 3 phần:

Execution Context
    |
    | --Variable Environment
    | --Lexical Environment
        | --this binding

Chi tiết:

```javascript
{
    lexicalEnvironment: { },
    variableEnvironment: { },
    thisBinding: value
}
```

3. Execution Context Lifecycle

Execution Context có 2 phase.

1 Creation Phase
2 Execution Phase
3.1 Creation Phase

Engine:

1 tạo scope
2 hoist variables
3 hoist functions
4 xác định this
Ví dụ
```javascript
console.log(a)

var a = 10

function foo() {
    console.log("hi")
}
```

Creation Phase:

```javascript

    Global EC
a: undefined
foo: function
```

a = undefined
foo = function
    Memory:

3.2 Execution Phase

Engine chạy code từng dòng:

```javascript
console.log(a)

```

Output:

undefined
4. Execution Stack(Call Stack)

JavaScript dùng stack để quản lý Execution Context

Call Stack
Ví dụ
```javascript
function a() {
    b()
}

function b() {
    c()
}

function c() {
    console.log("hello")
}

a()

```

Stack:

Global

gọi a()

Global
a

gọi b()

Global
a
b

gọi c()

Global
a
b
c

sau đó pop ra.

5. Lexical Environment

Đây là nền tảng của scope trong JS.

5.1 Lexical nghĩa là gì

Lexical = được xác định tại thời điểm viết code

Không phải runtime.

5.2 Lexical Environment là gì

Lexical Environment = nơi lưu variables + reference đến outer scope

Structure:

LexicalEnvironment
    |
    | --Environment Record
    | --Outer Reference
1️⃣ Environment Record

Chứa:

variables
functions
parameters

Ví dụ:

```javascript
let a = 10

a: 10
```

Record:

2️⃣ Outer Reference

Link đến outer scope

Ví dụ:

```javascript
function outer() {
    let a = 10

    function inner() {
        console.log(a)
    }
}

```

Memory:

inner Lexical Environment
    |
    outer reference
   ↓
outer Lexical Environment
6. Scope Chain
6.1 Scope Chain là gì

Scope Chain = quá trình JS tìm variable trong các lexical environment

Ví dụ
```javascript
let a = 1

function outer() {
    let b = 2

    function inner() {
        let c = 3
        console.log(a, b, c)
    }

    inner()
}

outer()
```

Search process:

inner scope
   ↓
outer scope
   ↓
global scope
Visualization
Global
```javascript
   ↑
```

a = 1

outer
```javascript
   ↑
```

b = 2

inner
c = 3

7. Lexical Scope vs Dynamic Scope

JavaScript dùng:

Lexical Scope

Scope được quyết định lúc viết code.

Ví dụ
```javascript
let a = 10

function foo() {
    console.log(a)
}

function bar() {
    let a = 20
    foo()
}

bar()

```

Output:

10

vì foo được định nghĩa ở global.

8. Closure(liên quan trực tiếp)

Closure =

```javascript
    function + lexical environment
```

Ví dụ:

```javascript
function counter() {
    let count = 0

    return function () {
        count++
        return count
    }
}

const inc = counter()

inc()
inc()

```

Memory:

inc
    |
    closure
    |
    count = 0

9. Event Loop

JavaScript là single - threaded.

Có nghĩa:

1 call stack

Nhưng JS vẫn xử lý async nhờ:

Event Loop
Architecture
Call Stack
Web APIs
Callback Queue
Microtask Queue
Event Loop
Flow
1 code chạy trên Call Stack
2 async task đưa vào Web APIs
3 khi xong → push vào Queue
4 Event Loop push lại vào Call Stack
10. Ví dụ Event Loop
```javascript
console.log("A")

setTimeout(() => {
    console.log("B")
}, 0)

console.log("C")

```

Execution:

A
C
B

Step:

1 A
2 setTimeout → Web API
3 C
4 push callback → queue
5 Event Loop → call stack
6 B
11. Microtask vs Macrotask

JS có 2 loại queue.

Microtask queue
Macrotask queue
11.1 Macrotask

Ví dụ:

setTimeout
setInterval
setImmediate
I / O
UI events
11.2 Microtask

Ví dụ:

Promise.then
MutationObserver
queueMicrotask
12. Priority

Event loop chạy:

Call Stack empty
    ↓
Microtask queue
    ↓
Macrotask queue
