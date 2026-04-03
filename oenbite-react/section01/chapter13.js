// 콜백 함수 Callback Function
// 자신이 아닌 다른 함수에, 인수로써 전달된 함수를 의미한다.
// Callback: 나중에 실행되는

// 1. 콜백함수
function main(value) {
  //   console.log(value);
  value();
  console.log("END");
}

function sub() {
  console.log("I am sub");
}

main(sub);
// ---------------------
main(function sub() {
  // main() 인자로 있는 sub() 함수는
  // 12번 줄에 있는 sub() 함수와는 관련없는 새로 만든 함수 이다.
  console.log("I am assist1");
});

main(function () {
  console.log("I am assist2");
});

main(() => {
  console.log("I am assist3");
});

// ----------- 테스트용

function gg(job) {
  job("kiosk");
  console.log("END");
}

gg(function ago(x) {
  console.log("ago " + x);
});
// ------------

// 2. 콜백 함수의 활용
function repeat(count) {
  for (let idx = 1; idx <= count; idx++) {
    console.log(idx);
  }
} // end of repeat()

repeat(5);
// ------------

function repeatDouble(count) {
  for (let idx = 1; idx <= count; idx++) {
    console.log(idx * 2);
  }
} // end of repeatDouble()

repeatDouble(5);
// ------------

// 콜백 함수의 활용 repeat 함수 응용
function repeatCallback(count, callback) {
  for (let idx = 1; idx <= count; idx++) {
    callback(idx);
  }
}

// 콜백 함수를 활용한 재 사용

// 1. 함수 선언문(Function Declaration)
repeatCallback(5, function zero(idx) {
  console.log(idx);
});

// 2. 함수 표현식(Function Expression)
repeatCallback(5, function (idx) {
  console.log(idx * 2);
});

// 3. 화살표 함수(Arrow Function)
repeatCallback(5, (idx) => {
  console.log(idx * 3);
});
