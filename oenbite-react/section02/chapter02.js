// 단락평가

/**
 * 논리 연산자(&&, ||)를 사용할 때,
 * 앞의 피연산자만으로 결과가 확정되면
 * 뒤의 피연산자는 평가(계산)하지 않고 건너뛰는 방식
 */

function returnFalse() {
  console.log("false 함수");
  return undefined;
}

function returnTrue() {
  console.log("true 함수");
  return 10;
}

// "||" 연산은 앞의 연산자가 false 여도
// 뒤의 연산자가 true 이면 결과가 true 이므로 ||는 뒤까지 검사한다.
console.log(returnFalse() || returnTrue());

console.log("---------------------------");
// "&&" 연산은 앞의 연산자가 False 이면
// 뒤의 연산자가 True 여도 결과는 False 이므로 뒤의 연산자를 계산하지 않고 건너뜀
console.log(returnFalse() && returnTrue());

// 단락 평가 활용 사례
let person = { name: "이정환" };

function printName(person) {
  const name = person && person.name;

  console.log(name || "person의 값이 없음");
}

printName(person);

printName();
