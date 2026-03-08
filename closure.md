Closure là gì

Closure = function + lexical environment của nó

Nói đơn giản:

Function có thể remember variables từ outer scope ngay cả khi outer function đã kết thúc.

4.2 Ví dụ
```javascript
function outer() {
    let count = 0

    function inner() {
        count++
        console.log(count)
    }

    return inner
}

const fn = outer()

fn()
fn()
fn()
```

Output

1
2
3
4.3 Memory structure

Sau khi outer chạy xong:

outer execution context destroyed

Nhưng:

count vẫn tồn tại

vì:

inner closure reference đến count

Memory:

fn → closure → count
4.4 Closure trong loop(famous interview)

Sai:

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100)
}
```

Output

3
3
3

Vì:

var = function scope

loop xong:

i = 3

Đúng:

```javascript
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100)
}
```

Output

0
1
2

vì:

let = block scope

4.5 Closure với IIFE

Cách fix classic:

```javascript
for (var i = 0; i < 3; i++) {
    (function (i) {
        setTimeout(() => console.log(i), 100)
    })(i)
}
```

Output

0
1
2
4.6 Use cases của closure
1 — Data encapsulation
```javascript
function createCounter() {
    let count = 0

    return {
        inc() {
            count++
        },
        get() {
            return count
        }
    }
}
```

2 — Currying
```javascript
function multiply(a) {
    return function (b) {
        return a * b
    }
}

const double = multiply(2)

double(5)
```

Output

10
3 — Memoization
```javascript
function memo() {
    const cache = {}

    return function (n) {
        if (cache[n]) return cache[n]

        cache[n] = n * 2
        return cache[n]
    }
}
```
