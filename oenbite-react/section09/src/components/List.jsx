import "./List.css";
import TodoItem from "./TodoItem";
import { useState } from "react";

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

  return (
    <div className="List">
      <h4>Todo List 🌱</h4>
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
