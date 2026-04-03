// 함수선언
function greeting() {
  console.log("안녕하세요!");
}

// 함수 실행
console.log("호출 전");
greeting();
console.log("호출 후");

// 함수 선언
function getArea(width, height) {
  function another() {
    // 중첩 함수
    console.log("another");
  }

  another(); // 함수 실행

  let area = width * height;
  // console.log(area);
  return area;
}

// 함수 실행
let area1 = getArea(5, 4);
console.log(area1);

let area2 = getArea(30, 20);
console.log(area2);

let area3 = getArea(120, 200);
console.log(area3);

// 호이스팅
// -> 최상단으로 "끌어올리다" 라는 뜻
// 다른 언어같은 경우 ex) "Java" 언어등 선언이 이루어지지 않는 함수들은 오류를 일으킨다.
