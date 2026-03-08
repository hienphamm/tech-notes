1. Tại sao for loop thường nhanh hơn forEach

Ví dụ:

```javascript
const arr = [1, 2, 3, 4, 5];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
```

vs

```javascript
arr.forEach(item => {
    console.log(item);
});
```

Lý do chính: forEach là function call

forEach thực chất là:

loop + callback function

    Nghĩa là mỗi phần tử sẽ:

1. call function
2. pass parameter
3. return

Pseudo:

forEach:
for element in array:
    callback(element)

Mỗi vòng lặp:

stack push
call function
    execute
stack pop

Trong khi for loop:

```javascript
    for (...) {
   inline code
}
```

Không có function call.

Chi phí runtime
Operation	Cost
for loop	thấp
```javascript
function call	cao
```

closure capture	cao

Nên:

for < forEach < map/filter / reduce
JIT optimization

for loop có lợi thế:

predictable control flow

V8 có thể:

inline code

unroll loop

eliminate bounds check
