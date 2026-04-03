// JSX 주의 사항
// 1. 중괄호 {} 내부에는 자바스크립트 표현식만 넣을 수 있다. (조건문(if), 반복문(for)은 사용 불가능하다.)
// 2. 숫자, 문자열, 배열 값만 렌더링 된다.
// 3. 모든 태그는 닫혀있어야 한다. </> ()
// 4. 최상위 태그는 반드시 하나여야만 한다. ex) <main> </main> 또는 <> </>

import "./Main.css";

const Main = function () {
  const user = {
    name: "이정환",
    isLogin: true,
  };

  if (user.isLogin) {
    return <div className="logout">로그아웃</div>;
  } else {
    return <div>로그인</div>;
  }
};

export default Main; // 외부로 보내기
