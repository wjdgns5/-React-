// 1. 상수 객체
const animal = {
  type: "고양이",
  name: "나비",
  color: "black",
};

animal.age = 2; // 추가
animal.name = "까망이"; // 수정
delete animal.color; // 삭제

console.log(animal);

// 2. 메서드
// -> 값이 함수인 프로퍼티를 말함
const person = {
  name: "이정환",
  // 메서드 선언
  sayHi: function aoa() {
    console.log("안녕!");
  },
  sayHe: function () {
    console.log("반가워!");
  },
  sayH2: () => {
    console.log("오랜만!");
  },
  sayH3() {
    // "화살표 함수보다 더 단축된 형태로 알고 있다.
    console.log("화살표 함수보다 더 단축된 거");
  },
};

person.sayHi();
console.log(person.sayHi()); // 왜 undefined 뜨지?

person["sayHi"]();
console.log(person["sayHi"]()); // 왜 undefined 뜨지?
