IIFE(Immediately Invoked Function Expression)
3.1 IIFE là gì

```javascript
IIFE = function chạy ngay sau khi được định nghĩa

(function () {
    console.log("hello")
})()

```

Syntax:
Output:

hello
3.2 Tại sao cần IIFE

Trước ES6, JS không có block scope

chỉ có:

```javascript
function scope
```

global scope

IIFE dùng để:

tạo scope riêng
tránh pollute global
3.3 Ví dụ

Không dùng IIFE:

```javascript
var a = 10
var b = 20
```

Global polluted.

Dùng IIFE

    (function () {
```javascript
        var a = 10
        var b = 20
    })()
```

a và b không tồn tại ngoài scope

3.4 IIFE pattern phổ biến
Module pattern
```javascript
const counter = (function () {
    let count = 0

    return {
        increment() {
            count++
        },
        get() {
            return count
        }
    }
})()
```

counter.increment()
```javascript
console.log(counter.get())
```

Output

1
3.5 Arrow IIFE
```javascript
    (() => {
        console.log("hello")
    })()
```
