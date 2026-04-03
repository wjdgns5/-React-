// 5가지 요소 순회 및 탐색 메서드

// 1. for-Each
// 모든 요소를 순회하면서, 각각의 요소에 특정 동작을 수행시키는 메서드

let arr1 = [1, 2, 3];
arr1.forEach(function fn(item, idx, arr) {
  // console.log(arr[idx], idx, item * 2);
});

let doubleArr = [];
arr1.forEach((item) => {
  doubleArr.push(item * 2);
});
// console.log(doubleArr);

// 2. includes
// 배열에 특정 요소가 있는지 확인하는 메서드 (True/False 로 반환받음)

let arr2 = [1, 2, 3];
let isInclude = arr2.includes(3); // 3 이라는 값이 존재하는지 확인
console.log(isInclude); // true 또는 false 로 boolean 값으로 전달받음

// 3. indexOf   " === 비교연산 "
// 특정 요소의 인덱스(위치)를 찾아서 반환하는 메서드
let arr3 = [1, 2, 3];
let index = arr3.indexOf(2); //  2 라는 값이 몇번째 인덱스에 해당하는지 가져와라
console.log(index); // 2 라는 값은 인덱스 1번째에 해당한다.

let index2 = arr3.indexOf(22); // 22 라는 값이 없는데 인덱스를 찾으려고 하면
console.log(index2); // 22 라는 값이 없기에 인덱스는 -1 을 출력한다. (존재하지 않음)

// 4. findIndex
// 모든 요소를 순회하면서, 콜백함수를 만족하는 메서드
// 특정 요소의 인덱스(위치)를 반환하는 메서드
let arr4 = [1, 2, 3];
const findIndex = arr4.findIndex(function fn(item) {
  if (item % 2 !== 0) {
    return true;
    // arr4의 배열을 순회하면서 조건문을 만족시키는 값의 위치를 찾아 인덱스를 반환해준다.
  }
});
console.log(findIndex); // 값을 찾아 인덱스를 반환해 준다.

// 5. find
// 모든 요소를 순회하면서 콜백함수를 만족하는 요소를 찾는데, 요소를 그대로 반환

let arr5 = [{ name: "이정환" }, { name: "홍길동" }];

let findTest = arr5.find(function fn(item) {
  return item.name === "이정환";
});

console.log("findTest :", findTest); // {name: '이정환'}

// indexOf 와 findIndex 는 차이점이 뭐냐?

let objectArr = [{ name: "이정환" }, { name: "홍길동" }];

// indexOf ("참조(주소) 비교"로만 진행)
// (객체값을 찾지는 못한다.) (단순하게 찾을 때 사용)
let indexOfTest = objectArr.indexOf({ name: "이정환" });
console.log("indexOfTest :", indexOfTest);

// findIndex: 콜백 조건(predicate)을 만족하는 첫 요소의 인덱스를 찾음 (복잡한 조건/객체 속성 기반 검색 가능)
// (특정 프로퍼티 값으로 찾는다.) (복잡한 객체 타입을 찾을 때 사용)
let findIndexTest = objectArr.findIndex(function fn(item) {
  return item.name === "이정환";
});
console.log("findIndexTest :", findIndexTest);
