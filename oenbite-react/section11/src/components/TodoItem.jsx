import "./TodoItem.css";
import { memo } from "react";

const TodoItem = ({ id, isDone, content, date, onUpdate, onDelete }) => {
  // 체크박스 변경
  const onChangeCheckBox = () => {
    onUpdate(id);
  };

  const onClickDeleteButton = () => {
    onDelete(id);
  };

  return (
    <div className="TodoItem">
      <input
        onChange={onChangeCheckBox} // 입력필드의 값을 변경할때 발생하는 이벤트
        type="checkbox"
        checked={isDone}
      ></input>
      <div className="content">{content}</div>
      <div className="date">{new Date(date).toLocaleDateString()}</div>
      <button onClick={onClickDeleteButton}>삭제</button>
    </div>
  );
};

// 고차 컴포넌트 (HOC)
// export default memo(TodoItem, (prevProps, nextProps) => {
// 콜백 메서드를 사용하게 되면 컴포넌트가 리-렌더링 될 때마다 props가 변경되었는지
// 스스로 판단하는게 아니라 "과거Props" 와 "현재Props"를 비교해서 Props 변경을 판단한다.
// True 반환 -> Props가 바뀌지 안흠 -> 리-렌더링 X
// False 반환 -> Props가 바뀜 -> 리-렌더링 O

//   if (prevProps.id !== nextProps.id) {
//     return false;
//   }

//   if (prevProps.isDone !== nextProps.isDone) {
//     return false;
//   }

//   if (prevProps.content !== nextProps.content) {
//     return false;
//   }

//   if (prevProps.date !== nextProps.date) {
//     return false;
//   }

//   return true;
// });
// 자신이 받고 있는 TodoItem 에 있는 id나 isDone 등 props가 변경되지 않는 이상
// 리-렌더링이 발생되지는 않는다.

export default memo(TodoItem);
