import { memo } from "react";
import "./Header.css";

const Header = () => {
  return (
    <div className="Header">
      <h3>오늘은📆</h3>
      <h1>{new Date().toDateString()}</h1>
    </div>
  );
};

const memoizedHeader = memo(Header);
// props가 변경되지 않았을 때 리-렌더링이 되지 않도록 최적화 반환

// export default Header;
export default memoizedHeader; // 최적화가 이루어진 컴포넌트를 내보낸다.
