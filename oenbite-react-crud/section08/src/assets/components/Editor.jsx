import { useState, useRef } from "react";
import "./Editor.css";

const Editor = ({ onCreate }) => {
  const [content, setContent] = useState(""); // input의 value 값을 알기 위해서
  const contentRef = useRef();

  // 실시간 입력 값을 가져와 업데이트 한다.
  const onChangeContent = (e) => {
    setContent(e.target.value);
    // console.log(e);
  }; // end of onChangeContent

  // 추가 버튼 클릭하기
  const onsubmit = () => {
    if (content === "") {
      contentRef.current.focus(); // input 요소에 힘주기
      return; // 강제종료
    }

    // App.jsx에 있는 <Editor> props 넘기기
    onCreate(content);
    setContent(""); // 내용 content 비우기
  }; // end of onsubmit

  // Enter 누르면 추가 버튼 누르기
  const onKeydown = (e) => {
    if (e.key === "Enter") {
      onsubmit(); // 추가 버튼 클릭
    }
  };

  return (
    <div className="Editor">
      <input
        type="text"
        placeholder="새로운 Todo..."
        value={content}
        onChange={onChangeContent} // onChange : 입력필드의 값을 변경할때 발생하는 이벤트
        onKeyDown={onKeydown} // 키보드 입력
        ref={contentRef} // ref : DOM(실제 input 요소) 에 “직접 접근
      ></input>
      <button onClick={onsubmit}>추가</button>
    </div>
  );
};

export default Editor;
