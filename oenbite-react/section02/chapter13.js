const promise = new Promise(function fn(resolve, reject) {
  // resolve : promise 작업을 성공하는 작업으로 변경
  // reject : promise 작업을 실패하는 작업으로 변경

  // 비동기 작업을 실행하는 함수
  // executor

  // 성공
  setTimeout(function () {
    console.log("안녕");
    resolve("안녕"); // 결과값에 안녕 이라는 단어가 있다. [PromiseResult]] : "안녕"
  }, 2000);
});

setTimeout(() => {
  console.log(promise);
}, 3000);

// 실패
const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("안녕"); // Uncaught (in promise) 왜 실패했는지 이유...
    reject("왜 실패했는지 이유...");
  }, 2000);
});

setTimeout(() => {
  console.log(promise2); // [[PromiseResult]] : "왜 실패했는지 이유..."
}, 3000);

// 숫자값의 타입이 무엇인지 구별하기 promise
const promise3 = new Promise(function (resolve, reject) {
  setTimeout(function fn() {
    const num = 10;

    if (typeof num === "number") {
      resolve(num + 10);
    } else {
      reject("num 객체의 타입은 숫자가 아닙니다.");
    }
  });
}, 2000);

setTimeout(function fn() {
  console.log(promise3); // 20
}, 3000);

// then 메서드
// -> 그 후에 라는 뜻 으로 promise가 끝나고 then에서 콜백함수 사용가능
// "resolve() 에서 나온 결과값을 then 매개변수로 사용가능"하다.
// 또한 then() 메서드는 promise 작업이 성공해야 작동하는 메서드이다. resolve()에 값이 담겨야 한다는 뜻이다.
promise3.then(function fn(value) {
  // value = 20
  console.log("then 이후 ", value); // then 이후  20
});

// catch 메서드
// "reject() 에서 나온 결과값을 then 매개변수로 사용가능"하다.
// 또한 catch() 메서드는 promise 작업이 실패해야 작동하는 메서드이다. catch()에 값이 담겨야 한다는 뜻이다.

const promise4 = new Promise(function (resolve, reject) {
  setTimeout(function fn() {
    const num = "구름";

    if (typeof num === "number") {
      resolve(num + 10);
    } else {
      reject("num 객체의 타입은 숫자가 아닙니다.");
    }
  });
}, 2000);

promise4.catch(function fn(error) {
  console.log("catch 이후: ", error); // catch 이후:  num 객체의 타입은 숫자가 아닙니다.
});

// promise에서 체이닝" 하는 방법
// promise.then().catch(); 가 연결되어서 사용이 되는데 체인처럼 연결되어 사용되어서 이렇게 불린다.

function add10(num) {
  // 동적으로 값을 받아서 변화를 본다.
  const promise5 = new Promise(function fn(resolve, reject) {
    // 비동기 작업 실행하는 함수
    // executor

    setTimeout(function () {
      if (typeof num === "number") {
        resolve(num + 30);
      } else {
        reject("타입이 안 맞습니다.");
      }
    }, 2000); // 2초
  });
  return promise5;
} // end of add10()

const p5 = add10(0);

p5.then((result) => {
  console.log(result); // 숫자 타입이 맞습니다.
  return add10(result); // promise 함수 다시 실행이 가능하다. add10(30)
})
  .catch(function (result) {
    console.log(result);
  })
  .then(function fn(result) {
    console.log(result); // 60
  });
