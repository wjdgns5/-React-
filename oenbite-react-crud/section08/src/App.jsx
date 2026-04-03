import { useState, useRef } from "react";
import "./App.css";

import Header from "./assets/components/Header";
import List from "./assets/components/List";
import Editor from "./assets/components/Editor";

const MockDate = [
  {
    id: 0,
    isDone: false,
    content: "React 공부하기",
    date: new Date().getTime(),
  },

  {
    id: 1,
    isDone: false,
    content: "React 복습하기",
    date: new Date().getTime(),
  },

  {
    id: 2,
    isDone: false,
    content: "React 실습하기",
    date: new Date().getTime(),
  },
];

function App() {
  const [todos, setTodos] = useState(MockDate);
  const idRef = useRef(3); // 처음 id는 3부터 시작한다.

  // Create 생성하기
  const onCreate = (word) => {
    const newTodo = {
      id: idRef.current++,
      isDone: false,
      content: word,
      date: new Date().getTime(),
    };
    setTodos([newTodo, ...todos]);
  };

  // 체크박스
  const onUpdate = (targetId) => {
    // todos State의 값들 중에
    // targetId와 일치하는 id를 갖는 투두 아이템의 isDone 변경

    // 인수 : todos 배열에서 targetId와 일치하는 id를 갖는 요소의 데이터만 딱 바꾼 새로운 배열
    setTodos(
      todos.map((todo) => {
        if (todo.id === targetId) {
          return {
            ...todo, // 스프레드 연산자로 펼친다.
            isDone: !todo.isDone, // false -> true , // true -> false
          };
        }
        return todo; // 그냥 todo 데이터를 내보낸다.
      }),
    );
  };

  // 삭제 버튼 클릭하기
  const onDelete = (targetId) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== targetId;
      }),
    );
  };

  return (
    <div className="App">
      <Header></Header>
      <Editor onCreate={onCreate}></Editor>
      <List todos={todos} onUpdate={onUpdate} onDelete={onDelete}></List>
    </div>
  );
}

export default App;
