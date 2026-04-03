const Button = ({ children, text, color = "green" }) => {
  console.log(text);

  // 이벤트 객체
  const onClickButton = (e) => {
    console.log("이벤트 객체: ", e);
    console.log(text);
  };

  return (
    <button
      onClick={onClickButton} // 버튼 클릭 시
      // onMouseEnter={onClickButton} // 버튼에 갖다대기면 해도 작동
      style={{ color: color }}
    >
      {text} - {color.toUpperCase()}
      {children}
    </button>
  );
};

export default Button;
