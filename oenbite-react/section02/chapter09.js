// 5가지 배열 변형 메서드

// 1. filter
// 기존 배열에서 조건을 만족하는 요소들만 필터링하여 새로운 배열로 반환
// 콜백함수를 배열의 모든 요소를 순회하여 조건에 맞는 값만 출력 (find(), findIndex() 처럼 )
let arr1 = [
  { name: "이정환", hobby: "테니스" },
  { name: "김효빈", hobby: "테니스" },
  { name: "홍길동", hobby: "독서" },
];

const tennisPeople = arr1.filter(function fn(item) {
  if (item.hobby === "테니스") {
    return true;
  }
});

// console.log(tennisPeople);

// 2. map
// 배열의 모든 요소를 순회하면서, 각각 콜백함수를 실행하고 그 결과값들을 모아서 새로운 배열로 반환
let arr2 = [1, 2, 3];
const mapResult1 = arr2.map(function (item, idx, arr2) {
  // console.log(idx, item); // 0 1  0 2  0 3
  return item * 2;
});
// console.log(mapResult1); // 2 4 6

// 순회하면서 name만 추출하는 방법
let names = arr1.map(function fn(item) {
  return item.name;
});
// console.log(names); // ['이정환', '김효빈', '홍길동']

// 3. sort
// 배열을 사전순으로 정렬하는 메서드
let arr3 = ["b", "a", "c"];
arr3.sort();
// console.log(arr3); // ['a', 'b', 'c']

let arr4 = [10, 3, 5]; // 문자는 배열되지만 숫자는 배열되지 않기에 따로 함수로 설정해야 한다.

arr4.sort(function fn(a, b) {
  // (오름차순)
  if (a > b) {
    // b가 a 앞에 와라
    return 1; // 양수를 반환하게 되면 b값이 a 앞에 오게 된다. -> b, a
  } else if (a < b) {
    // a가 b 앞에 와라
    return -1; // -> a, b 배치
  } else {
    // 두 값의 자리를 바꾸지 마라
    return 0; // a 와 b 의 자리를 그대로 유지한다.
  }
});
console.log(arr4); // [3, 5, 10]

arr4.sort(function fn(a, b) {
  // (내림차순)
  if (a > b) {
    // a가 b 앞에 있어야 한다.
    return -1;
  } else if (a < b) {
    // b가 a 앞에 있어야 한다.
    return 1;
  } else {
    // 두 값의 자리를 바꾸지 말아라.
    return 0;
  }
});
console.log(arr4); // [10, 5, 3]

// 4. toSorted (가장 최근에 추가된 최신 함수)
// 정렬된 새로운 배열을 반환하는 메서드
let arr5 = ["c", "a", "b"];
const sorted = arr5.toSorted();

console.log(arr5); // ['c', 'a', 'b']
console.log(sorted); // ['a', 'b', 'c']

// 5. join
// 배열의 모든 요소를 하나의 문자열로 합쳐서 반환하는 메서드 이다.
let arr6 = ["hi", "Im", "winterLoad"];
const joined = arr6.join(); // join() 기본형으로 하면 문자열 사이에 , 를 자동으로 찍게 한다. 다른거 추가 가능
console.log(joined); // hi,Im,winterLoad

const joined2 = arr6.join("-_-"); // join("-_-") 임으로 만들면 문자열 사이에 -_- 를 추가할수 있다.
console.log(joined2); // hi-_-Im-_-winterLoad
