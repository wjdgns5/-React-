// 6가지의 요소 조작 메서드

// 1. push
// 배열의 "맨 뒤에 새로운 요소를 추가"하는 메서드
// 변환된 배열 []의 "길이를 반환" 하는 기능도 있다.
let arr1 = [1, 2, 3];
const newLength = arr1.push(4, 5, 6, 7);
// console.log(arr1); // [1, 2, 3, 4, 5, 6, 7]
// console.log(newLength); // 변환된 배열 [] 길이반환 7

// 2. pop
// 배열의 "맨 뒤에 있는 요소를 제거"하고, "반환한다".
let arr2 = [1, 2, 3];
const poppedItem = arr2.pop();
// console.log(poppedItem); // 3
// console.log(arr2); // [1, 2]

// 3. shift
// 배열의 "맨 앞에 있는 요소를 제거"하고, "반환한다".
let arr3 = [1, 2, 3];
const shiftedItem = arr3.shift();
// console.log(shiftedItem); // 1
// console.log(arr3); // [2, 3]

// 4. unshift
// 배열의 "맨 앞에 새로운 요소를 추가"하고, "길이를 반환" 하는 기능도 있다.
let arr4 = [1, 2, 3];
const unshiftItem = arr4.unshift(0);
console.log(arr4); // [0, 1, 2, 3]
console.log(unshiftItem); // 변환된 배열 [] 길이반환 4

// 5. slice
// 마치 가위처럼, 배열의 특정 범위를 잘라내서 새로운 배열로 반환
let arr5 = [1, 2, 3, 4, 5];
const sliced = arr5.slice(2, 5);
console.log(sliced); // [3, 4, 5]
console.log(arr5); // [1, 2, 3, 4, 5] 원본 배열은 변화가 없다.

const sliced2 = arr5.slice(2); // [3, 4, 5]
const sliced3 = arr5.slice(-1); // [5]
const sliced4 = arr5.slice(-3); // [3, 4, 5]

// 6. concat
// 두개의 서로 다른 배열을 이어 붙여서 새로운 배열을 반환

let arr6 = [1, 2];
let arr7 = [3, 4];

let contactedArr = arr6.concat(arr7);
console.log(contactedArr); // [1, 2, 3, 4]
