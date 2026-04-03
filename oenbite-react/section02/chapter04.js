// 1. Spread 연산자
// -> Spread : 흩뿌리다, 펼치다 라는 뜻
// -> 객체나 배열에 저장된 여러개의 값을 개별로 흩뿌려주는 역할

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr3 = [...arr1, ...arr2];
// ... 연산자가 Spread 연산자 이다. (펼치다)
// ...arr1은 arr1의 객체를 펼쳐라 라는 뜻이다.
console.log(arr3); // [1, 2, 3, 4, 5, 6]

let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };

let obj3 = { ...obj1, ...obj2 };
console.log(obj3); // {a: 1, b: 2, c: 3, d: 4}

// ------------------------------
function funcA(p1, p2, p3) {
  console.log(p1, p2, p3);
}
funcA(...arr1); // 1 2 3

function funcB([a, b, c]) {
  console.log(a, b, c);
}
funcB(arr2); // 4 5 6

// ---------------------------
// 2. Rest 매개변수
// -> Rest는 나머지, 나머지 매개변수

function funcC(...rest) {
  console.log(rest);
}
funcC(...arr1); // [1, 2, 3]

function funcD(one, ...rest) {
  // 맨 앞에 one 이라는 매개변수를 받는 파라미터를 넣으면
  // 배열의 맨 앞에 있는 값을 one 이라 하고 나머지는 ...rest에서 관리한다.
  console.log(rest);
}
funcD(...arr1); // [2, 3]

function funcE(one, two, ...rest) {
  // 맨 앞에 one 이라는 매개변수를 받는 파라미터를 넣으면
  // 배열의 맨 앞에 있는 값을 one 이라 하고 나머지는 ...rest에서 관리한다.

  // 두 번째 two 라는 매개변수를 받은 파라미터를 넣으면
  // 배열의 두번째 있는 값을 two 라고 하고 나머지는 ...rest에서 관리한다.
  console.log(rest);
}
funcE(...arr1); // [3]
