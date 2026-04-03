import "./App.css";
import Header from "./components/Header";
import Editor from "./components/Editor";
import List from "./components/List";
import { useRef, useReducer, useCallback } from "react";

// 리-렌더링 될 때마다 다시 생성 될 필요가 없기 때문에 외부에 선언해도 문제X
const mockData = [
  {
    id: 0,
    isDone: false,
    content: "React 공부하기",
    date: new Date().getTime(),
  },
  {
    id: 1,
    isDone: false,
    content: "빨래하기",
    date: new Date().getTime(),
  },
  {
    id: 2,
    isDone: false,
    content: "노래 연습하기",
    date: new Date().getTime(),
  },
];

// reducer
const reducer = (state, action) => {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state];

    case "UPDATE":
      return state.map((item) => {
        return item.id === action.targetId
          ? { ...item, isDone: !item.isDone }
          : item;
      });

    case "DELETE":
      return state.filter((item) => {
        item.id !== action.targetId;
      });

    default:
      return state;
  }
};

function App() {
  const [todos, dispatch] = useReducer(reducer, mockData);
  // mockData : 초기값
  const idRef = useRef(3);

  // 첫번째 인수는 불 필요하게 재생성 되지 않게 방지하는 함수를 넣어준다. (최적화)
  // 두번째 인수는 dept를 넣어주면 된다.
  const onCreate = useCallback((content) => {
    // action 함수?
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        isDone: false,
        content: content,
        date: new Date().getTime(),
      },
    });
  }, []);

  // 체크박스
  // 첫번째 인수는 불 필요하게 재생성 되지 않게 방지하는 함수를 넣어준다. (최적화)
  // 두번째 인수는 dept를 넣어주면 된다.
  const onUpdate = useCallback((targetId) => {
    dispatch({
      type: "UPDATE",
      targetId: targetId,
    });
  }, []);

  // 삭제 버튼 클릭하기
  // 첫번째 인수는 불 필요하게 재생성 되지 않게 방지하는 함수를 넣어준다. (최적화)
  // 두번째 인수는 dept를 넣어주면 된다.
  const onDelete = useCallback((targetId) => {
    dispatch({
      type: "DELETE",
      targetId: targetId,
    });
  }, []);

  return (
    <div className="App">
      <Header></Header>
      <Editor onCreate={onCreate}></Editor>
      <List todos={todos} onUpdate={onUpdate} onDelete={onDelete}></List>
    </div>
  );
}

export default App;
