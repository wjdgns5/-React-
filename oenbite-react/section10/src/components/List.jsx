import { useMemo, useState } from "react";
import "./List.css";
import TodoItem from "./TodoItem";

const List = ({ todos, onUpdate, onDelete }) => {
  const [search, setSearch] = useState("");

  // 검색창에 검색하여 값을 가져오는 함수
  const onChangeSearch = (e) => {
    setSearch(e.target.value);
  };

  // 검색 필터 함수
  const getFilteredData = () => {
    if (search === "") {
      return todos;
    }
    return todos.filter((todo) => {
      // 검색어가 있으면, filter() 실행 결과
      return todo.content.toLowerCase().includes(search.toLowerCase());
    });
  };

  // 검색 필터 함수 실행하는 변수
  const filteredTodos = getFilteredData();

  // 검색 시 useMemo 되는지 테스트
  const { totalCount, doneCount, notDoneCount } = useMemo(() => {
    console.log("Get Analyzed Data 호출!");
    const totalCount = todos.length; // 총 갯수
    const doneCount = todos.filter((todo) => {
      return todo.isDone;
    }).length; //전체 isDone의 갯수
    const notDoneCount = totalCount - doneCount; // notDoneCount 갯수

    return {
      totalCount,
      doneCount,
      notDoneCount,
    };
  }, [todos]);
  // 의존성배열 : deps

  // 구조 분해 할당으로 내보낸다.
  // const { totalCount, doneCount, notDoneCount } = getAnalyzedData();

  return (
    <div className="List">
      <h4>Todo List 🌱</h4>
      <div>
        <div>total: {totalCount}</div>
        <div>done: {doneCount}</div>
        <div>notDone: {notDoneCount}</div>
      </div>
      <input
        placeholder="검색어를 입력하세요"
        onChange={onChangeSearch} // onChange : 입력필드의 값을 변경할때 발생하는 이벤트
        value={search}
      ></input>
      <div className="todos_wrapper">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            {...todo}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default List;
