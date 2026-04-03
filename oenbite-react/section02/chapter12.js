function add(a, b) {
  setTimeout(function fn() {
    const sum = a + b;
    console.log(sum);
  }, 3000);
}

// add(1, 2); // 3초 뒤에 3 출력

function add1(a, b, callback) {
  setTimeout(function fn() {
    const sum = a + b;
    callback(sum); // 1. 함수 실행하라고 지시한다.
  }, 3000);
}

add1(2, 3, function fn(value) {
  // add1 매개변수로 들어있는 fn함수를 실행시킨다.
  console.log(value);
});

// 음식을 주문하는 상황
function orderFood(callback) {
  setTimeout(function fn() {
    const food = "떡볶이";
    callback(food); // 1. 함수를 실행하라고 지시한다.
  }, 3000);
}

// 음식 주문 함수
orderFood(function fn(food) {
  // 2. orderFood 매개변수로 들어있는 fn함수를 실행시킨다.
  console.log(food); // 3초

  leftovers(food, function fn(leftovers) {
    console.log(leftovers); // 2초

    freezeFood(leftovers, function fn(freezeFood) {
      console.log(freezeFood); // 1.5초
    }); // end of freezeFood()
  }); // end of leftovers()
}); // end of orderFood()

// 음식이 식을 때 가정
function leftovers(food, callback) {
  setTimeout(function fn() {
    const leftovers = `식은 ${food}`;
    callback(leftovers);
  }, 2000); // 2초
}

// 음식 냉동
function freezeFood(food, callback) {
  setTimeout(function fn() {
    const freezeFood = `냉동된 ${food}`;
    callback(freezeFood); // 함수 실행
  }, 1500);
}
