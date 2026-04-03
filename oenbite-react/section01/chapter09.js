// 1. if 조건문 (if문)
let num = 9;

if (num >= 10) {
  console.log("num은 10 이상입니다.");
  console.log("조건이 참 입니다.");
} else if (num >= 5) {
  console.log("num은 5 이상입니다.");
} else {
  console.log("조건이 거짓 입니다.");
}

let animal = "dog";

switch (animal) {
  case "cat":
    {
      console.log("고양이");
    }
    break;

  case "dog":
    console.log("개");
    break;

  case "bear":
    console.log("곰");
    break;

  case "snake":
    console.log("뱀");
    break;

  default:
    console.log("그런 동물은 모릅니다.");
    break;
}
