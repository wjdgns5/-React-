import { useEffect } from "react";

const Even = () => {
  useEffect(() => {
    // 클린업, 정리함수  : useEffect 가 끝날 때 실행된다.
    return () => {
      console.log("unMount"); // 언마운트 시점 제어하기
    };
  }, []);
  return <div>짝수입니다.</div>;
};

export default Even; // 내보내기
