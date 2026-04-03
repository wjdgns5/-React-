console.log(1);

// setTimeout() 비동기 작업들은 자바스크립트 엔진이 아닌 Web APIs 에서 실행 된다.
// Web APIs : 웹 브라우저가 직접 관리하는 별도의 영역
setTimeout(function fn() {
  console.log(2);
}, 3000); // 3000 은 3초

console.log(3);
