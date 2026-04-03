// 1. 배열 순회
let arr = [1, 2, 3];

// 1. 배열 인덱스
for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

let arr2 = [4, 5, 6, 7, 8];
for (let i = 0; i < arr2.length; i++) {
  console.log(arr2[i]);
}

// 1.2 for-of 반복문 "배열에서만 사용할 수 있다."

for (let item of arr) {
  console.log(item);
}

// 2. 객체 {}를 순회하는 방법
let person = { name: "이정환", age: 27, hobby: "테니스" };

// 2.1 Object.keys 사용방법
// -> 객체 {}에서 key 값들만 뽑아서 새로운 배열 []로 반환
let keys = Object.keys(person); // ['name', 'age', 'hobby']

console.log("-------------");
console.log(keys); // ['name', 'age', 'hobby']

console.log("-------------");
for (let i = 0; i < keys.length; i++) {
  console.log(keys[i]); // ['name', 'age', 'hobby']
}

console.log("-------------");
for (let key of keys) {
  console.log(key, ": " + person[key]); // [name: 이정환, age: 27, hobby: 테니스]
}

console.log("-------------");
// 2.2 Object.values 사용방법
// => 객체에서 value 값들만 뽑아서 새로운 배열로 반환
let values = Object.values(person);

console.log(values); // ['이정환', '27', '테니스']

console.log("-------------");
for (let value of values) {
  console.log(value); // 이정환 27 테니스
}

console.log("-------------");
// 2.3 for-in "객체 {}에서만 사용할 수 있다."
for (let key in person) {
  console.log(key, person[key]);
}
