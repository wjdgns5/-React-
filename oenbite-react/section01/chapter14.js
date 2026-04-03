// 스코프
// -> 전역(전체 영역) 스코프 / 지역(특정 영역) 스코프
// -> 전역 스코프 : 전체 영역에서 접근 가능
// -> 지역 스코프 : 특정 영역에서만 접근 가능

let a = 1; // 전역 스코프

function funcA() {
  let b = 2; // 지역 스코프
  console.log(a);

  function funcB() {
    // 지역 스코프 (함수)
    let g = 5;
    console.log(g);
  }
}

funcA();
// console.log(b); // 함수 내부에 있는 것을 외부에서는 접근할 수 없다.

// funcB(); // 함수 내부에 있는 것을 외부에서는 접근할 수 없다.

if (true) {
  let c = 1; // 지역 스코프
}
// console.log(c); // 함수 내부에 있는 것을 외부에서는 접근할 수 없다.

for (let i = 0; i < 10; i++) {
  let d = 1; // 지역스코프
}
// console.log(d); // 함수 내부에 있는 것을 외부에서는 접근할 수 없다.
