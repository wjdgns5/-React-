import "./Editor.css";
import { useState, useRef } from "react";

const Editor = ({ onCreate }) => {
  const [content, setContent] = useState("");
  const contentRef = useRef();

  const onChangeContent = (e) => {
    // 입력필드의 값을 변경 시 값을 들고와라 그 값을 content에 넣어라
    setContent(e.target.value);
  };

  // Enter 버튼 누르면 onSubmit() 함수 실행하기
  const onKeydown = (e) => {
    if (e.keyCode === 13) {
      onsubmit();
    }
  };

  // 추가 버튼 클릭하기
  const onsubmit = () => {
    if (content === "") {
      contentRef.current.focus(); // 빈 값으로 추가 버튼 클릭 시 포커스 on
      return; // 강제 종료
    }

    // 추가 버튼 클릭
    onCreate(content);
    setContent(""); // 사용자가 추가 버튼 클릭 후 빈 문자열로 초기화
  };

  return (
    <div className="Editor">
      <input
        ref={contentRef} // ref : DOM(실제 input 요소) 에 “직접 접근
        value={content}
        // onChange : 입력필드의 값을 변경할때 발생하는 이벤트
        onKeyDown={onKeydown}
        onChange={onChangeContent}
        placeholder="새로운 Todo..."
      ></input>
      <button onClick={onsubmit}>추가</button>
    </div>
  );
};

export default Editor;
