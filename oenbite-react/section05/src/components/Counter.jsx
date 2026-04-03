import { useState } from "react";

// 숫자 +1 증가하는 함수
const Counter = () => {
  // state : 현재 상태 값
  // setCount: state를 업데이트하는 함수(호출 시 리렌더링 발생)
  const [state, setCount] = useState(0);
  console.log(state);

  return (
    <div>
      <h1>{state}</h1>
      <button
        onClick={function () {
          setCount(state + 1); // 클릭 시 (현재 값 + 1  업데이트)
        }}
        style={{ backgroundColor: "blue" }}
      >
        +
      </button>
    </div>
  );
};

export default Counter;
