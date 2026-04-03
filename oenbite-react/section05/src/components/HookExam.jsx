import useInput from "./../hooks/useInput";

// 3가지 hook 관련된 팁

// 1. 함수 컴포넌트, 커스텀 훅 내부에서만 호출 가능
// 2. 조건부로 호출될 수는 없다. ex) if(), for()
// 3. 나만의 훅(Custom Hook) 직접 만들 수 있다.

const HookExam = () => {
  const [input, onChange] = useInput(); // 구조분해 할당
  const [input2, onChange2] = useInput(); // 구조분해 할당

  return (
    <div>
      <input value={input} onChange={onChange}></input>
      <input value={input2} onChange={onChange2}></input>
    </div>
  );
};

export default HookExam;
