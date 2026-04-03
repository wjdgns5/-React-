// 1. Date 객체를 생성하는 방법
let date1 = new Date(); // 생성자
console.log(date1); // 현재 기준 날짜가 뜬다. -> Wed Feb 11 2026 01:57:38 GMT+0900 (한국 표준시)

let date2 = new Date("1997-01-03"); // Fri Jan 03 1997 09:00:00 GMT+0900 (한국 표준시)
let date3 = new Date("1997. 01. 02"); // Thu Jan 02 1997 00:00:00 GMT+0900 (한국 표준시)
let date4 = new Date("1997/01/07:10:10:10"); // Wed Jan 01 1997 07:10:10 GMT+0900 (한국 표준시)
let date5 = new Date(1997, 1, 7, 23, 59, 55); // Fri Feb 07 1997 23:59:55 GMT+0900 (한국 표준시)
console.log(date3);
console.log(date4);
console.log(date5);

// 2. 타임 스탬프
// 특정 시간이 "1970.01.01. 00시 00분 00초"로 부터 몇 ms가 지났는지를 의미하는 숫자값
let ts1 = date1.getTime();
console.log(ts1);

let date6 = new Date(ts1); // 타임 스탬프 시간으로 데이터 객체를 생성한다.
console.log(date1, date6); // date1과 date6는 똑같은 시간을 저장하고 있다는 것을 알 수 있다.

// 3. 시간 요소들을 추출하는 방법
let year = date1.getFullYear();
let month = date1.getMonth() + 1; // 이유 자바스크립트에서 1월은 0 으로 시작하기에 +1 을 해 줘야 된다.
let date = date1.getDate();

let hour = date1.getHours();
let minute = date1.getMinutes();
let seconds = date1.getSeconds();

// console.log(year, month, date, hour, minute, seconds);

// 4. 시간 수정하기
date1.setFullYear(2023);
date1.setMonth(2); // 자바스크립트 에서는 0부터 1월 취급하기 때문에 2를 넣으면 3월 이라서 생각하면 된다.
date1.setDate(30);
date1.setHours(23);
date1.setMinutes(50);
date1.setSeconds(55);

// console.log(date1);

// 5. 시간을 여러 포맷으로 출력하기
console.log(date1.toDateString());
console.log(date1.toLocaleString()); // 우리가 알고 있는 시간 형식
