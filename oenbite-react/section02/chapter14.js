// async    async는 promise 단점을 보완한 버전이다.
// async : promise를 반환하지 않는 함수를 해당 함수를 비동기로 변환하는 함수이다.

// 어떤 함수를 "비동기 함수"로 만들어주는 키워드
// 함수가 promise를 반환하도록 변환해주는 키워드

async function getData() {
  return new Promise(function (resolve, reject) {
    // Promise를 return 한다고 하면 Async는 동작하지 않는다.
    setTimeout(() => {
      resolve({
        name: "이정환",
        id: "waterloo",
      });
    }, 1500); // 1.5초
  });
}

// console.log(getData()); // 성공상태라는 것을 알 수있다.  [[PromiseState]] : "fulfilled"

// await
// async 함수 내부에서만 사용이 가능한 키워드
// 비동기 함수가 다 처리되기를 기다리는 역할

async function printData() {
  const data = await getData();
  console.log(data);
}

printData();
