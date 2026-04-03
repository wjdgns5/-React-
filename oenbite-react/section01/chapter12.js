// 1. 함수 표현식

let varA = funcA;
// console.log(varA);
varA();

function funcA() {
  //  console.log("funcA");
}

let varB = function () {
  // console.log("funcB");
};

varB();

// 2. 화살표 함수
let varC = (value) => {
  return value + 1;
};
console.log(varC(2)); // 1 출력

let varD = (value) => value + 1;
console.log(varD(3)); // 4 출력

let varE = function (value) {
  return value + 1;
};
console.log(varE());
