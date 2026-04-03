// 간단한 회원가입 폼
// 1. 이름
// 2. 생년월일
// 3. 국적
// 4. 자기소개

import { useState, useRef } from "react";

const Register = () => {
  const [input, setInput] = useState({
    name: "",
    birth: "",
    country: "",
    bio: "",
  });
  // console.log(input);
  // Register 컴포넌트가 리 렌더링 될 때마다 Input 값이 어떻게 변경되는지 출력한다.

  const countRef = useRef(0); // 수정이 발생할 때
  const inputRef = useRef(); // 입력이 발생할 때

  const onChange = (e) => {
    countRef.current++; // 버튼 클릭 시 current 현재 값을 +1 씩 증가
    console.log(countRef.current); // 증기한 current의 현재 값을 출력

    setInput({
      ...input,
      [e.target.name]: e.target.value,
      // e.target.name(="name" | "birth" | "country" | "bio")에 따라
      // 업데이트할 key를 "동적으로" 결정해야 해서 computed property [ ] 사용
    });
  };

  // 제출버튼
  const onsubmit = () => {
    if (input.name === "") {
      // 이름을 입력하라는 DOM 요소 포커스
      inputRef.current.focus();
      console.log(inputRef.current);
    }
  };

  return (
    <div>
      <button
        onClick={() => {
          countRef.current++;
          console.log(countRef.current);
        }}
      >
        ref +1
      </button>

      <div>
        <input
          ref={inputRef} // input 태그에 접근하기 위함
          name="name"
          value={input.name}
          onChange={onChange}
          placeholder={"이름"}
        ></input>
      </div>

      <div>
        <input
          name="birth"
          value={input.birth}
          onChange={onChange}
          type="date"
        ></input>
      </div>

      <div>
        <select name="country" value={input.country} onChange={onChange}>
          <option value=""></option>
          <option value="kr">한국</option>
          <option value="us">미국</option>
          <option value="uk">영국</option>
        </select>
      </div>

      <div>
        <textarea name="bio" value={input.bio} onChange={onChange}></textarea>
      </div>

      <button onClick={onsubmit}>제출</button>
    </div>
  );
};

export default Register;
