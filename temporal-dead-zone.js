2. Temporal Dead Zone(TDZ)
2.1 TDZ là gì

Temporal Dead Zone là khoảng thời gian:

từ lúc scope bắt đầu
→ đến lúc biến được initialize

Trong thời gian này:

không được phép truy cập biến
2.2 Ví dụ
console.log(a)
let a = 10

Flow:

scope start
a hoisted
a chưa initialize
console.log(a) → error

Output

ReferenceError: Cannot access 'a' before initialization
2.3 TDZ trong block scope
{
    console.log(a)
    let a = 5
}

Output

ReferenceError
2.4 TDZ với const
const a = 10

Const:

phải initialize ngay

Sai:

const a
a = 10
2.5 TDZ với typeof (tricky)
console.log(typeof a)
let a = 5

Output:

ReferenceError

Trong khi:

console.log(typeof b)

Output

undefined