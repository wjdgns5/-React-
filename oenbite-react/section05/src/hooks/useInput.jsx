import { useState } from "react";

// 3. 나만의 훅(Custom Hook) 직접 만들 수 있다.

// 나만의 훅(Custom Hook)
function useInput() {
  // 이름 접두사 앞에 use 라고 붙이면 된다.
  const [input, setInput] = useState("");

  const onChange = (e) => {
    setInput(e.target.value);
  };
  return [input, onChange];
}

export default useInput;
