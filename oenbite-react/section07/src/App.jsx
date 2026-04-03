import { useState, useEffect, useRef } from "react";
import "./App.css";
import Viewer from "./components/Viewer";
import Controller from "./components/Controller";
import Even from "./components/Even";

function App() {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState("");

  const isMount = useRef(false); // 2. 업데이트 :  마운트가 사용됬는지 확인 용도

  // 1. 마운트 : 탄생
  useEffect(() => {
    console.log("mount"); // 최초로 1회만 실행하고 싶으면 빈배열 []
  }, []);

  // 2. 업데이트 : 변화, 리-렌더링
  useEffect(() => {
    if (!isMount.current) {
      isMount.current = true;
      return; // 강제 종료
    }
    console.log("update"); // 리-렌더링 될때마다 실행 하고 싶으면 배열[] 생략
  });

  // 3. 언마운트 : 죽음

  const onClickButton = (value) => {
    setCount((count) => count + value);
  };

  return (
    <div className="App">
      <h1>Simple Counter</h1>

      <section>
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        ></input>
      </section>

      {/*  */}
      <section>
        <Viewer count={count}></Viewer>
        {count % 2 === 0 ? <Even></Even> : null}{" "}
        {/* 짝수이면 <Even/> 컴포넌트 출력 아니면 null  */}
      </section>

      <section>
        <Controller onClickButton={onClickButton}></Controller>
      </section>
    </div>
  );
}

export default App;
