// 1. 배열의 [] 구조분해 할당
let arr = [1, 2, 3];

// 배열안에 선언
let [one, two, three, four = 4] = arr;
console.log(one, two, three, four);

// 2. 객체의 구조 분해 할당
let person = {
  name: "이정환",
  age: 27,
  hobby: "테니스",
};

// 이전에는 이렇게 하나씩 다 넣어야 했었다.
let name1 = person.name;
let age2 = person.age;
let hobby3 = person.hobby;

// 객체 구조 분해 할당은 중괄호 {} 를 이용한다.
let { name, age: myAge, hobby, extra = "hello" } = person;
// 할당받는 변수의 이름을 변경할 수 있다. age 라는 이름을 myAge
console.log(name, myAge, hobby, extra);

// 3. 객체 구조분해 할당을 이용해서 함수의 매개변수를 받는 방법
const func = ({ name, age, hobby, extra }) => {
  // 파라미터에 중괄호 {}를 사용해서 구조분해 할당으로 값을 들고왔다.
  console.log(name, age, hobby, extra);
};

func(person); // person 객체를 넘겼기 때문에
