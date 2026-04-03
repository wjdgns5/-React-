import { useState } from "react";
import "./App.css";
import Viewer from "./components/Viewer";
import Controller from "./components/Controller";

function App() {
  const [count, setCount] = useState(0);

  // controller 컴포넌트 꺼
  const view = (value) => {
    setCount((count) => count + value);
  };

  return (
    <div className="App">
      <h1>Simple Counter</h1>

      <section>
        <Viewer viewValue={count}></Viewer>
      </section>

      <section>
        <Controller onClickButton={view}></Controller>
      </section>
    </div>
  );
}

export default App;
