// 1. Falsy한 값
let f1 = undefined;
let f2 = null;
let f3 = 0;
let f4 = -0;
let f5 = NaN;
let f6 = "";
let f7 = 0n;
// 0n 은 BigInteger 자료형 값으로 아주 큰 숫자를 저장하는 값
// (웹 개발할때 거의 사용안함)

if (!f1) {
  // not false 가 되므로 true
  console.log("f1 참 인가요?");
} else {
  console.log("f1 거짓 인가요?");
}

// 2. Truthy 한 값
// ->7가지 Falsy 한 값을 제외한 나머지 모든 값
let t1 = "hello";
let t2 = 123;
let t3 = [];
let t4 = {};
let t5 = function fn() {};
let t6 = () => {};

if (t4) {
  console.log("Truthy");
} else {
  console.log("Falsy");
}

// 3. Truthy 와 Falsy 할용 사례
function printName(person) {
  if (person === undefined || person === null) {
    // if(!person) {} 조건문과 같다.
    console.log("person의 값이 없음");
    return; // 함수 종료
  } else {
    console.log(person.name);
  }
} // end of printName();

let person = null;
printName(person);
